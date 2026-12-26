import { Children, isValidElement, type ReactNode } from "react";
import { cn } from "../cn.ts";
import { Button } from "./Button.tsx";
import { Skeleton } from "./Feedback.tsx";

export interface CardGridMore {
  label: string;
  loading: boolean;
  onLoad: () => void;
}

export interface CardGridProps {
  label: string;
  children?: ReactNode;
  row?: boolean;
  pending?: number;
  placeholderClassName?: string;
  more?: CardGridMore;
  className?: string;
}

export function CardGrid({
  label,
  children,
  row = false,
  pending = 0,
  placeholderClassName = "aspect-[2/3]",
  more,
  className,
}: CardGridProps) {
  const cards = Children.toArray(children);
  return (
    <div className={className}>
      <ul
        aria-label={label}
        aria-busy={pending > 0 || more?.loading ? true : undefined}
        className={cn(
          row
            ? "-mx-1 grid auto-cols-[minmax(7.5rem,9.5rem)] grid-flow-col gap-4 overflow-x-auto px-1 pb-2"
            : "grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-[repeat(auto-fill,minmax(9.5rem,1fr))] sm:gap-x-6",
        )}
      >
        {cards.map((card, index) => (
          <li
            key={isValidElement(card) && card.key !== null ? card.key : index}
            className="min-w-0"
          >
            {card}
          </li>
        ))}
        {Array.from({ length: pending }, (_, index) => (
          <li key={`pending-${index}`} aria-hidden className="min-w-0">
            <Skeleton className={placeholderClassName} />
            <Skeleton className="mt-2.5 h-3.5 w-4/5" />
            <Skeleton className="mt-1.5 h-3 w-1/2" />
          </li>
        ))}
      </ul>
      {more && (
        <div className="mt-8 flex justify-center">
          <Button disabled={more.loading} onClick={more.onLoad}>
            {more.loading ? "Loading…" : more.label}
          </Button>
        </div>
      )}
    </div>
  );
}
