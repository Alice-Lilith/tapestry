import { Search } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "../cn.ts";

export interface SearchFieldProps extends Omit<ComponentProps<"input">, "type" | "onChange"> {
  label: string;
  value: string;
  onValueChange: (value: string) => void;
}

export function SearchField({
  label,
  value,
  onValueChange,
  className,
  ...props
}: SearchFieldProps) {
  return (
    <label
      className={cn(
        "flex h-11 items-center gap-2 rounded-md border border-line bg-surface/85 px-3 text-subtle backdrop-blur-sm transition-colors focus-within:border-accent",
        className,
      )}
    >
      <span className="sr-only">{label}</span>
      <Search aria-hidden className="size-[1.1rem] shrink-0" />
      <input
        type="search"
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
        className="h-full min-w-0 flex-1 bg-transparent text-fg outline-none placeholder:text-subtle [&::-webkit-search-cancel-button]:hidden"
        {...props}
      />
    </label>
  );
}
