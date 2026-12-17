import { Slider as Primitive } from "radix-ui";
import { cn } from "../cn.ts";

export interface SliderProps {
  label: string;
  value: number;
  min?: number;
  max: number;
  step?: number;
  dir?: "ltr" | "rtl";
  onValueChange: (value: number) => void;
  className?: string;
}

export function Slider({
  label,
  value,
  min = 0,
  max,
  step = 1,
  dir,
  onValueChange,
  className,
}: SliderProps) {
  return (
    <Primitive.Root
      value={[value]}
      min={min}
      max={max}
      step={step}
      dir={dir}
      onValueChange={([next]) => next !== undefined && onValueChange(next)}
      className={cn(
        "group relative flex h-6 w-full touch-none items-center select-none",
        className,
      )}
    >
      <Primitive.Track className="relative h-1.5 grow overflow-hidden rounded-full bg-fg/15 transition-[height] group-hover:h-2">
        <Primitive.Range className="absolute h-full rounded-full bg-accent" />
      </Primitive.Track>
      <Primitive.Thumb
        aria-label={label}
        className="block size-4 rounded-full bg-accent shadow-lg ring-4 ring-accent/25 transition duration-200 ease-spring hover:scale-110 focus-visible:ring-8 focus-visible:outline-none"
      />
    </Primitive.Root>
  );
}
