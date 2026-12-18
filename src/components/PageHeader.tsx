import type { ReactNode } from "react";
import { cn } from "../cn.ts";

export interface PageHeaderProps {
  kicker?: ReactNode;
  title: ReactNode;
  actions?: ReactNode;
  className?: string;
}

export function PageHeader({ kicker, title, actions, className }: PageHeaderProps) {
  return (
    <header className={cn("flex flex-wrap items-end justify-between gap-4", className)}>
      <div className="min-w-0">
        {kicker && <p className="mb-2 text-sm font-semibold text-accent-ink">{kicker}</p>}
        <h1 className="font-display text-display-lg">{title}</h1>
      </div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </header>
  );
}
