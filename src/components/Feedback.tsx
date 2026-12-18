import type { ComponentProps, ReactNode } from "react";
import { cn } from "../cn.ts";

const tones = {
  info: "border-line bg-surface text-fg [&>svg]:text-accent-ink",
  danger: "border-danger/35 bg-danger/8 text-fg [&>svg]:text-danger",
};

export interface AlertProps {
  tone?: keyof typeof tones;
  icon?: ReactNode;
  children: ReactNode;
  action?: ReactNode;
  className?: string;
}

export function Alert({ tone = "info", icon, children, action, className }: AlertProps) {
  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      className={cn(
        "flex animate-fade-in items-start gap-3 rounded-md border px-4 py-3 text-sm [&>svg]:mt-0.5 [&>svg]:size-4 [&>svg]:shrink-0",
        tones[tone],
        className,
      )}
    >
      {icon}
      <div className="min-w-0 flex-1 leading-relaxed">{children}</div>
      {action}
    </div>
  );
}

export function Skeleton({ className, ...props }: ComponentProps<"div">) {
  return <div {...props} className={cn("animate-pulse rounded-sm bg-fg/7", className)} />;
}
