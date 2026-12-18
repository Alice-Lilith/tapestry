import { DropdownMenu } from "radix-ui";
import type { ReactNode } from "react";
import { cn } from "../cn.ts";

export interface MenuItem {
  label: string;
  icon?: ReactNode;
  tone?: "default" | "danger";
  onSelect: () => void;
}

export interface MenuProps {
  trigger: ReactNode;
  items: MenuItem[];
  align?: "start" | "end";
}

export function Menu({ trigger, items, align = "end" }: MenuProps) {
  return (
    <DropdownMenu.Root modal={false}>
      <DropdownMenu.Trigger asChild>{trigger}</DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align={align}
          sideOffset={6}
          className="z-50 min-w-44 animate-pop-in rounded-md border border-line bg-surface p-1 text-fg shadow-sheet"
        >
          {items.map((item) => (
            <DropdownMenu.Item
              key={item.label}
              onSelect={item.onSelect}
              className={cn(
                "flex min-h-10 cursor-pointer items-center gap-2.5 rounded-sm px-3 text-sm font-semibold outline-none data-[highlighted]:bg-raised [&_svg]:size-4",
                item.tone === "danger" ? "text-danger" : "text-fg",
              )}
            >
              {item.icon}
              {item.label}
            </DropdownMenu.Item>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
