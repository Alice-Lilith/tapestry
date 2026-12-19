import { Switch as Primitive } from "radix-ui";
import { useId, type ReactNode } from "react";
import { cn } from "../cn.ts";

export interface SwitchProps {
  label: ReactNode;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  className?: string;
}

export function Switch({ label, checked, onCheckedChange, className }: SwitchProps) {
  const id = useId();
  return (
    <div className={cn("flex min-h-11 items-center justify-between gap-4", className)}>
      <label htmlFor={id} className="cursor-pointer text-[0.95rem]">
        {label}
      </label>
      <Primitive.Root
        id={id}
        checked={checked}
        onCheckedChange={onCheckedChange}
        className="relative h-6 w-[2.6rem] shrink-0 cursor-pointer rounded-full border before:absolute before:-inset-2.5 border-line bg-raised transition-colors duration-200 data-[state=checked]:border-transparent data-[state=checked]:bg-accent"
      >
        <Primitive.Thumb className="block size-[1.1rem] translate-x-[2px] rounded-full bg-muted transition-transform duration-200 ease-out-soft data-[state=checked]:translate-x-[1.2rem] data-[state=checked]:bg-on-accent" />
      </Primitive.Root>
    </div>
  );
}
