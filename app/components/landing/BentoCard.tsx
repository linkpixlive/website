import type { ReactNode } from "react";
import { EmBrevePill } from "./EmBrevePill";

interface BentoCardProps {
  className?: string;
  soon?: boolean;
  caption?: ReactNode;
  captionClassName?: string;
  children?: ReactNode;
  onPointerEnter?: () => void;
  onPointerLeave?: () => void;
}

export function BentoCard({
  className = "",
  soon = false,
  caption,
  captionClassName = "",
  children,
  onPointerEnter,
  onPointerLeave,
}: BentoCardProps) {
  return (
    <div
      data-reveal
      className={`relative flex flex-col overflow-hidden rounded-[24px] bg-surface ${className}`}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
    >
      {soon && <EmBrevePill />}
      <div className="relative min-h-[120px] flex-1 overflow-hidden">
        {children}
      </div>
      {caption && (
        <div
          className={`relative z-10 text-[20px] font-semibold leading-[23px] tracking-[-1px] ${captionClassName}`}
        >
          {caption}
        </div>
      )}
    </div>
  );
}
