import { Slot } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "../cn.ts";

const variants = {
  primary:
    "border-transparent bg-accent text-on-accent hover:bg-[color-mix(in_oklab,var(--color-accent),white_8%)]",
  secondary:
    "border-line bg-raised text-fg hover:bg-[color-mix(in_oklab,var(--color-raised),var(--color-fg)_8%)]",
  quiet: "border-transparent bg-transparent text-muted hover:bg-fg/8 hover:text-fg",
  danger: "border-danger/40 bg-transparent text-danger hover:bg-danger/10",
};

const sizes = {
  sm: "h-9 gap-1.5 px-3 text-sm [&_svg]:size-4",
  md: "h-11 gap-2 px-4 text-[0.95rem] [&_svg]:size-[1.1rem]",
  lg: "h-12 gap-2.5 px-5 text-base [&_svg]:size-5",
};

export type ButtonVariant = keyof typeof variants;
export type ButtonSize = keyof typeof sizes;

export interface ButtonProps extends ComponentProps<"button"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  asChild?: boolean;
}

export function Button({
  variant = "secondary",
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
        "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-md border font-semibold whitespace-nowrap transition duration-150 ease-out-soft select-none active:translate-y-px active:scale-[0.985] disabled:cursor-not-allowed disabled:opacity-45 disabled:active:transform-none [&_svg]:shrink-0",
        variants[variant],
        sizes[size],
        className,
      )}
    />
  );
}
