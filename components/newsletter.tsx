"use client";

import { useState, type FormEvent } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type Status = "idle" | "loading" | "success" | "error";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setStatus("error");
        setMessage(data.error || "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      setMessage(data.message || "Welcome to the club — you're in!");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  }

  return (
    <section id="newsletter" className="scroll-mt-24 bg-matcha-deep py-24">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sand-muted">
          The Daily Club
        </p>
        <h2 className="mt-4 font-serif text-4xl font-bold text-oat-cream sm:text-5xl">
          Buy 10 Drinks, Get the 11th Free.
        </h2>
        <p className="mt-4 text-lg text-oat-cream/80">
          Join the list for first access to seasonal specials, private tasting
          nights, and our loyalty perk — collect ten drinks and your next one
          is on us.
        </p>

        {status === "success" ? (
          <div
            className="mx-auto mt-8 flex max-w-md items-center justify-center gap-3 rounded-xl border border-matcha-light bg-matcha-light/20 px-5 py-4 text-oat-cream"
            role="status"
          >
            <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
            <p className="font-medium">{message}</p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <Input
              id="newsletter-email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-oat-surface"
            />
            <Button
              type="submit"
              variant="secondary"
              disabled={status === "loading"}
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              {status === "loading" ? "Sending…" : "Join the Club"}
            </Button>
          </form>
        )}

        {status === "error" && (
          <p className="mt-4 text-sm text-red-300" role="alert">
            {message}
          </p>
        )}
      </div>
    </section>
  );
}