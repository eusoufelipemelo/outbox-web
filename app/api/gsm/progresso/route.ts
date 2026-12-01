import { NextResponse } from "next/server";
import { salvarProgresso } from "@/lib/gsm/banco";
import { membroAtual } from "@/lib/gsm/sessao";

/** Salva os passos marcados, a anotação e o "feito" de um dia. */
export async function POST(request: Request) {
  const membro = await membroAtual();
  if (!membro) return NextResponse.json({ erro: "Sua sessão terminou. Entre de novo." }, { status: 401 });

  const body = await request.json().catch(() => ({}));
  const dia = Number(body?.dia);
  if (!Number.isInteger(dia) || dia < 1 || dia > 30) return NextResponse.json({ erro: "Dia inválido." }, { status: 400 });

  const patch: { passos?: number[]; anotacao?: string | null; feito_em?: string | null } = {};
  if (Array.isArray(body.passos)) {
    patch.passos = [...new Set(body.passos.map(Number).filter((n: number) => Number.isInteger(n) && n >= 0 && n < 20))] as number[];
  }
  if (typeof body.anotacao === "string") patch.anotacao = body.anotacao.slice(0, 4000);
  if (typeof body.feito === "boolean") patch.feito_em = body.feito ? new Date().toISOString() : null;

  try {
    await salvarProgresso(membro.id, dia, patch);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[gsm] progresso", e);
    return NextResponse.json({ erro: "Não salvou. Confira a internet e tente de novo." }, { status: 500 });
  }
}
