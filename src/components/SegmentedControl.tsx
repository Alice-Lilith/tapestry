import { motion } from "motion/react";
import { ToggleGroup } from "radix-ui";
import { useId, type ReactNode } from "react";
import { cn } from "../cn.ts";
import { Tooltip } from "./Tooltip.tsx";

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
  icon?: ReactNode;
}

export interface SegmentedControlProps<T extends string> {
  label: string;
  value: T;
  options: SegmentedOption<T>[];
  onValueChange: (value: T) => void;
  iconOnly?: boolean;
  className?: string;
}

export function SegmentedControl<T extends string>({
  label,
  value,
  options,
  onValueChange,
  iconOnly = false,
  className,
}: SegmentedControlProps<T>) {
  const indicator = useId();
  return (
    <ToggleGroup.Root
      type="single"
      aria-label={label}
      value={value}
      onValueChange={(next: string) => {
        if (next) onValueChange(next as T);
      }}
      className={cn("inline-flex gap-0.5 rounded-full bg-fg/8 p-1", className)}
    >
      {options.map((option) => {
        const item = (
          <ToggleGroup.Item
            key={option.value}
            value={option.value}
            aria-label={iconOnly ? option.label : undefined}
            className={cn(
              "relative flex h-8 items-center justify-center gap-1.5 rounded-full text-sm font-medium transition-colors duration-200 [&_svg]:size-4",
              option.value === value ? "text-on-accent" : "text-muted hover:text-fg",
              iconOnly ? "w-8" : "px-3.5",
            )}
          >
            {option.value === value && (
              <motion.span
                layoutId={indicator}
                transition={{ type: "spring", stiffness: 500, damping: 38 }}
                className="absolute inset-0 rounded-full bg-accent shadow-md shadow-accent/25"
              />
            )}
            <span className="relative flex items-center gap-1.5">
              {option.icon}
              {!iconOnly && option.label}
            </span>
          </ToggleGroup.Item>
        );
        return iconOnly ? (
          <Tooltip key={option.value} content={option.label}>
            {item}
          </Tooltip>
        ) : (
          item
        );
      })}
    </ToggleGroup.Root>
  );
}
