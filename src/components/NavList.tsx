import type { ReactNode } from "react";
import { cn } from "../cn.ts";

export interface NavListItem {
  key: string;
  label: ReactNode;
  detail?: ReactNode;
  depth?: number;
  lang?: string;
}

export interface NavListProps {
  label: string;
  items: NavListItem[];
  current?: string;
  onSelect: (key: string) => void;
  className?: string;
}

export function NavList({ label, items, current, onSelect, className }: NavListProps) {
  return (
    <ol aria-label={label} className={cn("-mx-2 flex flex-col", className)}>
      {items.map((item) => {
        const here = item.key === current;
        return (
          <li key={item.key}>
            <button
              type="button"
              aria-current={here ? "location" : undefined}
              onClick={() => onSelect(item.key)}
              className={cn(
                "relative flex min-h-11 w-full cursor-pointer items-baseline justify-between gap-4 rounded-md py-2.5 pr-2 text-left transition-colors duration-150 ease-out-soft hover:bg-raised active:translate-y-px",
                here && "bg-raised",
              )}
              style={{ paddingLeft: `${0.5 + (item.depth ?? 0) * 1}rem` }}
            >
              {here && (
                <span
                  aria-hidden
                  className="absolute inset-y-2 left-0 w-(--thread) rounded-[1px] bg-accent"
                />
              )}
              <span lang={item.lang} className={cn("min-w-0 text-fg", here && "font-semibold")}>
                {item.label}
              </span>
              {item.detail !== undefined && (
                <span className="shrink-0 text-sm text-muted tabular-nums">{item.detail}</span>
              )}
            </button>
          </li>
        );
      })}
    </ol>
  );
}
