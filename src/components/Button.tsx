import { Slot } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "../cn.ts";

const variants = {
  primary: "bg-accent text-on-accent shadow-lg shadow-accent/20 hover:brightness-110",
  secondary: "bg-raised text-fg ring-1 ring-line hover:bg-fg/10",
  glass: "bg-glass text-fg ring-1 ring-line backdrop-blur-xl hover:bg-fg/15",
  ghost: "text-muted hover:bg-fg/8 hover:text-fg",
  danger: "bg-danger text-white hover:brightness-110",
};

const sizes = {
  sm: "h-8 gap-1.5 px-3 text-xs [&_svg]:size-3.5",
  md: "h-10 gap-2 px-4 text-sm [&_svg]:size-4",
  lg: "h-12 gap-2.5 px-6 text-base [&_svg]:size-5",
};

export type ButtonVariant = keyof typeof variants;
export type ButtonSize = keyof typeof sizes;

export interface ButtonProps extends ComponentProps<"button"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  asChild?: boolean;
}

export function Button({
  variant = "primary",
  size = "md",
  asChild = false,
  className,
  ...props
}: ButtonProps) {
  const Component = asChild ? Slot.Root : "button";
  return (
    <Component
      {...(asChild ? {} : { type: "button" as const })}
      {...props}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-medium whitespace-nowrap transition duration-200 ease-spring select-none active:scale-95 disabled:pointer-events-none disabled:opacity-40",
        variants[variant],
        sizes[size],
        className,
      )}
    />
  );
}
