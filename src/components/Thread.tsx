import { motion } from "motion/react";
import { cn } from "../cn.ts";

export function Thread({ layoutId, className }: { layoutId: string; className?: string }) {
  return (
    <motion.span
      aria-hidden
      layoutId={layoutId}
      transition={{ type: "spring", stiffness: 520, damping: 42 }}
      className={cn(
        "pointer-events-none absolute inset-x-0 -bottom-px h-(--thread) bg-accent",
        className,
      )}
    />
  );
}
