import { motion } from "motion/react";
import { cn } from "../cn.ts";

export interface AmbientProps {
  color?: string;
  secondary?: string;
  intensity?: number;
  className?: string;
}

export function Ambient({
  color = "var(--color-accent)",
  secondary = "rgb(40 120 220 / 0.5)",
  intensity = 0.35,
  className,
}: AmbientProps) {
  return (
    <motion.div
      aria-hidden
      className={cn("pointer-events-none fixed inset-0 blur-[40px]", className)}
      initial={false}
      animate={{
        background: `radial-gradient(60% 50% at 20% 0%, ${color} 0%, transparent 70%), radial-gradient(50% 40% at 90% 10%, ${secondary} 0%, transparent 70%)`,
      }}
      transition={{ duration: 1.2 }}
      style={{ opacity: intensity }}
    />
  );
}
