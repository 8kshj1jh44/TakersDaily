import { NextResponse } from "next/server";
import { z } from "zod";
import { supabase, supabaseConfigured } from "@/lib/supabaseClient";
import { rateLimit, clientIp } from "@/lib/rateLimit";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Name is required")
    .max(120, "Name is too long"),
  email: z.string().trim().email("A valid email is required").max(254),
  request: z.string().trim().max(2000).optional().or(z.literal("")),
});

const webhookUrl = process.env.N8N_CONTACT_WEBHOOK_URL;

const IP_LIMIT = 5;
const IP_WINDOW_MS = 10 * 60 * 1000;

export async function POST(request: Request) {
  const ip = clientIp(request.headers);
  const rate = rateLimit(`contact:ip:${ip}`, IP_LIMIT, IP_WINDOW_MS);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const data = parsed.data;

  let savedToSupabase = false;
  if (supabaseConfigured && supabase) {
    const { error } = await supabase
      .from("contact_messages")
      .insert({
        name: data.name,
        email: data.email,
        request: data.request || null,
      });

    if (error) {
      return NextResponse.json(
        { error: "Could not save inquiry", detail: error.message },
        { status: 500 }
      );
    }
    savedToSupabase = true;
  }

  let forwardedToN8n = false;
  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "takers-daily-contact",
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
    {
      ok: true,
      savedToSupabase,
      forwardedToN8n,
    },
    { status: 200 }
  );
}