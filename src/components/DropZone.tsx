import { AnimatePresence, motion } from "motion/react";
import { useState, type DragEvent, type ReactNode } from "react";
import { cn } from "../cn.ts";

export interface DropZoneProps {
  label: ReactNode;
  onFiles: (files: File[]) => void;
  children: ReactNode;
  className?: string;
}

export function DropZone({ label, onFiles, children, className }: DropZoneProps) {
  const [dragging, setDragging] = useState(false);

  function onDragOver(event: DragEvent) {
    if (!event.dataTransfer.types.includes("Files")) return;
    event.preventDefault();
    setDragging(true);
  }

  function onDragLeave(event: DragEvent) {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDragging(false);
  }

  function onDrop(event: DragEvent) {
    event.preventDefault();
    setDragging(false);
    onFiles([...event.dataTransfer.files]);
  }

  return (
    <div
      className={cn("relative", className)}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
    >
      {children}
      <AnimatePresence>
        {dragging && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="pointer-events-none fixed inset-3 z-40 grid place-items-center rounded-lg border-2 border-dashed border-accent bg-canvas/75 backdrop-blur-sm"
          >
            <p className="font-display text-display-md">{label}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
