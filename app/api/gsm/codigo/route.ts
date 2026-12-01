import { NextResponse } from "next/server";
import { acessoValido, codigosRecentes, criarCodigo, membroPorEmail, normalizarEmail } from "@/lib/gsm/banco";
import { gerarCodigo, hashCodigo, VALIDADE_CODIGO_MS } from "@/lib/gsm/sessao";
import { enviarCodigo } from "@/lib/gsm/emails";

/** Pede o código de 6 dígitos por e-mail. */
export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const email = normalizarEmail(String(body?.email ?? "")).slice(0, 200);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ erro: "Digite um e-mail válido, como nome@gmail.com." }, { status: 400 });
  }

  try {
    const membro = await membroPorEmail(email);
    if (!membro) {
      return NextResponse.json(
        { erro: "Este e-mail não tem acesso. Use o mesmo e-mail da compra ou fale com a gente no WhatsApp." },
        { status: 404 },
      );
    }
    if (!acessoValido(membro)) {
      return NextResponse.json({ erro: "O acesso deste e-mail terminou ou está pausado. Fale com a gente no WhatsApp." }, { status: 403 });
    }
    // No máximo 5 códigos por hora para o mesmo e-mail.
    if ((await codigosRecentes(email, 60 * 60 * 1000)) >= 5) {
      return NextResponse.json({ erro: "Você pediu muitos códigos. Espere alguns minutos e use o último que chegou." }, { status: 429 });
    }

    const codigo = gerarCodigo();
    await criarCodigo(email, hashCodigo(email, codigo), new Date(Date.now() + VALIDADE_CODIGO_MS).toISOString());
    const enviado = await enviarCodigo(email, codigo).catch(() => false);
    if (!enviado) {
      if (process.env.NODE_ENV !== "production") {
        console.log(`[gsm] código de ${email}: ${codigo}`);
        return NextResponse.json({ ok: true });
      }
      return NextResponse.json({ erro: "Não conseguimos enviar o e-mail agora. Tente de novo em 1 minuto." }, { status: 422 });
    }
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[gsm] codigo", e);
    return NextResponse.json({ erro: "Algo falhou do nosso lado. Tente de novo em 1 minuto." }, { status: 500 });
  }
}
