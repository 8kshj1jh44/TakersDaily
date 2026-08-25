import { forwardRef, type TextareaHTMLAttributes } from "react";

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className = "", ...props }, ref) => (
    <textarea
      ref={ref}
      className={`w-full rounded-xl border border-espresso-earth/15 bg-oat-surface px-4 py-3 text-espresso-earth placeholder:text-sand-muted focus:border-matcha-light focus:outline-none focus:ring-2 focus:ring-matcha-light/30 disabled:opacity-60 ${className}`}
      {...props}
    />
  )
);
Textarea.displayName = "Textarea";