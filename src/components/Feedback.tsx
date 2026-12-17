import type { ComponentProps, ReactNode } from "react";
import { cn } from "../cn.ts";

const tones = {
  info: "bg-accent/12 text-fg ring-accent/25",
  danger: "bg-danger/12 text-danger ring-danger/25",
};

export interface AlertProps {
  tone?: keyof typeof tones;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function Alert({ tone = "info", icon, children, className }: AlertProps) {
  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      className={cn(
        "flex animate-fade-in items-start gap-3 rounded-xl px-4 py-3 text-sm ring-1 [&_svg]:mt-0.5 [&_svg]:size-4 [&_svg]:shrink-0",
        tones[tone],
        className,
      )}
    >
      {icon}
      <div className="min-w-0">{children}</div>
    </div>
  );
}

export function Skeleton({ className, ...props }: ComponentProps<"div">) {
  return <div {...props} className={cn("animate-pulse rounded-xl bg-fg/6", className)} />;
}
