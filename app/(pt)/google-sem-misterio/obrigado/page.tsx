import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/gsm/Logo";
import { GSM } from "@/components/gsm/conteudo";
import { googleSans } from "@/components/gsm/fonte";
import { confirmarPagamento } from "@/lib/gsm/infinitepay";
import { pedidoPorId } from "@/lib/gsm/banco";
import "@/components/gsm/gsm.css";
import "@/components/gsm/cookies.css";
import FonteCookies from "@/components/gsm/FonteCookies";

export const metadata: Metadata = { title: "Pagamento", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<Record<string, string | undefined>> };

export default async function Obrigado({ searchParams }: Props) {
  const q = await searchParams;
  const order_nsu = q.order_nsu ?? "";
  let estado: "pago" | "conferindo" | "desconhecido" = "desconhecido";
  let email = "";

  try {
    if (order_nsu && q.transaction_nsu && q.slug) {
      // Confere direto com a InfinitePay (os dados da URL vêm do navegador).
      const r = await confirmarPagamento({ order_nsu, transaction_nsu: q.transaction_nsu, slug: q.slug, receipt_url: q.receipt_url ?? null });
      estado = r.ok ? "pago" : r.motivo === "pedido não encontrado" ? "desconhecido" : "conferindo";
      if (r.ok) email = r.pedido.email;
    } else if (order_nsu) {
      const p = await pedidoPorId(order_nsu);
      estado = !p ? "desconhecido" : p.status === "pago" ? "pago" : "conferindo";
      if (p) email = p.email;
    }
  } catch (e) {
    console.error("[gsm] obrigado", e);
    estado = "conferindo";
  }

  const whats = `https://wa.me/${GSM.whatsapp}?text=${encodeURIComponent(`Olá! Paguei o Google Sem Mistério${order_nsu ? ` (pedido ${order_nsu.slice(0, 8)})` : ""} e preciso de ajuda com o acesso.`)}`;

  return (
    <div className={`${googleSans.variable} gsm-lp`}>
      <header className="gsm-compra__topo"><div className="gsm-wrap"><Logo /></div></header>
      <main className="gsm-wrap gsm-obrigado">
        {estado === "pago" ? (
          <>
            <p className="gsm-chip gsm-chip--verde">Pagamento confirmado</p>
            <h1>Seu acesso está liberado.</h1>
            <p className="gsm-lead">
              Enviamos as instruções para <b>{email}</b>. Para entrar, use esse e-mail no app: você recebe um código na hora, sem senha.
            </p>
            <Link href="/google-sem-misterio/app/entrar" className="gsm-btn gsm-btn--compra">Entrar no app agora</Link>
            <p className="gsm-compra__seguro">Não achou o e-mail? Olhe em Spam e em Promoções.</p>
          </>
        ) : estado === "conferindo" ? (
          <>
            <p className="gsm-chip">Conferindo o pagamento</p>
            <h1>Estamos confirmando o seu pagamento.</h1>
            <p className="gsm-lead">No Pix e no cartão, a confirmação costuma levar poucos segundos. Assim que confirmar, o acesso chega no seu e-mail{email ? ` (${email})` : ""}.</p>
            <a href="" className="gsm-btn gsm-btn--primary">Atualizar esta página</a>
            <p className="gsm-compra__seguro">Passou de 10 minutos? <a href={whats} target="_blank" rel="noopener">Fale com a gente no WhatsApp</a>.</p>
          </>
        ) : (
          <>
            <h1>Não encontramos este pagamento.</h1>
            <p className="gsm-lead">Se você acabou de pagar, confira o seu e-mail. Se precisar, fale com a gente.</p>
            <a href={whats} target="_blank" rel="noopener" className="gsm-btn gsm-btn--primary">Falar no WhatsApp</a>
          </>
        )}
      </main>
      <FonteCookies familia={googleSans.style.fontFamily} />
    </div>
  );
}
