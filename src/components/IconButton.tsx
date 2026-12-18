import { cn } from "../cn.ts";
import { Button, type ButtonProps } from "./Button.tsx";
import { Tooltip } from "./Tooltip.tsx";

export interface IconButtonProps extends Omit<ButtonProps, "aria-label"> {
  label: string;
}

const squares = { sm: "size-9", md: "size-11", lg: "size-12" };

export function IconButton({
  label,
  variant = "quiet",
  size = "md",
  className,
  ...props
}: IconButtonProps) {
  return (
    <Tooltip content={label}>
      <Button
        aria-label={label}
        variant={variant}
        size={size}
        className={cn("px-0", squares[size], className)}
        {...props}
      />
    </Tooltip>
  );
}
