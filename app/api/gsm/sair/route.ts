import { NextResponse } from "next/server";
import { fecharSessao } from "@/lib/gsm/sessao";

export async function POST() {
  await fecharSessao();
  return NextResponse.json({ ok: true });
}
