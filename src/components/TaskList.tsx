import { Check, RotateCcw, X } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "../cn.ts";
import { Button, type ButtonProps } from "./Button.tsx";
import { IconButton } from "./IconButton.tsx";
import { Progress } from "./Progress.tsx";

export type TaskState = "queued" | "running" | "done" | "failed";

export interface Task {
  id: string;
  title: string;
  detail?: ReactNode;
  state: TaskState;
  progress?: number;
  problem?: string;
  end?: ReactNode;
}

export interface TaskListProps {
  label: string;
  tasks: Task[];
  onCancel?: (id: string) => void;
  onRetry?: (id: string) => void;
  className?: string;
}

const waiting: Record<TaskState, string> = {
  queued: "Waiting",
  running: "",
  done: "Done",
  failed: "Failed",
};

export function TaskList({ label, tasks, onCancel, onRetry, className }: TaskListProps) {
  return (
    <ul aria-label={label} className={cn("flex flex-col", className)}>
      {tasks.map((task) => (
        <li
          key={task.id}
          className="flex items-center gap-3 border-b border-line py-3 last:border-b-0"
        >
          <div className="grid min-w-0 flex-1 gap-1">
            <span className="truncate text-[0.95rem] font-semibold text-fg">{task.title}</span>
            {task.state === "failed" && task.problem ? (
              <span role="alert" className="text-sm text-danger">
                {task.problem}
              </span>
            ) : task.state === "running" ? (
              <Progress
                label={`${task.title}: ${Math.round(task.progress ?? 0)}%`}
                value={task.progress ?? 0}
                className="mt-1"
              />
            ) : (
              <span className="flex items-center gap-1.5 text-sm text-muted">
                {task.state === "done" && <Check aria-hidden className="size-3.5 text-success" />}
                {task.detail ?? waiting[task.state]}
              </span>
            )}
          </div>
          {task.end}
          {task.state === "failed" && onRetry && (
            <IconButton label={`Retry ${task.title}`} size="sm" onClick={() => onRetry(task.id)}>
              <RotateCcw />
            </IconButton>
          )}
          {(task.state === "queued" || task.state === "running") && onCancel && (
            <IconButton label={`Cancel ${task.title}`} size="sm" onClick={() => onCancel(task.id)}>
              <X />
            </IconButton>
          )}
        </li>
      ))}
    </ul>
  );
}

export interface ProgressButtonProps extends Omit<ButtonProps, "children"> {
  state: "idle" | TaskState;
  progress?: number;
  children: ReactNode;
  working: ReactNode;
  done: ReactNode;
  retry?: ReactNode;
}

export function ProgressButton({
  state,
  progress = 0,
  children,
  working,
  done,
  retry = "Try again",
  variant = "primary",
  className,
  disabled,
  ...props
}: ProgressButtonProps) {
  const busy = state === "queued" || state === "running";
  const shown = Math.round(Math.min(100, Math.max(0, progress)));
  return (
    <Button
      {...props}
      variant={state === "done" ? "secondary" : variant}
      disabled={disabled || busy}
      aria-busy={busy || undefined}
      className={cn("relative isolate overflow-hidden disabled:opacity-100", className)}
    >
      {state === "running" && (
        <span
          aria-hidden
          className="absolute inset-y-0 left-0 -z-10 bg-fg/15 transition-[width] duration-300 ease-out-soft"
          style={{ width: `${shown}%` }}
        />
      )}
      {state === "idle" && children}
      {state === "queued" && "Waiting…"}
      {state === "running" && (
        <span className="tabular-nums">
          {working} {shown}%
        </span>
      )}
      {state === "done" && (
        <>
          <Check aria-hidden />
          {done}
        </>
      )}
      {state === "failed" && retry}
    </Button>
  );
}
