import { ToggleGroup } from "radix-ui";
import { useId, type ReactNode } from "react";
import { cn } from "../cn.ts";
import { Thread } from "./Thread.tsx";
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
  stretch?: boolean;
  className?: string;
}

export function SegmentedControl<T extends string>({
  label,
  value,
  options,
  onValueChange,
  iconOnly = false,
  stretch = false,
  className,
}: SegmentedControlProps<T>) {
  const thread = useId();
  return (
    <ToggleGroup.Root
      type="single"
      aria-label={label}
      value={value}
      onValueChange={(next: string) => {
        if (next) onValueChange(next as T);
      }}
      className={cn(
        "gap-0.5 rounded-md border border-line bg-surface p-[3px]",
        stretch ? "flex w-full" : "inline-flex",
        className,
      )}
    >
      {options.map((option) => {
        const selected = option.value === value;
        const item = (
          <ToggleGroup.Item
            key={option.value}
            value={option.value}
            aria-label={iconOnly ? option.label : undefined}
            className={cn(
              "relative flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-[7px] text-sm font-semibold transition-colors duration-150 before:absolute before:inset-x-0 before:-inset-y-0.5 [&_svg]:size-4",
              selected ? "bg-raised text-fg" : "text-muted hover:text-fg",
              iconOnly ? "w-10" : "px-3.5",
              stretch && "flex-1",
            )}
          >
            {option.icon}
            {!iconOnly && option.label}
            {selected && <Thread layoutId={thread} className="inset-x-2.5 bottom-0" />}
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
