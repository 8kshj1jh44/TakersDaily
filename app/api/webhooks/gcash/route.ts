import { NextResponse } from "next/server";
import { supabase, supabaseConfigured } from "@/lib/supabaseClient";
import { verifySignature, pickField } from "@/lib/webhook";

const PAID_STATES = new Set([
  "paid",
  "success",
  "succeeded",
  "completed",
  "approved",
  "captured",
]);

/** Reasonable tolerance (in pesos) to allow for rounding. */
const AMOUNT_TOLERANCE = 1;

export async function POST(request: Request) {
  const rawBody = await request.text();
  const secret = process.env.GCASH_WEBHOOK_SECRET;

  // If a secret isn't configured, refuse to auto-mark orders paid.
  if (!secret) {
    return NextResponse.json(
      { error: "Webhook not configured" },
      { status: 503 }
    );
  }

  // Forged callbacks are rejected here — never trust an unsigned request.
  const signature =
    request.headers.get("x-gcash-signature") ||
    request.headers.get("x-signature") ||
    request.headers.get("authorization");
  if (!verifySignature(rawBody, signature, secret)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  let payload: Record<string, unknown>;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const orderId = pickField(payload, [
    "order_id",
    "orderId",
    "merchantReference",
    "merchant_reference",
    "reference",
    "transaction_reference",
  ]);

  const amount = Number(
    pickField(payload, ["amount", "totalAmount", "total_amount", "amount_cents"]) ?? NaN
  );

  const status = (pickField(payload, ["status", "payment_status", "event", "type"]) ?? "")
    .toLowerCase();

  if (!orderId) {
    return NextResponse.json({ error: "Missing order reference" }, { status: 400 });
  }

  if (!supabaseConfigured || !supabase) {
    return NextResponse.json(
      { error: "Supabase not configured" },
      { status: 503 }
    );
  }

  const { data: order, error: findError } = await supabase
    .from("pre_orders")
    .select("order_id, total_amount, payment_status")
    .eq("order_id", orderId)
    .maybeSingle();

  if (findError) {
    return NextResponse.json(
      { error: "Could not look up order", detail: findError.message },
      { status: 500 }
    );
  }
  if (!order) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  // Verify the amount matches what we expect, to catch amount tampering.
  if (!Number.isNaN(amount) && Math.abs(order.total_amount - amount) > AMOUNT_TOLERANCE) {
    return NextResponse.json({ error: "Amount mismatch" }, { status: 409 });
  }

  if (!PAID_STATES.has(status)) {
    // Acknowledged but not a successful payment — no state change.
    return NextResponse.json({ received: true, action: "ignored" }, { status: 200 });
  }

  if (order.payment_status === "paid") {
    return NextResponse.json({ received: true, action: "already_paid" }, { status: 200 });
  }

  const { error: updateError } = await supabase
    .from("pre_orders")
    .update({
      payment_status: "paid",
      payment_reference: pickField(payload, ["payment_id", "paymentId", "transaction_id", "gcash_reference"]) ?? null,
      paid_at: new Date().toISOString(),
    })
    .eq("order_id", orderId);

  if (updateError) {
    return NextResponse.json(
      { error: "Could not update order", detail: updateError.message },
      { status: 500 }
    );
  }

  return NextResponse.json(
    { received: true, action: "marked_paid" },
    { status: 200 }
  );
}