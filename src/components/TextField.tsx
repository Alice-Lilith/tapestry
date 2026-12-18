import { useId, type ComponentProps, type ReactNode } from "react";
import { cn } from "../cn.ts";

export interface TextFieldProps extends Omit<ComponentProps<"input">, "type" | "onChange"> {
  label: ReactNode;
  value: string;
  onValueChange: (value: string) => void;
  type?: "text" | "password" | "url" | "email";
  hint?: ReactNode;
  error?: ReactNode;
}

export function TextField({
  label,
  value,
  onValueChange,
  type = "text",
  hint,
  error,
  className,
  ...props
}: TextFieldProps) {
  const id = useId();
  const note = error ?? hint;
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={note ? `${id}-note` : undefined}
        className="h-11 min-w-0 rounded-md border border-line bg-surface px-3 text-fg transition-colors outline-none placeholder:text-subtle hover:border-subtle focus:border-accent disabled:cursor-not-allowed disabled:opacity-55 aria-invalid:border-danger"
        {...props}
      />
      {note && (
        <p id={`${id}-note`} className={cn("text-sm", error ? "text-danger" : "text-muted")}>
          {note}
        </p>
      )}
    </div>
  );
}
