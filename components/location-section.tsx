"use client";

import { MapPin, Clock, Navigation, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SocialLinks } from "@/components/social-links";

const MAPS_URL =
  "https://www.google.com/maps/place/Sanol+Eatery/@8.492635,123.8004581";
const EMBED_URL =
  "https://www.google.com/maps?q=8.492635,123.8004581&z=16&output=embed";

const details = [
  {
    icon: MapPin,
    label: "Find us",
    value: "Loboc Lower, Oroquieta City, Misamis Occidental",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Daily · 8:00 AM – 9:00 PM",
  },
];

export function LocationSection() {
  return (
    <section
      id="visit"
      className="torn-edge torn-edge--top torn-edge--bottom bg-oat-surface/50 py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-stretch gap-12 lg:grid-cols-2">
          <div className="flex flex-col justify-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sand-muted">
              Location &amp; Hours
            </p>
            <h2 className="mt-4 font-serif text-4xl font-bold leading-tight text-matcha-deep sm:text-5xl">
              Come for the pour. Stay for the ritual.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-espresso-earth/80">
              Tucked into Loboc Lower in Oroquieta City, we&rsquo;re open every
              single day from 8 AM until 9 PM. Order ahead for pickup or pull
              up a chair and watch your drink come together.
            </p>

            <div className="mt-8 flex flex-col gap-4">
              {details.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-matcha-deep text-oat-cream">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm text-sand-muted">{label}</p>
                    <p className="font-medium text-espresso-earth">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            <Button
              className="mt-8 w-fit"
              onClick={() => window.open(MAPS_URL, "_blank", "noopener,noreferrer")}
            >
              <Navigation className="h-4 w-4" aria-hidden="true" />
              Navigate via Google Maps
            </Button>
          </div>

          <div className="flex flex-col gap-6">
            <div className="overflow-hidden rounded-3xl border border-espresso-earth/10 bg-oat-cream shadow-lg">
              <iframe
                src={EMBED_URL}
                title="Map to Takers Daily, Loboc Lower, Oroquieta City"
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="min-h-[300px] w-full border-0"
              />
            </div>

            <div className="flex flex-col items-start gap-4 rounded-3xl border border-espresso-earth/10 bg-matcha-deep p-6 text-oat-cream">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-oat-cream/15">
                <Camera className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold">
                  Join the daily feed.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-oat-cream/75">
                  Tag <span className="font-semibold text-oat-cream">@takersdaily</span>{" "}
                  in your matcha and cold brew moments — we feature the best
                  pours from Loboc Lower and beyond.
                </p>
              </div>
              <SocialLinks variant="pill" tone="light" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}