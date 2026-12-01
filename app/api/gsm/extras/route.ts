import { NextResponse } from "next/server";
import { atualizarMembro } from "@/lib/gsm/banco";
import { membroAtual } from "@/lib/gsm/sessao";

/** Marcações das ferramentas: itens do checklist feitos e posts já usados. */
export async function POST(request: Request) {
  const membro = await membroAtual();
  if (!membro) return NextResponse.json({ erro: "Sua sessão terminou. Entre de novo." }, { status: 401 });

  const body = await request.json().catch(() => ({}));
  const chave = body?.chave === "posts" ? "posts" : body?.chave === "checklist" ? "checklist" : null;
  if (!chave || !Array.isArray(body.itens)) return NextResponse.json({ erro: "Pedido inválido." }, { status: 400 });
  const itens = [...new Set(body.itens.map(Number).filter((n: number) => Number.isInteger(n) && n >= 0 && n < 100))] as number[];

  try {
    await atualizarMembro(membro.id, { extras: { ...membro.extras, [chave]: itens } });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[gsm] extras", e);
    return NextResponse.json({ erro: "Não salvou. Confira a internet e tente de novo." }, { status: 500 });
  }
}
