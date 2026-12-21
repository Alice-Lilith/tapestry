import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "../cn.ts";
import { Button } from "./Button.tsx";

export interface CodeBlockProps {
  code: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
}

export function CodeBlock({
  code,
  label = "Copy",
  copiedLabel = "Copied",
  className,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = () =>
    void navigator.clipboard.writeText(code).then(
      () => setCopied(true),
      () => setCopied(false),
    );

  return (
    <div className={cn("relative rounded-md border border-line bg-raised", className)}>
      <pre className="overflow-x-auto p-4 pr-28 font-mono text-sm leading-relaxed">
        <code>{code}</code>
      </pre>
      <Button
        variant="quiet"
        size="sm"
        onClick={copy}
        className="absolute top-2 right-2 bg-raised before:absolute before:-inset-1"
      >
        {copied ? <Check /> : <Copy />}
        {copied ? copiedLabel : label}
      </Button>
      <output className="sr-only">{copied ? copiedLabel : ""}</output>
    </div>
  );
}
