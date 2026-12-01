import { NextResponse } from "next/server";
import { manterVivo } from "@/lib/gsm/banco";

export const dynamic = "force-dynamic";

/** Confere se o banco do Google Sem Mistério responde (o servidor também faz isso a cada 12 h, em instrumentation.ts). */
export async function GET() {
  const ok = await manterVivo().catch(() => false);
  return NextResponse.json({ ok }, { status: ok ? 200 : 503 });
}
