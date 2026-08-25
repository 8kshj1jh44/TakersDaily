export function TasteTags({ flavors }: { flavors: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Flavor profile">
      {flavors.map((flavor) => (
        <li
          key={flavor}
          className="rounded-full border border-matcha-light/25 bg-oat-cream/60 px-2.5 py-0.5 text-[11px] font-medium capitalize text-matcha-light"
        >
          {flavor}
        </li>
      ))}
    </ul>
  );
}