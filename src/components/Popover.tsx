import { Popover as Primitive } from "radix-ui";
import type { ReactNode } from "react";
import { cn } from "../cn.ts";

export interface PopoverProps {
  trigger: ReactNode;
  triggerLabel?: string;
  triggerClassName?: string;
  children: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
}

export function Popover({
  trigger,
  triggerLabel,
  triggerClassName,
  children,
  open,
  onOpenChange,
  className,
}: PopoverProps) {
  return (
    <Primitive.Root open={open} onOpenChange={onOpenChange}>
      <Primitive.Trigger
        aria-label={triggerLabel}
        className={cn(
          "cursor-pointer rounded-sm transition-colors duration-150 hover:bg-accent/10 data-[state=open]:bg-accent/15",
          triggerClassName,
        )}
      >
        {trigger}
      </Primitive.Trigger>
      <Primitive.Portal>
        <Primitive.Content
          sideOffset={8}
          collisionPadding={12}
          className={cn(
            "z-50 flex w-[min(20rem,calc(100vw-1.5rem))] animate-pop-in flex-col gap-3 rounded-lg border border-line bg-surface p-4 text-fg shadow-sheet outline-none",
            className,
          )}
        >
          {children}
        </Primitive.Content>
      </Primitive.Portal>
    </Primitive.Root>
  );
}
