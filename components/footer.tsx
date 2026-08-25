"use client";

import Image from "next/image";
import { Clock } from "lucide-react";
import { SocialLinks } from "@/components/social-links";

export function Footer() {
  return (
    <footer className="border-t border-espresso-earth/10 bg-matcha-deep text-oat-cream">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-4 py-5 sm:px-6">
        <a href="#top" className="flex items-center gap-2" aria-label="Takers Daily home">
          <Image
            src="/logo.png"
            alt="Takers Daily logo"
            width={32}
            height={32}
            priority
            className="h-8 w-8 rounded-full object-cover"
          />
          <span className="font-serif text-xl font-bold">
            Takers<span className="text-matcha-light">Daily</span>
          </span>
        </a>

        <p className="text-sm text-oat-cream/60">
          We let the drinks do the talking.
        </p>

        <nav className="flex items-center gap-5 text-sm text-oat-cream/80" aria-label="Footer">
          <a href="#menu" className="hover:text-oat-cream">
            Menu
          </a>
          <a href="#story" className="hover:text-oat-cream">
            The Ritual
          </a>
          <a href="#visit" className="hover:text-oat-cream">
            Visit
          </a>
        </nav>

        <span className="flex items-center gap-2 text-sm text-oat-cream/70">
          <Clock className="h-4 w-4" aria-hidden="true" />
          Open daily until 9 PM
        </span>

        <SocialLinks variant="icon" tone="light" />

        <p className="text-xs text-oat-cream/50">
          © {new Date().getFullYear()} Takers Daily
        </p>
      </div>
    </footer>
  );
}