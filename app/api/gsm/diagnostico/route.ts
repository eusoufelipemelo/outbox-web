import { NextResponse } from "next/server";
import { atualizarMembro } from "@/lib/gsm/banco";
import { membroAtual } from "@/lib/gsm/sessao";
import { PERGUNTAS } from "@/components/gsm/conteudo";

/** Guarda o diagnóstico do dia 1 (inicial) ou do dia 28 (final). */
export async function POST(request: Request) {
  const membro = await membroAtual();
  if (!membro) return NextResponse.json({ erro: "Sua sessão terminou. Entre de novo." }, { status: 401 });

  const body = await request.json().catch(() => ({}));
  const tipo = body?.tipo === "final" ? "final" : "inicial";
  const respostas = Array.isArray(body?.respostas) ? body.respostas.slice(0, PERGUNTAS.length).map(Boolean) : [];
  if (respostas.length !== PERGUNTAS.length) return NextResponse.json({ erro: "Responda as 10 perguntas." }, { status: 400 });

  const nota = respostas.filter(Boolean).length * 10;
  try {
    await atualizarMembro(membro.id, {
      diagnostico: { ...membro.diagnostico, [tipo]: { nota, respostas, em: new Date().toISOString() } },
    });
    return NextResponse.json({ ok: true, nota });
  } catch (e) {
    console.error("[gsm] diagnostico", e);
    return NextResponse.json({ erro: "Não salvou. Confira a internet e tente de novo." }, { status: 500 });
  }
}
