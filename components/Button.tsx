import type { AnchorHTMLAttributes, ReactNode } from "react";
import Magnetic from "./Magnetic";

interface ButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: "primary" | "ghost";
  children: ReactNode;
}

export default function Button({ variant = "primary", children, className = "", ...rest }: ButtonProps) {
  const base =
    "btn-sheen label inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 transition-colors duration-300 sm:px-7";
  const styles =
    variant === "primary"
      ? "btn-sheen-idle bg-action text-onaction hover:bg-signal hover:text-ink"
      : "border border-line2 text-bone hover:border-signal hover:text-signal";
  return (
    <Magnetic>
      <a data-cursor="button" className={`${base} ${styles} ${className}`} {...rest}>
        {children}
      </a>
    </Magnetic>
  );
}
