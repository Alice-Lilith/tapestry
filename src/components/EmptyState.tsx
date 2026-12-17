import { motion } from "motion/react";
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
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 26 }}
      className={cn("mx-auto flex max-w-sm flex-col items-center text-center", className)}
    >
      {icon && (
        <div className="grid size-16 place-items-center rounded-2xl bg-fg/5 text-muted ring-1 ring-line [&_svg]:size-7">
          {icon}
        </div>
      )}
      <h2 className="mt-5 text-xl font-semibold">{title}</h2>
      {description && <p className="mt-2 text-sm text-muted">{description}</p>}
      {action && <div className="mt-6">{action}</div>}
    </motion.div>
  );
}
