import { NextResponse } from "next/server";
import { acessoValido, atualizarCodigo, atualizarMembro, codigoAtivo, membroPorEmail, normalizarEmail } from "@/lib/gsm/banco";
import { abrirSessao, hashCodigo, MAX_TENTATIVAS, mesmoHash } from "@/lib/gsm/sessao";

/** Confere o código e abre a sessão. */
export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const email = normalizarEmail(String(body?.email ?? "")).slice(0, 200);
  const codigo = String(body?.codigo ?? "").replace(/\D/g, "");
  if (!email || codigo.length !== 6) {
    return NextResponse.json({ erro: "O código tem 6 números." }, { status: 400 });
  }

  try {
    const ativo = await codigoAtivo(email);
    if (!ativo) {
      return NextResponse.json({ erro: "Este código expirou. Toque em Reenviar código para receber outro." }, { status: 400 });
    }
    if (ativo.tentativas >= MAX_TENTATIVAS) {
      return NextResponse.json({ erro: "Muitas tentativas com este código. Toque em Reenviar código." }, { status: 429 });
    }
    if (!mesmoHash(ativo.codigo_hash, hashCodigo(email, codigo))) {
      await atualizarCodigo(ativo.id, { tentativas: ativo.tentativas + 1 });
      const restam = MAX_TENTATIVAS - ativo.tentativas - 1;
      return NextResponse.json(
        { erro: restam > 0 ? `Código errado. Confira o último e-mail que chegou (restam ${restam} tentativas).` : "Código errado. Toque em Reenviar código." },
        { status: 400 },
      );
    }

    const membro = await membroPorEmail(email);
    if (!acessoValido(membro)) {
      return NextResponse.json({ erro: "O acesso deste e-mail terminou ou está pausado. Fale com a gente no WhatsApp." }, { status: 403 });
    }
    await atualizarCodigo(ativo.id, { usado_em: new Date().toISOString() });
    await abrirSessao(membro);
    await atualizarMembro(membro.id, { ultimo_acesso: new Date().toISOString() });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[gsm] entrar", e);
    return NextResponse.json({ erro: "Algo falhou do nosso lado. Tente de novo em 1 minuto." }, { status: 500 });
  }
}
