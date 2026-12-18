import { Dialog } from "radix-ui";
import { X } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "../cn.ts";
import { Button } from "./Button.tsx";
import { useOpenerFocus } from "./opener.ts";

export interface SheetProps {
  title: ReactNode;
  description?: ReactNode;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: ReactNode;
  closeLabel?: string;
  className?: string;
}

export function Sheet({
  title,
  description,
  open,
  onOpenChange,
  children,
  closeLabel = "Close",
  className,
}: SheetProps) {
  const openerFocus = useOpenerFocus();
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40" />
        <Dialog.Content
          {...openerFocus}
          className={cn(
            "fixed top-3 right-3 bottom-3 z-50 flex w-[min(360px,calc(100%-1.5rem))] animate-sheet-in flex-col gap-5 overflow-y-auto rounded-lg border border-line bg-surface p-5 text-fg shadow-sheet outline-none",
            className,
          )}
        >
          <header className="flex items-center justify-between gap-3">
            <Dialog.Title className="font-display text-display-sm">{title}</Dialog.Title>
            <Dialog.Close asChild>
              <Button variant="quiet" aria-label={closeLabel} className="size-11 px-0">
                <X />
              </Button>
            </Dialog.Close>
          </header>
          {description ? (
            <Dialog.Description className="text-sm text-muted">{description}</Dialog.Description>
          ) : (
            <Dialog.Description className="sr-only">{title}</Dialog.Description>
          )}
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function SheetSection({ label, children }: { label: ReactNode; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-2">
      <h3 className="text-sm font-semibold text-muted">{label}</h3>
      {children}
    </section>
  );
}
