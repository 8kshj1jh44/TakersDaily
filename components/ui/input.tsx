import { forwardRef, type InputHTMLAttributes } from "react";

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className = "", ...props }, ref) => (
    <input
      ref={ref}
      className={`h-12 w-full rounded-xl border border-espresso-earth/15 bg-oat-surface px-4 text-espresso-earth placeholder:text-sand-muted focus:border-matcha-light focus:outline-none focus:ring-2 focus:ring-matcha-light/30 disabled:opacity-60 ${className}`}
      {...props}
    />
  )
);
Input.displayName = "Input";