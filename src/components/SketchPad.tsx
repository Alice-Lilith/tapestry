import { useRef, type PointerEvent, type ReactNode } from "react";
import { cn } from "../cn.ts";

export type SketchStroke = [number, number][];

export interface SketchPadProps {
  label: string;
  strokes: SketchStroke[];
  onStrokesChange: (strokes: SketchStroke[]) => void;
  strokeWidth?: number;
  children?: ReactNode;
  className?: string;
}

export function SketchPad({
  label,
  strokes,
  onStrokesChange,
  strokeWidth = 3.4,
  children,
  className,
}: SketchPadProps) {
  const drawing = useRef(false);
  const latest = useRef(strokes);
  latest.current = strokes;
  const update = (next: SketchStroke[]) => {
    latest.current = next;
    onStrokesChange(next);
  };

  const point = (event: PointerEvent<SVGSVGElement>): [number, number] => {
    const box = event.currentTarget.getBoundingClientRect();
    const x = box.width ? ((event.clientX - box.left) / box.width) * 100 : 0;
    const y = box.height ? ((event.clientY - box.top) / box.height) * 100 : 0;
    return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
  };

  return (
    <div
      className={cn(
        "relative aspect-square w-full overflow-hidden rounded-md border border-line bg-canvas",
        className,
      )}
    >
      {children}
      <svg
        role="img"
        aria-label={label}
        viewBox="0 0 100 100"
        className="absolute inset-0 size-full cursor-crosshair touch-none"
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture?.(event.pointerId);
          drawing.current = true;
          update([...latest.current, [point(event)]]);
        }}
        onPointerMove={(event) => {
          if (!drawing.current) return;
          const last = latest.current.at(-1);
          if (!last) return;
          update([...latest.current.slice(0, -1), [...last, point(event)]]);
        }}
        onPointerUp={() => (drawing.current = false)}
        onPointerCancel={() => (drawing.current = false)}
      >
        {strokes.map((stroke, index) => (
          <polyline
            key={index}
            points={stroke.map(([x, y]) => `${x},${y}`).join(" ")}
            fill="none"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="stroke-accent"
          />
        ))}
      </svg>
    </div>
  );
}
