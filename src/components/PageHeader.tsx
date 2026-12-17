import type { ReactNode } from "react";
import { cn } from "../cn.ts";

export interface PageHeaderProps {
  eyebrow?: ReactNode;
  title: ReactNode;
  actions?: ReactNode;
  className?: string;
}

export function PageHeader({ eyebrow, title, actions, className }: PageHeaderProps) {
  return (
    <header className={cn("flex items-end justify-between gap-4", className)}>
      <div className="min-w-0">
        {eyebrow && (
          <p className="text-xs font-medium tracking-[0.3em] text-subtle uppercase">{eyebrow}</p>
        )}
        <h1 className="mt-1 truncate text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
      </div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </header>
  );
}
