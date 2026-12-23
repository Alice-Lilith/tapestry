import { cn } from "../cn.ts";

export interface ProgressSegment {
  key: string;
  label: string;
  weight: number;
}

export interface SegmentedProgressProps {
  label: string;
  segments: ProgressSegment[];
  value: number;
  valueText?: string;
  onSelect: (index: number) => void;
  dir?: "ltr" | "rtl";
  className?: string;
}

export function SegmentedProgress({
  label,
  segments,
  value,
  valueText,
  onSelect,
  dir = "ltr",
  className,
}: SegmentedProgressProps) {
  const total = segments.reduce((sum, segment) => sum + segment.weight, 0) || 1;
  let start = 0;
  return (
    <div
      role="group"
      aria-label={valueText ? `${label}, ${valueText}` : label}
      dir={dir}
      className={cn("flex h-8 items-center gap-[3px]", className)}
    >
      {segments.map((segment, index) => {
        const share = segment.weight / total;
        const filled = share > 0 ? Math.min(1, Math.max(0, (value - start) / share)) : 0;
        start += share;
        return (
          <button
            key={segment.key}
            type="button"
            aria-label={segment.label}
            aria-current={filled > 0 && filled < 1 ? "step" : undefined}
            title={segment.label}
            onClick={() => onSelect(index)}
            className="group relative h-8 min-w-1.5 cursor-pointer"
            style={{ flexGrow: Math.max(share, 0.001), flexBasis: 0 }}
          >
            <span className="absolute inset-x-0 top-1/2 h-(--thread) -translate-y-1/2 rounded-[1px] bg-fg/18 transition-[height] duration-150 ease-out-soft group-hover:h-1.5" />
            <span
              className="absolute start-0 top-1/2 h-(--thread) -translate-y-1/2 rounded-[1px] bg-accent transition-[height,width] duration-150 ease-out-soft group-hover:h-1.5"
              style={{ width: `${filled * 100}%` }}
            />
          </button>
        );
      })}
    </div>
  );
}
