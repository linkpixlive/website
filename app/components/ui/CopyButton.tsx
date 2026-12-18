import { useEffect } from "react";
import type { ReactNode } from "react";
import { Icon } from "./Icon";
import { useCopyToClipboard } from "~/hooks/useCopyToClipboard";
import { cn } from "~/util/cn";

interface CopyButtonProps {
  variant: "pill" | "icon" | "inline";
  text: string;
  children: ReactNode;
  copiedChildren?: ReactNode;
  label?: string;
  copiedLabel?: string;
  className?: string;
  onStatusChange?: (copied: boolean) => void;
}

export function CopyButton({
  variant,
  text,
  children,
  copiedChildren,
  label,
  copiedLabel,
  className,
  onStatusChange,
}: CopyButtonProps) {
  const { copied, copy } = useCopyToClipboard();
  const content = copied ? (copiedChildren ?? children) : children;
  const title = copied ? (copiedLabel ?? label) : label;

  useEffect(() => {
    onStatusChange?.(copied);
  }, [copied, onStatusChange]);

  if (variant === "pill") {
    return (
      <button
        type="button"
        onClick={() => void copy(text)}
        className={cn(
          "w-full flex items-center justify-center gap-2 h-10 px-4 rounded-full bg-ink/5 hover:bg-ink/10 text-xs font-bold text-ink/60 transition-colors duration-150 cursor-pointer outline-none active:scale-[0.98]",
          className,
        )}
      >
        {content}
      </button>
    );
  }

  if (variant === "icon") {
    return (
      <button
        type="button"
        onClick={() => void copy(text)}
        title={title}
        className={cn(
          "w-11 h-11 rounded-full border shadow-xs transition-colors duration-150 cursor-pointer outline-none shrink-0 active:scale-95",
          copied
            ? "bg-success-solid/10 border-success-solid/20 text-success-solid"
            : "bg-card hover:bg-ink/5 border-ink/10 text-muted",
          className,
        )}
      >
        {content}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => void copy(text)}
      aria-label={title}
      className={cn(
        "shrink-0 p-1 rounded-full text-muted hover:bg-ink/5 transition-colors duration-150 outline-none cursor-pointer active:scale-95",
        className,
      )}
    >
      {content}
    </button>
  );
}
