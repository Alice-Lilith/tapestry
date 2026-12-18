import { Tabs as Primitive } from "radix-ui";
import { useId, type ReactNode } from "react";
import { Thread } from "./Thread.tsx";

export interface TabItem<T extends string> {
  value: T;
  label: string;
  count?: number;
}

export interface TabsProps<T extends string> {
  label: string;
  value: T;
  items: TabItem<T>[];
  onValueChange: (value: T) => void;
  children?: ReactNode;
  end?: ReactNode;
  className?: string;
}

export function Tabs<T extends string>({
  label,
  value,
  items,
  onValueChange,
  children,
  end,
  className,
}: TabsProps<T>) {
  const thread = useId();
  return (
    <Primitive.Root
      value={value}
      onValueChange={(next) => onValueChange(next as T)}
      activationMode="manual"
      className={className}
    >
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <Primitive.List
          aria-label={label}
          className="relative flex min-w-0 flex-1 basis-[min(100%,26rem)] gap-5 overflow-x-auto border-b border-line [scrollbar-width:none] sm:gap-6"
        >
          {items.map((item) => (
            <Primitive.Trigger
              key={item.value}
              value={item.value}
              className="relative flex min-h-11 shrink-0 cursor-pointer items-center gap-1.5 text-[0.95rem] font-semibold whitespace-nowrap text-muted transition-colors duration-150 hover:text-fg data-[state=active]:text-fg"
            >
              {item.label}
              {item.count !== undefined && (
                <span className="font-normal text-subtle tabular-nums">{item.count}</span>
              )}
              {item.value === value && <Thread layoutId={thread} />}
            </Primitive.Trigger>
          ))}
        </Primitive.List>
        {end}
      </div>
      <Primitive.Content value={value} className="outline-none">
        {children}
      </Primitive.Content>
    </Primitive.Root>
  );
}
