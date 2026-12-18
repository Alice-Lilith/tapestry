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
      className={cn("relative flex h-11 w-full touch-none items-center select-none", className)}
    >
      <Primitive.Track className="relative h-(--thread) grow bg-line">
        <Primitive.Range className="absolute h-full bg-accent" />
      </Primitive.Track>
      <Primitive.Thumb
        aria-label={label}
        className="block h-5 w-2.5 cursor-grab rounded-[3px] bg-accent transition-transform duration-150 hover:scale-110 active:cursor-grabbing"
      />
    </Primitive.Root>
  );
}
