import type { ComponentProps } from "react";
import { cx } from "@/lib/utils";

type ButtonLinkProps = ComponentProps<"a"> & {
  variant?: "solid" | "ghost";
  size?: "md" | "lg";
};

export function ButtonLink({
  variant = "solid",
  size = "md",
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <a
      className={cx(
        "group inline-flex items-center justify-center gap-3 rounded-full font-mono uppercase tracking-[0.16em] transition-[background-color,border-color,color,transform] duration-300",
        size === "lg" ? "px-7 py-4 text-[11px]" : "px-6 py-3.5 text-[10px]",
        variant === "solid"
          ? "bg-accent text-background hover:bg-[#3b82f6]"
          : "border border-line bg-white/[0.02] text-foreground hover:border-foreground/30 hover:bg-white/[0.05]",
        className,
      )}
      {...props}
    >
      {children}
    </a>
  );
}
