import { NextResponse } from "next/server";
import { manterVivo } from "@/lib/gsm/banco";

export const dynamic = "force-dynamic";

/** Confere se o banco do Google Sem Mistério responde (o servidor também faz isso a cada 12 h, em instrumentation.ts). */
export async function GET() {
  const r = await manterVivo().catch((e) => ({ ok: false, motivo: `erro: ${String(e?.message ?? e).slice(0, 200)}` }));
  return NextResponse.json(r, { status: r.ok ? 200 : 503 });
}
