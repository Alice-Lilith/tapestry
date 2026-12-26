import { ToggleGroup } from "radix-ui";
import type { ReactNode } from "react";
import { cn } from "../cn.ts";

export interface FilterChip<T extends string> {
  value: T;
  label: string;
  icon?: ReactNode;
  count?: number;
}

export interface FilterChipsProps<T extends string> {
  label: string;
  chips: FilterChip<T>[];
  value: T[];
  onValueChange: (value: T[]) => void;
  single?: boolean;
  wrap?: boolean;
  className?: string;
}

const chipClass =
  "relative inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 text-sm font-semibold whitespace-nowrap transition-colors duration-150 ease-out-soft before:absolute before:inset-x-0 before:-inset-y-1 [&_svg]:size-4 data-[state=off]:border-line data-[state=off]:bg-surface data-[state=off]:text-muted data-[state=off]:hover:text-fg data-[state=on]:border-fg data-[state=on]:bg-fg data-[state=on]:text-canvas";

export function FilterChips<T extends string>({
  label,
  chips,
  value,
  onValueChange,
  single = false,
  wrap = false,
  className,
}: FilterChipsProps<T>) {
  const items = chips.map((chip) => (
    <ToggleGroup.Item key={chip.value} value={chip.value} className={chipClass}>
      {chip.icon}
      {chip.label}
      {chip.count !== undefined && (
        <span className="text-xs font-medium tabular-nums opacity-70">{chip.count}</span>
      )}
    </ToggleGroup.Item>
  ));
  const layout = cn(
    "flex gap-2",
    wrap ? "flex-wrap" : "-mx-1 overflow-x-auto px-1 py-1 [scrollbar-width:none]",
    className,
  );
  return single ? (
    <ToggleGroup.Root
      type="single"
      aria-label={label}
      value={value[0] ?? ""}
      onValueChange={(next: string) => {
        if (next) onValueChange([next as T]);
      }}
      className={layout}
    >
      {items}
    </ToggleGroup.Root>
  ) : (
    <ToggleGroup.Root
      type="multiple"
      aria-label={label}
      value={value}
      onValueChange={(next: string[]) => onValueChange(next as T[])}
      className={layout}
    >
      {items}
    </ToggleGroup.Root>
  );
}
