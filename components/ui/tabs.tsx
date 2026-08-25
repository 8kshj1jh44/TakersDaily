"use client";

import { useId, useState, type ReactNode } from "react";

export interface Tab {
  id: string;
  label: string;
  content: ReactNode;
}

interface TabsProps {
  tabs: Tab[];
  className?: string;
}

export function Tabs({ tabs, className = "" }: TabsProps) {
  const baseId = useId();
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className={className}>
      <div
        role="tablist"
        aria-label="Menu categories"
        className="flex flex-wrap gap-2"
      >
        {tabs.map((tab, index) => {
          const selected = index === activeIndex;
          return (
            <button
              key={tab.id}
              id={`${baseId}-tab-${tab.id}`}
              role="tab"
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveIndex(index)}
              onKeyDown={(e) => {
                const next = (i: number) => (i + tabs.length) % tabs.length;
                let target = -1;
                if (e.key === "ArrowRight") target = next(activeIndex + 1);
                if (e.key === "ArrowLeft") target = next(activeIndex - 1);
                if (e.key === "Home") target = 0;
                if (e.key === "End") target = tabs.length - 1;
                if (target >= 0) {
                  e.preventDefault();
                  setActiveIndex(target);
                  document
                    .getElementById(`${baseId}-tab-${tabs[target].id}`)
                    ?.focus();
                }
              }}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-matcha-light/40 ${
                selected
                  ? "bg-matcha-deep text-oat-cream"
                  : "bg-oat-surface text-espresso-earth hover:bg-matcha-light/15"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {tabs.map((tab, index) => (
        <div
          key={tab.id}
          id={`${baseId}-panel-${tab.id}`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${tab.id}`}
          tabIndex={0}
          hidden={index !== activeIndex}
          className="focus-visible:outline-none"
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
}