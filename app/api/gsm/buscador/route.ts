import { NextResponse } from "next/server";
import { membroAtual } from "@/lib/gsm/sessao";
import { pesquisarDemanda } from "@/lib/gsm/buscador";

const USO = new Map<string, { n: number; reset: number }>();

export async function GET(request: Request) {
  const membro = await membroAtual();
  if (!membro) return NextResponse.json({ erro: "Sua sessão terminou. Entre de novo." }, { status: 401 });

  // Até 60 pesquisas por hora por membro.
  const agora = Date.now();
  const u = USO.get(membro.id);
  if (!u || u.reset < agora) USO.set(membro.id, { n: 1, reset: agora + 3600_000 });
  else if (++u.n > 60) return NextResponse.json({ erro: "Muitas pesquisas seguidas. Espere alguns minutos." }, { status: 429 });

  const { searchParams } = new URL(request.url);
  const grupos = await pesquisarDemanda(searchParams.get("servico") ?? "", searchParams.get("cidade") ?? "");
  return NextResponse.json({ grupos });
}
