"use client";

import { BlurText } from "@/components/blur-text";
import { Button } from "@/components/ui/button";
import { SocialLinks } from "@/components/social-links";
import { StoreStatusBadge } from "@/components/store-status-badge";

const MAPS_URL =
  "https://www.google.com/maps/place/Sanol+Eatery/@8.492635,123.8004581";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-matcha-speckle">
      <div className="mx-auto max-w-6xl px-4 pb-24 pt-16 sm:px-6 sm:pt-24">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <StoreStatusBadge className="mb-6" tone="light" />

          <h1 className="font-serif text-5xl font-bold leading-[1.05] tracking-tight text-oat-cream sm:text-6xl lg:text-7xl">
            <BlurText
              text="We let the drinks do the talking."
              delay={0.05}
              className="text-balance"
            />
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-oat-cream/80">
            Artisanal matcha, slow cold brews, and layered salted-foam
            creations — whisked and poured fresh to order, every single day.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button
              size="lg"
              onClick={() =>
                document
                  .getElementById("menu")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Explore Menu &amp; Order Ahead
            </Button>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-13 items-center justify-center rounded-full border border-oat-cream/40 px-8 text-base font-semibold tracking-tight text-oat-cream transition-colors hover:bg-oat-cream hover:text-matcha-deep"
            >
              Get Directions
            </a>
          </div>

          <div className="mt-8 flex flex-col items-center gap-3">
            <SocialLinks variant="pill" tone="light" />
            <p className="text-sm text-oat-cream/60">
              Follow the pours @takersdaily
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}