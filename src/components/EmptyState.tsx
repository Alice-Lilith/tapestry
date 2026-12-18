import type { ReactNode } from "react";
import { cn } from "../cn.ts";

export interface EmptyStateProps {
  icon?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        "mx-auto flex max-w-md animate-rise flex-col items-center text-center",
        className,
      )}
    >
      {icon && <div className="text-subtle [&_svg]:size-10 [&_svg]:stroke-[1.4]">{icon}</div>}
      <h2 className="mt-5 font-display text-display-md">{title}</h2>
      {description && (
        <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{description}</p>
      )}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
