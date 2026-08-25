"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { Dialog } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useSite } from "@/components/site-provider";

type Status = "idle" | "loading" | "success" | "error";

export function ContactModal() {
  const { activeModal, closeModal } = useSite();
  const open = activeModal === "contact";

  const [form, setForm] = useState({ name: "", email: "", request: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  function handleClose() {
    closeModal();
    setTimeout(() => setStatus("idle"), 200);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error || "Something went wrong.");
        return;
      }
      setStatus("success");
      setMessage("Thanks — we&rsquo;ll be in touch soon.");
      setForm({ name: "", email: "", request: "" });
    } catch {
      setStatus("error");
      setMessage("Something went wrong.");
    }
  }

  return (
    <Dialog open={open} onClose={handleClose} labelledBy="contact-modal-title">
      <h2
        id="contact-modal-title"
        className="font-serif text-2xl font-bold text-matcha-deep"
      >
        Say hello.
      </h2>
      <p className="mt-2 text-espresso-earth/75">
        Catering, wholesale, a special request, or just to say the matcha was
        perfect — we&rsquo;d love to hear from you.
      </p>

      {status === "success" ? (
        <div className="mt-6 flex items-center gap-3 rounded-xl bg-matcha-light/15 p-4 text-matcha-light">
          <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          <p className="font-medium">{message}</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
          <div>
            <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-espresso-earth">
              Name
            </label>
            <Input
              id="contact-name"
              name="name"
              required
              autoComplete="name"
              placeholder="Your name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>

          <div>
            <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-espresso-earth">
              Email
            </label>
            <Input
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>

          <div>
            <label htmlFor="contact-request" className="mb-1.5 block text-sm font-medium text-espresso-earth">
              Your request
            </label>
            <Textarea
              id="contact-request"
              name="request"
              rows={4}
              placeholder="Tell us what you need…"
              value={form.request}
              onChange={(e) => setForm({ ...form, request: e.target.value })}
            />
          </div>

          {status === "error" && (
            <p className="text-sm text-red-500" role="alert">
              {message}
            </p>
          )}

          <Button type="submit" disabled={status === "loading"}>
            {status === "loading" ? "Sending…" : "Send Message"}
          </Button>
        </form>
      )}
    </Dialog>
  );
}