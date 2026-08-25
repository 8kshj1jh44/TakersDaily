"use client";

import { Coffee } from "lucide-react";
import { Tabs } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TasteTags } from "@/components/taste-tags";
import { useSite } from "@/components/site-provider";
import { formatPhp, menu } from "@/data/menu";

export function MenuShowcase() {
  const { openOrder } = useSite();

  const tabs = menu.map((category) => ({
    id: category.id,
    label: category.title,
    content: (
      <div className="mt-6">
        <p className="text-sm text-sand-muted">{category.tagline}</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {category.items.map((item) => (
            <Card
              key={item.id}
              className="flex flex-col gap-3 transition-shadow hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-4">
                <h4 className="font-serif text-lg font-semibold text-espresso-earth">
                  {item.name}
                </h4>
                <span className="whitespace-nowrap font-bold text-matcha-deep">
                  {formatPhp(item.price)}
                </span>
              </div>
              {item.description && (
                <p className="text-sm leading-relaxed text-espresso-earth/70">
                  {item.description}
                </p>
              )}
              <TasteTags flavors={item.flavors} />
              <Button
                size="sm"
                variant="secondary"
                className="mt-auto w-full"
                onClick={() => openOrder(item)}
              >
                <Coffee className="h-4 w-4" aria-hidden="true" />
                Add to Cup
              </Button>
            </Card>
          ))}
        </div>
      </div>
    ),
  }));

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <div className="text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sand-muted">
          The Menu
        </p>
        <h2 className="mt-4 font-serif text-4xl font-bold text-matcha-deep sm:text-5xl">
          Choose your ritual.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-espresso-earth/75">
          Matcha classics, the Cloud Series, slow-brewed cold brew, and
          no-caffeine salted-foam specials. Order ahead for pickup.
        </p>
      </div>
      <Tabs tabs={tabs} className="mt-12" />
    </div>
  );
}