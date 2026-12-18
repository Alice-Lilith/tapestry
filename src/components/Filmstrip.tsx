import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "../cn.ts";

export interface FilmstripItem {
  key: string;
  label: string;
  thumbnail: ReactNode;
}

export interface FilmstripProps {
  label: string;
  items: FilmstripItem[];
  current: number[];
  onSelect: (index: number) => void;
  dir?: "ltr" | "rtl";
  className?: string;
}

export function Filmstrip({
  label,
  items,
  current,
  onSelect,
  dir = "ltr",
  className,
}: FilmstripProps) {
  const list = useRef<HTMLOListElement>(null);
  const first = current[0];
  useEffect(() => {
    list.current
      ?.querySelector('[aria-current="true"]')
      ?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }, [first]);

  return (
    <ol
      ref={list}
      aria-label={label}
      dir={dir}
      className={cn(
        "flex items-end gap-1.5 overflow-x-auto px-2 pt-2 pb-3 [scrollbar-width:none] [justify-content:safe_center]",
        className,
      )}
    >
      {items.map((item, index) => {
        const selected = current.includes(index);
        return (
          <li key={item.key} className="shrink-0">
            <button
              type="button"
              aria-label={item.label}
              aria-current={selected}
              onClick={() => onSelect(index)}
              className={cn(
                "relative block cursor-pointer rounded-[3px] transition duration-200 ease-out-soft hover:-translate-y-[3px] hover:opacity-90 [&_img]:h-16 [&_img]:w-auto [&_img]:rounded-[2px] max-sm:[&_img]:h-13",
                selected ? "opacity-100" : "opacity-50",
              )}
            >
              {item.thumbnail}
              <span className="absolute bottom-[3px] left-[3px] rounded-[3px] bg-black/70 px-1 text-[0.65rem] font-bold text-white tabular-nums">
                {index + 1}
              </span>
              {selected && (
                <span
                  aria-hidden
                  className="absolute inset-x-0 -bottom-[7px] h-(--thread) bg-accent"
                />
              )}
            </button>
          </li>
        );
      })}
    </ol>
  );
}
