import { cn } from "../cn.ts";

export type StepState = "done" | "current" | "todo";

export interface Step {
  state: StepState;
  weight?: number;
  label?: string;
}

export interface StepMeterProps {
  label: string;
  steps: Step[];
  valueText: string;
  className?: string;
}

const states = {
  done: "h-4 bg-muted/55",
  current: "h-7 bg-accent",
  todo: "h-4 bg-line",
};

export function StepMeter({ label, steps, valueText, className }: StepMeterProps) {
  const current = steps.findIndex((step) => step.state === "current");
  return (
    <div
      role="meter"
      aria-label={label}
      aria-valuemin={1}
      aria-valuemax={steps.length}
      aria-valuenow={current + 1}
      aria-valuetext={valueText}
      className={cn("flex h-7 items-end gap-[3px]", className)}
    >
      {steps.map((step, index) => (
        <span
          key={index}
          title={step.label}
          className={cn(
            "rounded-[1px] transition-[height,background-color] duration-300",
            states[step.state],
          )}
          style={{ flex: step.weight ?? 1 }}
        />
      ))}
    </div>
  );
}
