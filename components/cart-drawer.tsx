"use client";

import { useEffect, useState, type FormEvent } from "react";
import { X, Plus, Minus, Trash2, CheckCircle2, Loader2 } from "lucide-react";
import { useCart, lineTotal, subtotal, totalWithDelivery, DELIVERY_FEE, type CartItem } from "@/context/cart-store";
import { GcashQr } from "@/components/gcash-qr";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { formatPhp } from "@/data/menu";

type Status = "idle" | "loading" | "success" | "error";

const PICKUP_OPTIONS = ["15 mins", "30 mins", "45 mins", "1 hour", "Custom time"];

const gcashPaymentUrl = process.env.NEXT_PUBLIC_GCASH_PAYMENT_URL || "";
const gcashQrContent =
  process.env.NEXT_PUBLIC_GCASH_QR_CONTENT ||
  process.env.NEXT_PUBLIC_GCASH_PAYMENT_URL ||
  "";

interface OrderItemPayload {
  itemId: string;
  name: string;
  price: number;
  oatmilk: boolean;
  qty: number;
}

function toPayload(items: CartItem[]): OrderItemPayload[] {
  return items.map((item) => ({
    itemId: item.itemId,
    name: item.name,
    price: lineTotal(item),
    oatmilk: item.oatmilk,
    qty: item.qty,
  }));
}

export function CartDrawer() {
  const { items, isOpen, closeCart, updateQty, removeItem, clear, fulfillment, setFulfillment, paymentMethod, setPaymentMethod } = useCart();
  const count = items.reduce((n, i) => n + i.qty, 0);
  const itemsTotal = subtotal(items);
  const deliveryFee = fulfillment === "delivery" ? DELIVERY_FEE : 0;
  const total = totalWithDelivery(items, fulfillment);

  const [form, setForm] = useState({
    customerName: "",
    phoneNumber: "",
    pickupTime: "30 mins",
    notes: "",
    deliveryAddress: "",
  });
  const [status, setStatus] = useState<Status>("idle");
  const [orderId, setOrderId] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [lastPayment, setLastPayment] = useState<{
    url: string;
    pending: boolean;
  }>({ url: "", pending: false });

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeCart();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, closeCart]);

  function reset() {
    setStatus("idle");
    setOrderId(null);
    setMessage("");
    setLastPayment({ url: "", pending: false });
    setForm({
      customerName: "",
      phoneNumber: "",
      pickupTime: "30 mins",
      notes: "",
      deliveryAddress: "",
    });
  }

  function handleClose() {
    closeCart();
    setTimeout(reset, 250);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: form.customerName,
          phoneNumber: form.phoneNumber,
          pickupTime: form.pickupTime,
          fulfillmentType: fulfillment,
          deliveryFee,
          deliveryAddress: fulfillment === "delivery" ? form.deliveryAddress : null,
          paymentMethod,
          items: toPayload(items),
          totalAmount: total,
          notes: form.notes,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error || "Could not send your order.");
        return;
      }
      setStatus("success");
      setOrderId(data.orderId ?? null);
      setLastPayment({
        url: data.paymentUrl || (paymentMethod === "gcash" ? gcashPaymentUrl : ""),
        pending: paymentMethod === "gcash",
      });
      clear();
    } catch {
      setStatus("error");
      setMessage("Could not send your order.");
    }
  }

  return (
    <div className={isOpen ? "fixed inset-0 z-50" : "hidden"} aria-hidden={!isOpen}>
      <button
        type="button"
        aria-label="Close cart"
        onClick={handleClose}
        className="absolute inset-0 cursor-default bg-espresso-earth/50 backdrop-blur-sm"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-oat-cream shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-espresso-earth/10 px-5 py-4">
          <h2 id="cart-drawer-title" className="font-serif text-2xl font-bold text-matcha-deep">
            Your Order
            {count > 0 && (
              <span className="ml-2 align-middle text-sm font-sans font-semibold text-sand-muted">
                {count} {count === 1 ? "drink" : "drinks"}
              </span>
            )}
          </h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-espresso-earth hover:bg-espresso-earth/10"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {status === "success" ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            {lastPayment.pending ? (
              <Loader2 className="h-12 w-12 animate-spin text-[#007DFE]" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="h-12 w-12 text-matcha-light" aria-hidden="true" />
            )}
            <h3 className="font-serif text-2xl font-bold text-matcha-deep">
              {lastPayment.pending
                ? "Payment pending confirmation"
                : "Order sent to the barista!"}
            </h3>
            {orderId && (
              <p className="text-sand-muted">Reference: {orderId}</p>
            )}
            <p className="max-w-xs text-espresso-earth/70">
              {lastPayment.pending
                ? "Complete the payment in GCash to confirm your order. We'll mark it ready as soon as the payment is verified."
                : "We'll have it whisked and ready at your pickup time. See you at the counter."}
            </p>
            {lastPayment.url && (
              <a
                href={lastPayment.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#007DFE] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#0066d6]"
              >
                Proceed to GCash
              </a>
            )}
            <Button className="mt-2" onClick={handleClose}>
              Done
            </Button>
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center text-espresso-earth/60">
            <p className="font-serif text-xl font-semibold text-matcha-deep">
              Your cart is empty.
            </p>
            <p className="text-sm">
              Add a drink from the menu to start your pickup order.
            </p>
          </div>
        ) : (
          <div className="flex flex-1 flex-col overflow-y-auto px-5 py-4">
            <ul className="flex flex-col gap-4">
              {items.map((item, index) => (
                <li key={index} className="rounded-2xl border border-espresso-earth/10 bg-oat-surface p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-serif font-semibold text-espresso-earth">
                        {item.name}
                      </p>
                      <p className="mt-0.5 text-xs text-sand-muted">
                        {item.oatmilk ? "Oatmilk" : "Regular milk"}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(index)}
                      aria-label={`Remove ${item.name}`}
                      className="text-sand-muted hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() => updateQty(index, item.qty - 1)}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-espresso-earth/20 text-espresso-earth hover:bg-espresso-earth/10"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-6 text-center font-semibold text-espresso-earth">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() => updateQty(index, item.qty + 1)}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-espresso-earth/20 text-espresso-earth hover:bg-espresso-earth/10"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                    <span className="font-bold text-matcha-deep">
                      {formatPhp(lineTotal(item))}
                    </span>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-6 rounded-2xl bg-matcha-deep p-4 text-oat-cream">
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-oat-cream/80">Subtotal</span>
                  <span className="font-semibold">{formatPhp(itemsTotal)}</span>
                </div>
                {deliveryFee > 0 && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-oat-cream/80">Delivery fee</span>
                    <span className="font-semibold">{formatPhp(deliveryFee)}</span>
                  </div>
                )}
                <div className="mt-1 flex items-center justify-between border-t border-oat-cream/20 pt-1.5">
                  <span className="font-medium">Total</span>
                  <span className="font-bold">{formatPhp(total)}</span>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
              <fieldset>
                <legend className="mb-2 text-sm font-medium text-espresso-earth">
                  How would you like it?
                </legend>
                <div className="flex gap-2" role="radiogroup" aria-label="Fulfillment type">
                  <button
                    type="button"
                    role="radio"
                    aria-checked={fulfillment === "pickup"}
                    onClick={() => setFulfillment("pickup")}
                    className={`flex-1 rounded-xl border px-3 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-matcha-light/40 ${
                      fulfillment === "pickup"
                        ? "border-matcha-deep bg-matcha-deep text-oat-cream"
                        : "border-espresso-earth/20 bg-oat-surface text-espresso-earth hover:border-matcha-light"
                    }`}
                  >
                    Pickup
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={fulfillment === "delivery"}
                    onClick={() => setFulfillment("delivery")}
                    className={`flex-1 rounded-xl border px-3 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-matcha-light/40 ${
                      fulfillment === "delivery"
                        ? "border-matcha-deep bg-matcha-deep text-oat-cream"
                        : "border-espresso-earth/20 bg-oat-surface text-espresso-earth hover:border-matcha-light"
                    }`}
                  >
                    Delivery (+{formatPhp(DELIVERY_FEE)})
                  </button>
                </div>
              </fieldset>

              {fulfillment === "delivery" && (
                <div>
                  <label htmlFor="cart-address" className="mb-1.5 block text-sm font-medium text-espresso-earth">
                    Delivery address
                  </label>
                  <Input
                    id="cart-address"
                    required
                    placeholder="Street, barangay, landmark…"
                    value={form.deliveryAddress}
                    onChange={(e) => setForm({ ...form, deliveryAddress: e.target.value })}
                  />
                </div>
              )}

              <div>
                <label htmlFor="cart-name" className="mb-1.5 block text-sm font-medium text-espresso-earth">
                  Name
                </label>
                <Input
                  id="cart-name"
                  required
                  autoComplete="name"
                  placeholder="Your name"
                  value={form.customerName}
                  onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                />
              </div>

              <div>
                <label htmlFor="cart-phone" className="mb-1.5 block text-sm font-medium text-espresso-earth">
                  Phone number
                </label>
                <Input
                  id="cart-phone"
                  required
                  type="tel"
                  inputMode="tel"
                  placeholder="09xx xxx xxxx"
                  value={form.phoneNumber}
                  onChange={(e) => setForm({ ...form, phoneNumber: e.target.value })}
                />
              </div>

              <div>
                <label htmlFor="cart-pickup" className="mb-1.5 block text-sm font-medium text-espresso-earth">
                  Estimated pickup time
                </label>
                <select
                  id="cart-pickup"
                  value={form.pickupTime}
                  onChange={(e) => setForm({ ...form, pickupTime: e.target.value })}
                  className="h-12 w-full rounded-xl border border-espresso-earth/15 bg-oat-surface px-3 text-espresso-earth focus:border-matcha-light focus:outline-none focus:ring-2 focus:ring-matcha-light/30"
                >
                  {PICKUP_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="cart-notes" className="mb-1.5 block text-sm font-medium text-espresso-earth">
                  Special notes <span className="text-sand-muted">(optional)</span>
                </label>
                <Input
                  id="cart-notes"
                  placeholder="Anything else for the barista?"
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                />
              </div>

              {status === "error" && (
                <p className="text-sm text-red-500" role="alert">
                  {message}
                </p>
              )}

              <fieldset>
                <legend className="mb-2 text-sm font-medium text-espresso-earth">
                  Payment method
                </legend>
                <div
                  className="flex gap-2"
                  role="radiogroup"
                  aria-label="Payment method"
                >
                  <button
                    type="button"
                    role="radio"
                    aria-checked={paymentMethod === "cod"}
                    onClick={() => setPaymentMethod("cod")}
                    className={`flex-1 rounded-xl border px-3 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-matcha-light/40 ${
                      paymentMethod === "cod"
                        ? "border-matcha-deep bg-matcha-deep text-oat-cream"
                        : "border-espresso-earth/20 bg-oat-surface text-espresso-earth hover:border-matcha-light"
                    }`}
                  >
                    Cash on Delivery
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={paymentMethod === "gcash"}
                    onClick={() => setPaymentMethod("gcash")}
                    className={`flex-1 rounded-xl border px-3 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-matcha-light/40 ${
                      paymentMethod === "gcash"
                        ? "border-matcha-deep bg-matcha-deep text-oat-cream"
                        : "border-espresso-earth/20 bg-oat-surface text-espresso-earth hover:border-matcha-light"
                    }`}
                  >
                    GCash
                  </button>
                </div>
              </fieldset>

              {paymentMethod === "gcash" && (
                <div className="flex flex-col items-center gap-3 rounded-2xl border border-[#007DFE]/30 bg-[#007DFE]/5 p-4 text-center">
                  <p className="text-sm font-semibold text-espresso-earth">
                    Pay {formatPhp(total)} via GCash
                  </p>
                  <GcashQr value={gcashQrContent} />
                  <p className="text-xs leading-relaxed text-espresso-earth/70">
                    Scan to pay, or tap below to open GCash. After paying,
                    you&rsquo;ll be brought back to finish your order.
                  </p>
                  {gcashPaymentUrl && (
                    <a
                      href={gcashPaymentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#007DFE] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0066d6]"
                    >
                      Proceed to GCash
                    </a>
                  )}
                </div>
              )}

              <Button type="submit" disabled={status === "loading"} className="w-full">
                {status === "loading" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Sending…
                  </>
                ) : (
                  "Confirm & Send to Barista"
                )}
              </Button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}