import { NextResponse } from "next/server";
import { z } from "zod";
import { supabase, supabaseConfigured } from "@/lib/supabaseClient";
import { rateLimit, clientIp } from "@/lib/rateLimit";

const newsletterSchema = z.object({
  email: z.string().trim().email("A valid email is required").max(254),
});

const webhookUrl = process.env.N8N_NEWSLETTER_WEBHOOK_URL;

// In-memory dedup guard so duplicates are rejected even without a database.
const subscribedEmails = new Set<string>();

const IP_LIMIT = 5;
const IP_WINDOW_MS = 10 * 60 * 1000; // 5 signups / 10 min / IP
const EMAIL_LIMIT = 1;
const EMAIL_WINDOW_MS = 60 * 1000; // 1 signup / min / email

export async function POST(request: Request) {
  const ip = clientIp(request.headers);

  const ipRate = rateLimit(`newsletter:ip:${ip}`, IP_LIMIT, IP_WINDOW_MS);
  if (!ipRate.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429, headers: { "Retry-After": String(ipRate.retryAfterSec) } }
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = newsletterSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const { email } = parsed.data;
  const normalized = email.toLowerCase();

  // Per-email rate limit (rejects repeat submits within the window).
  const emailRate = rateLimit(`newsletter:email:${normalized}`, EMAIL_LIMIT, EMAIL_WINDOW_MS);
  if (!emailRate.allowed) {
    return NextResponse.json(
      { error: "You've already signed up recently." },
      { status: 429, headers: { "Retry-After": String(emailRate.retryAfterSec) } }
    );
  }

  // Duplicate check.
  if (subscribedEmails.has(normalized)) {
    return NextResponse.json(
      { ok: true, alreadySubscribed: true, message: "You're already in the club — see you at the counter!" },
      { status: 200 }
    );
  }

  let alreadyInDb = false;
  if (supabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from("newsletter_leads")
      .select("email")
      .eq("email", normalized)
      .maybeSingle();
    if (!error && data) alreadyInDb = true;
  }
  if (alreadyInDb) {
    subscribedEmails.add(normalized);
    return NextResponse.json(
      { ok: true, alreadySubscribed: true, message: "You're already in the club — see you at the counter!" },
      { status: 200 }
    );
  }

  let savedToSupabase = false;
  if (supabaseConfigured && supabase) {
    const { error } = await supabase.from("newsletter_leads").insert({ email: normalized });
    if (error) {
      if (String(error.code).startsWith("23")) {
        // Unique constraint violation -> treat as duplicate.
        subscribedEmails.add(normalized);
        return NextResponse.json(
          { ok: true, alreadySubscribed: true, message: "You're already in the club — see you at the counter!" },
          { status: 200 }
        );
      }
      return NextResponse.json(
        { error: "Could not subscribe", detail: error.message },
        { status: 500 }
      );
    }
    savedToSupabase = true;
  }

  subscribedEmails.add(normalized);

  let forwardedToN8n = false;
  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "takers-daily-newsletter",
          email: normalized,
          timestamp: new Date().toISOString(),
        }),
      });
      forwardedToN8n = res.ok;
    } catch {
      forwardedToN8n = false;
    }
  }

  return NextResponse.json(
    { ok: true, savedToSupabase, forwardedToN8n, message: "Welcome to the club — you're in!" },
    { status: 200 }
  );
}