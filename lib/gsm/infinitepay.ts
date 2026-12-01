import "server-only";
import { GSM } from "@/components/gsm/conteudo";
import { SITE } from "@/lib/site";
import { enviarEmail, escapeHtml } from "@/lib/email";
import { liberarMembro, marcarPedidoPago, pedidoPorId, type Pedido } from "./banco";
import { enviarBoasVindas } from "./emails";

/*
 * Checkout InfinitePay (docs: infinitepay.io/checkout-documentacao).
 * - Cria o link com a InfiniteTag (handle), sem chave secreta.
 * - O webhook NÃO tem assinatura: todo aviso é confirmado no /payment_check
 *   antes de liberar qualquer acesso.
 * - Valores em centavos. Não há sandbox: teste com compra real de R$ 1,00.
 */

const API = "https://api.checkout.infinitepay.io";
export const DESCRICAO_PRODUTO = "Google Sem Mistério: SEO + GEO em até 30 dias (app + método, 1 ano de acesso)";
export const URL_OBRIGADO = `${SITE.url}${GSM.rota}/obrigado`;
export const URL_WEBHOOK = `${SITE.url}/api/gsm/infinitepay`;

/** Procura a URL do checkout na resposta (a documentação não mostra o nome do campo). */
function acharUrl(dados: unknown): string | null {
  if (!dados || typeof dados !== "object") return null;
  const obj = dados as Record<string, unknown>;
  for (const k of ["url", "link", "checkout_url", "payment_url", "invoice_url"]) {
    if (typeof obj[k] === "string" && /^https:\/\//.test(obj[k] as string)) return obj[k] as string;
  }
  for (const v of Object.values(obj)) {
    if (typeof v === "string" && /^https:\/\/[^\s]*infinitepay/i.test(v)) return v;
    if (v && typeof v === "object") {
      const achou = acharUrl(v);
      if (achou) return achou;
    }
  }
  return null;
}

export async function criarLinkCheckout(pedido: Pedido): Promise<string> {
  if (!GSM.infiniteTag) throw new Error("InfiniteTag não configurada");
  const telefone = pedido.telefone ? `+55${pedido.telefone.replace(/\D/g, "").replace(/^55/, "")}` : undefined;
  const corpo = {
    handle: GSM.infiniteTag,
    items: [{ quantity: 1, price: pedido.valor_centavos, description: DESCRICAO_PRODUTO }],
    order_nsu: pedido.id,
    redirect_url: URL_OBRIGADO,
    webhook_url: URL_WEBHOOK,
    customer: { name: pedido.nome, email: pedido.email, ...(telefone && telefone.length >= 13 ? { phone_number: telefone } : {}) },
  };
  const r = await fetch(`${API}/links`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(corpo),
    signal: AbortSignal.timeout(15000),
  });
  const texto = await r.text();
  let dados: unknown = null;
  try {
    dados = JSON.parse(texto);
  } catch {}
  const url = r.ok ? acharUrl(dados) : null;
  if (!url) {
    console.error("[gsm] infinitepay /links", r.status, texto.slice(0, 500));
    throw new Error(`InfinitePay respondeu ${r.status}: ${texto.slice(0, 200)}`);
  }
  return url;
}

type Consulta = { success?: boolean; paid?: boolean; amount?: number; paid_amount?: number; installments?: number; capture_method?: string };

export async function consultarPagamento(p: { order_nsu: string; transaction_nsu: string; slug: string }): Promise<Consulta | null> {
  try {
    const r = await fetch(`${API}/payment_check`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ handle: GSM.infiniteTag, ...p }),
      signal: AbortSignal.timeout(15000),
    });
    if (!r.ok) return null;
    return (await r.json()) as Consulta;
  } catch {
    return null;
  }
}

/**
 * Confirma um pagamento (vindo do webhook ou da volta do comprador) e, se
 * pago de verdade, libera o acesso. Pode ser chamada várias vezes: só a
 * primeira confirmação libera e manda os e-mails.
 */
export async function confirmarPagamento(p: { order_nsu: string; transaction_nsu: string; slug: string; receipt_url?: string | null }) {
  const pedido = await pedidoPorId(p.order_nsu);
  if (!pedido) return { ok: false as const, motivo: "pedido não encontrado" };
  if (pedido.status === "pago") return { ok: true as const, pedido, jaEstava: true };

  const c = await consultarPagamento({ order_nsu: p.order_nsu, transaction_nsu: p.transaction_nsu, slug: p.slug });
  if (!c?.success || !c.paid) return { ok: false as const, motivo: "pagamento não confirmado pela InfinitePay" };
  // O valor original precisa bater (o pago pode ser maior com juros do parcelamento).
  if (typeof c.amount === "number" && c.amount < pedido.valor_centavos) return { ok: false as const, motivo: "valor diferente do pedido" };

  const mudou = await marcarPedidoPago(pedido.id, {
    slug: p.slug,
    transaction_nsu: p.transaction_nsu,
    capture_method: c.capture_method ?? null,
    installments: c.installments ?? null,
    paid_amount: c.paid_amount ?? null,
    receipt_url: p.receipt_url ?? null,
  });
  if (mudou) {
    const { membro } = await liberarMembro({ email: pedido.email, nome: pedido.nome, dias: 365, origem: pedido.teste ? "infinitepay-teste" : "infinitepay", pagamentoRef: p.transaction_nsu });
    await enviarBoasVindas(membro.email, membro.nome).catch((e) => console.error("[gsm] boas-vindas", e));
    await avisarVenda(pedido, c).catch((e) => console.error("[gsm] aviso de venda", e));
  }
  return { ok: true as const, pedido: { ...pedido, status: "pago" as const }, jaEstava: !mudou };
}

async function avisarVenda(pedido: Pedido, c: Consulta) {
  const valor = ((c.paid_amount ?? pedido.valor_centavos) / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const forma = c.capture_method === "pix" ? "Pix" : `cartão${c.installments && c.installments > 1 ? ` em ${c.installments}x` : ""}`;
  const linhas = [
    ["Nome", pedido.nome],
    ["E-mail", pedido.email],
    ["WhatsApp", pedido.telefone ?? "(não informado)"],
    ["Valor", `${valor} no ${forma}`],
    ["Acesso", "liberado e e-mail de boas-vindas enviado"],
  ];
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#202124"><h2 style="margin:0 0 12px">${pedido.teste ? "[TESTE] " : ""}Nova venda do Google Sem Mistério</h2>${linhas
    .map(([k, v]) => `<p style="margin:0 0 6px"><b>${k}:</b> ${escapeHtml(v)}</p>`)
    .join("")}<p style="margin:14px 0 0"><a href="${SITE.url}/admin/membros">Ver em Membros GSM</a></p></div>`;
  await enviarEmail({
    para: SITE.email,
    assunto: `${pedido.teste ? "[TESTE] " : ""}Nova venda: Google Sem Mistério (${pedido.nome})`,
    html,
    texto: linhas.map(([k, v]) => `${k}: ${v}`).join("\n"),
    remetente: "Google Sem Mistério",
  });
}
