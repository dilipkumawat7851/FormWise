import { ButtonHTMLAttributes, forwardRef } from "react";
import clsx from "clsx";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={clsx(
          "focus-ring inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-150 disabled:cursor-not-allowed disabled:opacity-50",
          size === "md" ? "px-5 py-2.5 text-sm" : "px-3.5 py-1.5 text-xs",
          variant === "primary" &&
            "bg-ink-950 text-white hover:bg-ink-800 active:scale-[0.98]",
          variant === "secondary" &&
            "border border-line bg-white text-ink-900 hover:border-ink-900/20 hover:bg-surface-muted active:scale-[0.98]",
          variant === "ghost" &&
            "text-ink-700 hover:bg-surface-sunken active:scale-[0.98]",
          variant === "danger" &&
            "bg-accent-rose/10 text-accent-rose hover:bg-accent-rose/20",
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
export default Button;
