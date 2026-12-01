import { NextResponse } from "next/server";
import { GSM } from "@/components/gsm/conteudo";
import { atualizarPedido, criarPedido } from "@/lib/gsm/banco";
import { criarLinkCheckout } from "@/lib/gsm/infinitepay";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

const TENTATIVAS = new Map<string, { n: number; reset: number }>();

/** Cria o pedido e o link de pagamento da InfinitePay. */
export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const agora = Date.now();
  const t = TENTATIVAS.get(ip);
  if (!t || t.reset < agora) TENTATIVAS.set(ip, { n: 1, reset: agora + 3600_000 });
  else if (++t.n > 15) return NextResponse.json({ erro: "Muitas tentativas. Espere alguns minutos ou fale com a gente no WhatsApp." }, { status: 429 });

  const body = await request.json().catch(() => ({}));
  if (body?.website) return NextResponse.json({ erro: "Pedido inválido." }, { status: 400 });
  const nome = String(body?.nome ?? "").trim().replace(/\s+/g, " ").slice(0, 120);
  const email = String(body?.email ?? "").trim().toLowerCase().slice(0, 200);
  const telefone = String(body?.telefone ?? "").replace(/\D/g, "").slice(0, 13) || null;
  if (nome.length < 2) return NextResponse.json({ erro: "Digite o seu nome." }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ erro: "Digite um e-mail válido. É nele que chega o acesso ao app." }, { status: 400 });
  if (!body?.aceite) return NextResponse.json({ erro: "Marque que leu e aceita os termos para continuar." }, { status: 400 });
  if (!GSM.infiniteTag) return NextResponse.json({ erro: "O pagamento ainda não está ativo. Fale com a gente no WhatsApp." }, { status: 503 });

  // Compra de teste de R$ 1,00: só para quem está logado no painel do site.
  let teste = false;
  if (body?.teste) {
    if (!isSupabaseConfigured) teste = process.env.NODE_ENV !== "production";
    else {
      const supabase = await createClient();
      const { data: { user } } = await supabase.auth.getUser();
      teste = !!user;
    }
  }

  try {
    const pedido = await criarPedido({ email, nome, telefone, valor_centavos: teste ? 100 : GSM.preco * 100, teste });
    const url = await criarLinkCheckout(pedido);
    await atualizarPedido(pedido.id, { checkout_url: url });
    return NextResponse.json({ url });
  } catch (e) {
    console.error("[gsm] comprar", e);
    return NextResponse.json({ erro: "Não conseguimos abrir o pagamento agora. Tente de novo em 1 minuto ou fale com a gente no WhatsApp." }, { status: 500 });
  }
}
