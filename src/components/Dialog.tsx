import { Dialog as Primitive } from "radix-ui";
import { ArrowLeft, X } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "../cn.ts";
import { Button } from "./Button.tsx";
import { useOpenerFocus } from "./opener.ts";

export interface DialogProps {
  title: ReactNode;
  description?: ReactNode;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: ReactNode;
  closeLabel?: string;
  backLabel?: string;
  onBack?: () => void;
  className?: string;
}

export function Dialog({
  title,
  description,
  open,
  onOpenChange,
  children,
  closeLabel = "Close",
  backLabel = "Back",
  onBack,
  className,
}: DialogProps) {
  const openerFocus = useOpenerFocus();
  return (
    <Primitive.Root open={open} onOpenChange={onOpenChange}>
      <Primitive.Portal>
        <Primitive.Overlay className="fixed inset-0 z-40 animate-fade-in bg-scrim" />
        <Primitive.Content
          {...openerFocus}
          aria-describedby={description ? undefined : ""}
          className={cn(
            "fixed top-1/2 left-1/2 z-50 flex max-h-[calc(100dvh-1.5rem)] w-[min(520px,calc(100%-1.5rem))] -translate-x-1/2 -translate-y-1/2 animate-pop-in flex-col gap-6 overflow-y-auto rounded-lg border border-line bg-surface p-5 text-fg shadow-sheet outline-none sm:p-8",
            className,
          )}
        >
          <header className="flex items-start gap-1">
            {onBack && (
              <Button
                variant="quiet"
                aria-label={backLabel}
                className="-mt-1.5 -ml-2.5 size-11 px-0"
                onClick={onBack}
              >
                <ArrowLeft />
              </Button>
            )}
            <div className="flex min-w-0 flex-1 flex-col gap-2 pt-1">
              <Primitive.Title className="font-display text-display-md">{title}</Primitive.Title>
              {description && (
                <Primitive.Description className="text-[0.95rem] leading-relaxed text-muted">
                  {description}
                </Primitive.Description>
              )}
            </div>
            <Primitive.Close asChild>
              <Button
                variant="quiet"
                aria-label={closeLabel}
                className="-mt-1.5 -mr-2.5 size-11 px-0"
              >
                <X />
              </Button>
            </Primitive.Close>
          </header>
          {children}
        </Primitive.Content>
      </Primitive.Portal>
    </Primitive.Root>
  );
}
