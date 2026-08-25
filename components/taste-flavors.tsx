import { Leaf, Flame, Sparkles } from "lucide-react";

const iconMap = {
  leaf: Leaf,
  flame: Flame,
  sparkle: Sparkles,
} as const;

export type TasteIcon = keyof typeof iconMap;

export interface FlavorNote {
  label: string;
  icon?: TasteIcon;
}

export function TasteFlavors({ notes }: { notes: FlavorNote[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Flavor notes">
      {notes.map((note) => {
        const Icon = note.icon ? iconMap[note.icon] : Sparkles;
        return (
          <li
            key={note.label}
            className="inline-flex items-center gap-1.5 rounded-full border border-matcha-light/25 bg-oat-cream/60 px-2.5 py-1 text-xs font-medium text-matcha-light"
          >
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            {note.label}
          </li>
        );
      })}
    </ul>
  );
}