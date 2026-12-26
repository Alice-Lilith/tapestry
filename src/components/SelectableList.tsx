import { Check } from "lucide-react";
import { Checkbox } from "radix-ui";
import { useId, useRef, type ReactNode } from "react";
import { cn } from "../cn.ts";
import { Button } from "./Button.tsx";

export interface SelectableItem {
  id: string;
  title: ReactNode;
  detail?: ReactNode;
  end?: ReactNode;
  disabled?: boolean;
  nested?: boolean;
}

export interface SelectableListProps {
  label: string;
  items: SelectableItem[];
  selected: string[];
  onSelectedChange: (selected: string[]) => void;
  actions?: ReactNode;
  className?: string;
}

export function SelectableList({
  label,
  items,
  selected,
  onSelectedChange,
  actions,
  className,
}: SelectableListProps) {
  const id = useId();
  const anchor = useRef<string | undefined>(undefined);
  const chosen = new Set(selected);
  const open = items.filter((item) => !item.disabled);
  const everything = open.length > 0 && open.every((item) => chosen.has(item.id));

  function toggle(target: string, range: boolean) {
    const next = new Set(chosen);
    const on = !chosen.has(target);
    const from = open.findIndex((item) => item.id === anchor.current);
    const to = open.findIndex((item) => item.id === target);
    const span =
      range && from >= 0 && to >= 0
        ? open.slice(Math.min(from, to), Math.max(from, to) + 1)
        : open.filter((item) => item.id === target);
    for (const item of span) {
      if (on) next.add(item.id);
      else next.delete(item.id);
    }
    anchor.current = target;
    onSelectedChange(items.filter((item) => next.has(item.id)).map((item) => item.id));
  }

  return (
    <div className={cn("flex flex-col", className)}>
      <ul aria-label={label} className="border-t border-line">
        {items.map((item) => {
          const checked = chosen.has(item.id);
          const box = `${id}-${item.id}`;
          return (
            <li
              key={item.id}
              className={cn(
                "flex min-h-14 items-center gap-3 border-b border-line py-2.5 pr-1",
                item.nested ? "bg-raised/50 pl-11" : "pl-1",
              )}
            >
              <Checkbox.Root
                id={box}
                checked={checked}
                disabled={item.disabled}
                onClick={(event) => {
                  event.preventDefault();
                  toggle(item.id, event.shiftKey);
                }}
                className="relative grid size-5 shrink-0 cursor-pointer place-items-center rounded-sm border-[1.5px] border-muted before:absolute before:-inset-3 transition-colors duration-150 disabled:cursor-default disabled:opacity-35 data-[state=checked]:border-accent data-[state=checked]:bg-accent data-[state=checked]:text-on-accent"
              >
                <Checkbox.Indicator>
                  <Check aria-hidden className="size-3.5" strokeWidth={3} />
                </Checkbox.Indicator>
              </Checkbox.Root>
              <label
                htmlFor={box}
                className={cn(
                  "grid min-w-0 flex-1",
                  item.disabled ? "cursor-default" : "cursor-pointer",
                )}
              >
                <span className="truncate text-[0.95rem] text-fg">{item.title}</span>
                {item.detail && <span className="truncate text-sm text-muted">{item.detail}</span>}
              </label>
              {item.end && <div className="flex shrink-0 items-center gap-1">{item.end}</div>}
            </li>
          );
        })}
      </ul>
      <div className="sticky bottom-0 flex items-center gap-3 border-t border-line bg-surface py-3">
        <Button
          variant="quiet"
          size="sm"
          disabled={open.length === 0}
          onClick={() => {
            anchor.current = undefined;
            onSelectedChange(everything ? [] : open.map((item) => item.id));
          }}
        >
          {everything ? "Select none" : "Select all"}
        </Button>
        <span aria-live="polite" className="text-sm text-muted tabular-nums">
          {selected.length > 0 && `${selected.length} selected`}
        </span>
        {actions && <div className="ml-auto flex items-center gap-2">{actions}</div>}
      </div>
    </div>
  );
}
