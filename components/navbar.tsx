"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X, ShoppingBag } from "lucide-react";
import { useSite } from "@/components/site-provider";
import { Button } from "@/components/ui/button";
import { SocialLinks } from "@/components/social-links";
import { useCart } from "@/context/cart-store";

const links = [
  { href: "#menu", label: "Menu" },
  { href: "#story", label: "The Ritual" },
  { href: "#visit", label: "Visit" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { openModal } = useSite();
  const { items, openCart } = useCart();
  const count = items.reduce((n, i) => n + i.qty, 0);

  return (
    <header className="sticky top-0 z-40 border-b border-espresso-earth/10 bg-oat-cream/90 backdrop-blur">
      <nav
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6"
        aria-label="Main"
      >
        <a href="#top" className="flex items-center gap-2.5" aria-label="Takers Daily home">
          <Image
            src="/logo.png"
            alt="Takers Daily logo"
            width={40}
            height={40}
            priority
            className="h-10 w-10 rounded-full object-cover"
          />
          <span className="font-serif text-2xl font-bold text-matcha-deep">
            Takers<span className="text-matcha-light">Daily</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-espresso-earth transition-colors hover:text-matcha-light"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <SocialLinks variant="icon" />
          <Button
            size="sm"
            variant="secondary"
            onClick={openCart}
            aria-label={`Open cart, ${count} items`}
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            {count > 0 ? `Cart (${count})` : "Cart"}
          </Button>
          <Button size="sm" onClick={() => openModal("discount")}>
            Join The Daily Club
          </Button>
        </div>

        <button
          type="button"
          onClick={openCart}
          aria-label={`Open cart, ${count} items`}
          className="relative inline-flex h-10 w-10 items-center justify-center rounded-lg text-matcha-deep md:hidden"
        >
          <ShoppingBag className="h-6 w-6" />
          {count > 0 && (
            <span className="absolute right-0.5 top-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-matcha-light px-1 text-[10px] font-bold text-oat-cream">
              {count}
            </span>
          )}
        </button>
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-matcha-deep md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-espresso-earth/10 bg-oat-cream px-4 pb-6 pt-4 md:hidden">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-lg font-medium text-espresso-earth"
              >
                {link.label}
              </a>
            ))}
            <SocialLinks variant="icon" />
            <Button
              className="mt-2 w-full"
              onClick={() => {
                setOpen(false);
                openModal("discount");
              }}
            >
              Join The Daily Club
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}