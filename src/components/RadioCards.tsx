import { RadioGroup } from "radix-ui";
import { useId, type ReactNode } from "react";
import { cn } from "../cn.ts";

export interface RadioCard<T extends string = string> {
  value: T;
  title: string;
  description?: string;
  detail?: ReactNode;
}

export interface RadioCardsProps<T extends string = string> {
  label: string;
  value: T;
  options: RadioCard<T>[];
  onValueChange: (value: T) => void;
  className?: string;
}

export function RadioCards<T extends string = string>({
  label,
  value,
  options,
  onValueChange,
  className,
}: RadioCardsProps<T>) {
  const id = useId();
  return (
    <RadioGroup.Root
      aria-label={label}
      value={value}
      onValueChange={(next) => onValueChange(next as T)}
      className={cn("flex flex-col gap-2", className)}
    >
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <div
            key={option.value}
            className={cn(
              "rounded-md border transition-colors duration-150 ease-out-soft",
              selected ? "border-fg/40 bg-raised/60" : "border-line hover:border-fg/25",
            )}
          >
            <RadioGroup.Item
              value={option.value}
              aria-labelledby={`${id}-${option.value}-title`}
              aria-describedby={option.description ? `${id}-${option.value}-about` : undefined}
              className="group flex min-h-14 w-full cursor-pointer items-start gap-3 rounded-md px-4 py-3.5 text-left"
            >
              <span
                aria-hidden
                className={cn(
                  "mt-0.5 grid size-[1.15rem] shrink-0 place-items-center rounded-full border-[1.5px] transition-colors duration-150",
                  selected ? "border-accent" : "border-subtle group-hover:border-fg",
                )}
              >
                <RadioGroup.Indicator className="size-2.5 animate-pop-in rounded-full bg-accent" />
              </span>
              <span className="min-w-0 flex-1">
                <span
                  id={`${id}-${option.value}-title`}
                  className="block text-[0.95rem] font-semibold text-fg"
                >
                  {option.title}
                </span>
                {option.description && (
                  <span
                    id={`${id}-${option.value}-about`}
                    className="mt-0.5 block text-sm leading-snug text-muted"
                  >
                    {option.description}
                  </span>
                )}
              </span>
            </RadioGroup.Item>
            {selected && option.detail && (
              <div className="pr-4 pb-4 pl-[2.9rem]">{option.detail}</div>
            )}
          </div>
        );
      })}
    </RadioGroup.Root>
  );
}
