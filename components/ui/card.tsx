import { forwardRef, type HTMLAttributes } from "react";

export const Card = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className = "", ...props }, ref) => (
    <div
      ref={ref}
      className={`rounded-2xl border border-espresso-earth/10 bg-oat-surface p-6 ${className}`}
      {...props}
    />
  )
);
Card.displayName = "Card";