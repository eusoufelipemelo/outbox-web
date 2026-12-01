import { NextResponse } from "next/server";
import { confirmarPagamento } from "@/lib/gsm/infinitepay";

/**
 * Aviso de pagamento da InfinitePay. Sem assinatura: nada é liberado com base
 * só no aviso. Confirmamos no /payment_check antes.
 * 200 = tudo certo (ou nada a fazer). 400 = falhou; a InfinitePay tenta de novo.
 */
export async function POST(request: Request) {
  const b = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  const order_nsu = typeof b?.order_nsu === "string" ? b.order_nsu : "";
  const transaction_nsu = typeof b?.transaction_nsu === "string" ? b.transaction_nsu : "";
  const slug = typeof b?.invoice_slug === "string" ? b.invoice_slug : typeof b?.slug === "string" ? b.slug : "";
  if (!order_nsu || !transaction_nsu || !slug) return NextResponse.json({ ok: true, ignorado: true });

  try {
    const r = await confirmarPagamento({ order_nsu, transaction_nsu, slug, receipt_url: typeof b?.receipt_url === "string" ? b.receipt_url : null });
    if (r.ok || r.motivo === "pedido não encontrado") return NextResponse.json({ ok: true });
    console.warn("[gsm] webhook não confirmado", order_nsu, r.motivo);
    return NextResponse.json({ ok: false, motivo: r.motivo }, { status: 400 });
  } catch (e) {
    console.error("[gsm] webhook", e);
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
