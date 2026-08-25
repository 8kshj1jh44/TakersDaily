import { forwardRef, type HTMLAttributes } from "react";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "outline" | "success";
}

const variants = {
  default: "bg-matcha-deep text-oat-cream",
  outline: "border border-matcha-light/40 text-matcha-light",
  success: "bg-matcha-light text-oat-cream",
};

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className = "", variant = "default", ...props }, ref) => (
    <span
      ref={ref}
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide uppercase ${variants[variant]} ${className}`}
      {...props}
    />
  )
);
Badge.displayName = "Badge";