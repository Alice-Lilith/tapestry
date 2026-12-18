import { Progress as Primitive } from "radix-ui";
import { cn } from "../cn.ts";

export interface ProgressProps {
  label: string;
  value: number;
  max?: number;
  className?: string;
}

export function Progress({ label, value, max = 100, className }: ProgressProps) {
  return (
    <Primitive.Root
      aria-label={label}
      value={value}
      max={max}
      className={cn("relative h-(--thread) overflow-hidden rounded-[1px] bg-line", className)}
    >
      <Primitive.Indicator
        className="h-full bg-accent transition-[width] duration-500 ease-out-soft"
        style={{ width: `${(Math.min(value, max) / max) * 100}%` }}
      />
    </Primitive.Root>
  );
}
