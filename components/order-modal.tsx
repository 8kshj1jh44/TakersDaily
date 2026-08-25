"use client";

import { useState } from "react";
import { ShoppingBag, Check } from "lucide-react";
import { Dialog } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useSite } from "@/components/site-provider";
import { useCart, DELIVERY_FEE } from "@/context/cart-store";
import { formatPhp, OATMILK_UPGRADE } from "@/data/menu";

export function OrderModal() {
  const { activeModal, closeModal, orderItem } = useSite();
  const open = activeModal === "order";
  const { addItem, openCart, fulfillment, setFulfillment } = useCart();

  const [oatmilk, setOatmilk] = useState(false);
  const [added, setAdded] = useState(false);

  function handleClose() {
    closeModal();
    setTimeout(() => setAdded(false), 200);
  }

  function handleAdd() {
    if (!orderItem) return;
    addItem({
      itemId: orderItem.id,
      name: orderItem.name,
      unitPrice: orderItem.price,
      oatmilk,
    });
    setAdded(true);
  }

  function handleGoToCart() {
    handleClose();
    openCart();
  }

  return (
    <Dialog open={open} onClose={handleClose} labelledBy="order-modal-title">
      {orderItem && (
        <>
          <h2
            id="order-modal-title"
            className="font-serif text-2xl font-bold text-matcha-deep"
          >
            {orderItem.name}
          </h2>
          <p className="mt-1 text-2xl font-bold text-matcha-light">
            {formatPhp(orderItem.price)}
          </p>

          {added ? (
            <div className="mt-6 flex flex-col gap-4">
              <div className="flex items-center gap-3 rounded-xl bg-matcha-light/15 p-4 text-matcha-light">
                <Check className="h-5 w-5" aria-hidden="true" />
                <p className="font-medium">Added to your order.</p>
              </div>
              <Button onClick={handleGoToCart}>View Cart &amp; Checkout</Button>
            </div>
          ) : (
            <div className="mt-6 flex flex-col gap-5">
              <div className="flex items-center justify-between rounded-xl border border-matcha-light/25 bg-oat-surface px-4 py-3">
                <label
                  htmlFor="order-oatmilk"
                  className="cursor-pointer text-sm font-medium text-espresso-earth"
                >
                  Oatmilk upgrade{" "}
                  <span className="text-sand-muted">
                    (+{formatPhp(OATMILK_UPGRADE)})
                  </span>
                </label>
                <input
                  id="order-oatmilk"
                  type="checkbox"
                  checked={oatmilk}
                  onChange={(e) => setOatmilk(e.target.checked)}
                  className="h-5 w-5 accent-matcha-deep"
                />
              </div>

              <fieldset>
                <legend className="mb-2 text-sm font-medium text-espresso-earth">
                  Pickup or delivery?
                </legend>
                <div
                  className="flex gap-2"
                  role="radiogroup"
                  aria-label="Pickup or delivery"
                >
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

              <div className="flex flex-col gap-3 sm:flex-row">
                <Button variant="secondary" onClick={handleAdd} className="flex-1">
                  Add to Cart
                </Button>
                <Button onClick={handleGoToCart} className="flex-1">
                  <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                  Add &amp; Checkout
                </Button>
              </div>
            </div>
          )}
        </>
      )}
    </Dialog>
  );
}