"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { Dialog } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useSite } from "@/components/site-provider";

type Status = "idle" | "loading" | "success" | "error";

export function DiscountModal() {
  const { activeModal, closeModal } = useSite();
  const open = activeModal === "discount";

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
        setMessage(data.error || "Something went wrong.");
        return;
      }
      setStatus("success");
      setMessage(data.message || "Welcome to the club — your loyalty card is on its way.");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Something went wrong.");
    }
  }

  function handleClose() {
    closeModal();
    setTimeout(() => setStatus("idle"), 200);
  }

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      labelledBy="discount-modal-title"
    >
      <h2
        id="discount-modal-title"
        className="font-serif text-2xl font-bold text-matcha-deep"
      >
        Join The Daily Club
      </h2>
      <p className="mt-2 text-espresso-earth/75">
        Drop your email to join the loyalty club — buy ten drinks and your
        next pour is on the house.
      </p>

      {status === "success" ? (
        <div className="mt-6 flex items-center gap-3 rounded-xl bg-matcha-light/15 p-4 text-matcha-light">
          <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          <p className="font-medium">{message}</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
          <label htmlFor="discount-email" className="sr-only">
            Email address
          </label>
          <Input
            id="discount-email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {status === "error" && (
            <p className="text-sm text-red-500" role="alert">
              {message}
            </p>
          )}
          <Button type="submit" disabled={status === "loading"}>
            {status === "loading" ? "Sending…" : "Send My Code"}
          </Button>
        </form>
      )}
    </Dialog>
  );
}