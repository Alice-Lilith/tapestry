import { ChevronRight } from "lucide-react";
import { useId, type ReactNode } from "react";
import { cn } from "../cn.ts";

export interface Choice<T extends string = string> {
  value: T;
  title: string;
  description?: string;
  icon?: ReactNode;
}

export interface ChoiceListProps<T extends string = string> {
  label: string;
  choices: Choice<T>[];
  onChoose: (value: T) => void;
  className?: string;
}

export function ChoiceList<T extends string = string>({
  label,
  choices,
  onChoose,
  className,
}: ChoiceListProps<T>) {
  const id = useId();
  return (
    <ul aria-label={label} className={cn("divide-y divide-line border-y border-line", className)}>
      {choices.map((choice) => (
        <li key={choice.value}>
          <button
            type="button"
            aria-labelledby={`${id}-${choice.value}-title`}
            aria-describedby={choice.description ? `${id}-${choice.value}-about` : undefined}
            onClick={() => onChoose(choice.value)}
            className="group flex min-h-16 w-full cursor-pointer items-center gap-3.5 rounded-sm px-2 py-3 text-left transition-colors duration-150 ease-out-soft hover:bg-fg/6 active:bg-fg/10"
          >
            {choice.icon && (
              <span
                aria-hidden
                className="grid size-7 shrink-0 place-items-center text-fg [&_svg]:size-6"
              >
                {choice.icon}
              </span>
            )}
            <span className="min-w-0 flex-1">
              <span
                id={`${id}-${choice.value}-title`}
                className="block text-[0.95rem] font-semibold text-fg"
              >
                {choice.title}
              </span>
              {choice.description && (
                <span
                  id={`${id}-${choice.value}-about`}
                  className="mt-0.5 block text-sm leading-snug text-muted"
                >
                  {choice.description}
                </span>
              )}
            </span>
            <ChevronRight
              aria-hidden
              className="size-4 shrink-0 text-subtle transition-transform duration-150 ease-out-soft group-hover:translate-x-0.5 group-hover:text-fg"
            />
          </button>
        </li>
      ))}
    </ul>
  );
}
