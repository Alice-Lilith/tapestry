import { cn } from "../cn.ts";

export interface TapZone {
  label: string;
  onTap: () => void;
}

export interface TapZonesProps {
  left: TapZone;
  center?: TapZone;
  right: TapZone;
  className?: string;
}

export function TapZones({ left, center, right, className }: TapZonesProps) {
  return (
    <div className={cn("absolute inset-0 grid grid-cols-3", className)}>
      <button
        type="button"
        aria-label={left.label}
        onClick={left.onTap}
        className="cursor-w-resize outline-none"
      />
      {center ? (
        <button
          type="button"
          aria-label={center.label}
          onClick={center.onTap}
          className="outline-none"
        />
      ) : (
        <div />
      )}
      <button
        type="button"
        aria-label={right.label}
        onClick={right.onTap}
        className="cursor-e-resize outline-none"
      />
    </div>
  );
}
