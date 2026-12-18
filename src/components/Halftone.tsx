import { useEffect, useRef } from "react";
import { cn } from "../cn.ts";

export interface HalftoneProps {
  src?: string;
  cell?: number;
  className?: string;
}

function isDark(element: Element) {
  return getComputedStyle(element).colorScheme.split(" ")[0] === "dark";
}

function draw(canvas: HTMLCanvasElement, image: HTMLImageElement, cell: number) {
  const width = canvas.offsetWidth;
  const height = canvas.offsetHeight;
  if (!width || !height || !image.naturalWidth) return;
  const ratio = Math.min(2, devicePixelRatio || 1);
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  const context = canvas.getContext("2d");
  if (!context) return;
  context.scale(ratio, ratio);

  const size = width < 700 ? cell * 0.8 : cell;
  const columns = Math.ceil(width / size) + 1;
  const rows = Math.ceil(height / size) + 1;
  const probe = new OffscreenCanvas(columns, rows);
  const probeContext = probe.getContext("2d", { willReadFrequently: true });
  if (!probeContext) return;
  const scale = Math.max(columns / image.naturalWidth, rows / image.naturalHeight);
  probeContext.drawImage(
    image,
    (columns - image.naturalWidth * scale) / 2,
    0,
    image.naturalWidth * scale,
    image.naturalHeight * scale,
  );
  const pixels = probeContext.getImageData(0, 0, columns, rows).data;
  const dark = isDark(canvas);

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < columns; x++) {
      const offset = (y * columns + x) * 4;
      const red = pixels[offset] ?? 0;
      const green = pixels[offset + 1] ?? 0;
      const blue = pixels[offset + 2] ?? 0;
      const ink = 1 - (0.2126 * red + 0.7152 * green + 0.0722 * blue) / 255;
      const radius = (dark ? 0.25 + ink * 0.55 : ink) * size * 0.62;
      if (radius < 0.6) continue;
      context.fillStyle = `rgb(${red} ${green} ${blue})`;
      context.beginPath();
      context.arc(x * size + (y % 2 ? size / 2 : 0), y * size, radius, 0, Math.PI * 2);
      context.fill();
    }
  }
}

export function Halftone({ src, cell = 11, className }: HalftoneProps) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = canvas.current;
    if (!element || !src) return;
    const image = new Image();
    const redraw = () => draw(element, image, cell);
    image.addEventListener("load", redraw);
    image.src = src;
    const resize = new ResizeObserver(redraw);
    resize.observe(element);
    const theme = new MutationObserver(redraw);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const scheme = matchMedia("(prefers-color-scheme: dark)");
    scheme.addEventListener("change", redraw);
    return () => {
      image.removeEventListener("load", redraw);
      resize.disconnect();
      theme.disconnect();
      scheme.removeEventListener("change", redraw);
    };
  }, [src, cell]);

  return (
    <canvas
      ref={canvas}
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 size-full opacity-35 transition-opacity duration-700 dark:opacity-45",
        className,
      )}
    />
  );
}
