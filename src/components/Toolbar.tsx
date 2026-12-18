import type { ComponentProps } from "react";
import { cn } from "../cn.ts";

export function Toolbar({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      role="toolbar"
      {...props}
      className={cn(
        "inline-flex items-center gap-1 rounded-md border border-line bg-surface p-1 shadow-lift",
        className,
      )}
    />
  );
}

export function ToolbarSeparator({ className }: { className?: string }) {
  return <div aria-hidden className={cn("mx-1 h-5 w-px bg-line", className)} />;
}
