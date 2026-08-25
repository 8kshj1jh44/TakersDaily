"use client";

import type { FlavorNote } from "@/components/taste-flavors";
import { TasteFlavors } from "@/components/taste-flavors";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface MenuItem {
  name: string;
  description: string;
  price: string;
  notes: FlavorNote[];
}

interface MenuCategory {
  id: string;
  title: string;
  tagline: string;
  items: MenuItem[];
}

const categories: MenuCategory[] = [
  {
    id: "ceremonial-matcha",
    title: "Ceremonial Matcha",
    tagline: "Whisked fresh, Uji single-origin.",
    items: [
      {
        name: "Signature Bowl",
        description: "Ceremonial grade Uji matcha, whisked to a velvety crema.",
        price: "$6.50",
        notes: [
          { label: "Umami", icon: "leaf" },
          { label: "Vegetal Sweetness", icon: "sparkle" },
        ],
      },
      {
        name: "Iced Cloud Matcha",
        description: "Over cold-pressed oat milk, finished with a soft foam.",
        price: "$7.50",
        notes: [
          { label: "Umami", icon: "leaf" },
          { label: "Creamy", icon: "sparkle" },
        ],
      },
      {
        name: "Golden Matcha Latte",
        description: "Matcha, turmeric, and a whisper of honey.",
        price: "$7.00",
        notes: [
          { label: "Earthy", icon: "leaf" },
          { label: "Warm Spice", icon: "flame" },
        ],
      },
    ],
  },
  {
    id: "specialty-espresso",
    title: "Specialty Espresso",
    tagline: "Single-origin, slow-pulled.",
    items: [
      {
        name: "Daily Cortado",
        description: "Balanced single-origin espresso with silky steamed milk.",
        price: "$5.00",
        notes: [
          { label: "Roasted Caramel", icon: "flame" },
          { label: "Nutty", icon: "sparkle" },
        ],
      },
      {
        name: "Single-Origin Pour Over",
        description: "Hand-brewed, one cup at a time.",
        price: "$5.50",
        notes: [
          { label: "Bright Acidity", icon: "sparkle" },
          { label: "Berry", icon: "leaf" },
        ],
      },
      {
        name: "Espresso Tonic",
        description: "Espresso over sparkling tonic, bright and unexpected.",
        price: "$6.50",
        notes: [
          { label: "Citrus", icon: "leaf" },
          { label: "Effervescent", icon: "sparkle" },
        ],
      },
    ],
  },
  {
    id: "signature-tonics",
    title: "Signature Tonics",
    tagline: "Fresh, seasonal, zero syrup.",
    items: [
      {
        name: "Oat & Sage Tonic",
        description: "Cold oat milk, fresh sage, and a soft herbal finish.",
        price: "$6.00",
        notes: [
          { label: "Herbaceous", icon: "leaf" },
          { label: "Creamy", icon: "sparkle" },
        ],
      },
      {
        name: "Yuzu Spark",
        description: "Bright yuzu, sparkling water, and a touch of mint.",
        price: "$6.00",
        notes: [
          { label: "Citrus", icon: "leaf" },
          { label: "Minty", icon: "sparkle" },
        ],
      },
    ],
  },
];

export function Menu() {
  return (
    <section id="menu" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sand-muted">
            The Menu
          </p>
          <h2 className="mt-4 font-serif text-4xl font-bold text-matcha-deep sm:text-5xl">
            Crafted to be savored.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-espresso-earth/75">
            Every category is made in-house, from scratch, using only real
            ingredients. Order ahead for pickup and we&rsquo;ll have it ready
            the moment you arrive.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {categories.map((cat) => (
            <div key={cat.id}>
              <h3 className="font-serif text-2xl font-bold text-matcha-deep">
                {cat.title}
              </h3>
              <p className="mt-1 text-sm text-sand-muted">{cat.tagline}</p>

              <div className="mt-6 flex flex-col gap-4">
                {cat.items.map((item) => (
                  <Card key={item.name} className="flex flex-col gap-3">
                    <div className="flex items-start justify-between gap-4">
                      <h4 className="font-serif text-lg font-semibold text-espresso-earth">
                        {item.name}
                      </h4>
                      <span className="whitespace-nowrap font-semibold text-matcha-deep">
                        {item.price}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-espresso-earth/70">
                      {item.description}
                    </p>
                    <TasteFlavors notes={item.notes} />
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <Button
            size="lg"
            onClick={() =>
              document
                .getElementById("visit")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Order for Pickup
          </Button>
        </div>
      </div>
    </section>
  );
}