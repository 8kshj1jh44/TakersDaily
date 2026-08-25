import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { z } from "zod";
import { supabase, supabaseConfigured } from "@/lib/supabaseClient";
import { rateLimit, clientIp } from "@/lib/rateLimit";
import { OATMILK_UPGRADE } from "@/data/menu";

const orderItemSchema = z.object({
  itemId: z.string().min(1),
  name: z.string().min(1).max(120),
  price: z.number().int().nonnegative(),
  oatmilk: z.boolean(),
  qty: z.number().int().min(1).max(99),
});

const orderSchema = z.object({
  customerName: z.string().trim().min(1, "Name is required").max(120),
  phoneNumber: z.string().trim().min(7, "A valid phone number is required").max(20),
  pickupTime: z.string().trim().min(1).max(40),
  fulfillmentType: z.enum(["pickup", "delivery"]).default("pickup"),
  deliveryFee: z.number().int().nonnegative().default(0),
  deliveryAddress: z.string().trim().max(300).nullable().optional().or(z.literal("")),
  paymentMethod: z.enum(["cod", "gcash"]).default("cod"),
  items: z.array(orderItemSchema).min(1, "Order must contain at least one item"),
  totalAmount: z.number().int().nonnegative(),
  notes: z.string().trim().max(2000).optional().or(z.literal("")),
});

const webhookUrl = process.env.N8N_ORDER_WEBHOOK_URL;
const gcashPaymentUrlBase = process.env.NEXT_PUBLIC_GCASH_PAYMENT_URL;
const gcashReturnUrl = process.env.NEXT_PUBLIC_GCASH_RETURN_URL;

function makeOrderId(): string {
  const slug = randomUUID().replace(/-/g, "").slice(0, 6).toUpperCase();
  return `TD-${slug}`;
}

export async function POST(request: Request) {
  const ip = clientIp(request.headers);
  const rate = rateLimit(`order:ip:${ip}`, 10, 10 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many orders. Please try again later." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = orderSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const orderId = makeOrderId();
  const paymentStatus = data.paymentMethod === "gcash" ? "pending" : "cod";
  const itemsWithBase = data.items.map((item) => {
    const base = item.oatmilk ? item.price - OATMILK_UPGRADE * item.qty : item.price;
    return { ...item, basePrice: Math.max(base, 0) };
  });

  let savedToSupabase = false;
  if (supabaseConfigured && supabase) {
    const { error } = await supabase.from("pre_orders").insert({
      order_id: orderId,
      customer_name: data.customerName,
      phone_number: data.phoneNumber,
      pickup_time: data.pickupTime,
      fulfillment_type: data.fulfillmentType,
      delivery_fee: data.deliveryFee,
      delivery_address: data.deliveryAddress || null,
      payment_method: data.paymentMethod,
      payment_status: paymentStatus,
      items: itemsWithBase,
      total_amount: data.totalAmount,
      notes: data.notes || null,
    });
    if (error) {
      return NextResponse.json(
        { error: "Could not save order", detail: error.message },
        { status: 500 }
      );
    }
    savedToSupabase = true;
  }

  // Build the hosted checkout URL for GCash orders.
  let paymentUrl = "";
  if (paymentStatus === "pending" && gcashPaymentUrlBase) {
    const params = new URLSearchParams({
      orderId,
      amount: String(data.totalAmount),
    });
    if (gcashReturnUrl) params.set("returnUrl", gcashReturnUrl);
    const sep = gcashPaymentUrlBase.includes("?") ? "&" : "?";
    paymentUrl = `${gcashPaymentUrlBase}${sep}${params.toString()}`;
  }

  let forwardedToN8n = false;
  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "takers-daily-order",
          orderId,
          ...data,
          timestamp: new Date().toISOString(),
        }),
      });
      forwardedToN8n = res.ok;
    } catch {
      forwardedToN8n = false;
    }
  }

  return NextResponse.json(
    { success: true, orderId, paymentStatus, paymentUrl, savedToSupabase, forwardedToN8n },
    { status: 200 }
  );
}