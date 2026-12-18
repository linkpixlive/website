import type { ReactNode } from "react";
import { Link } from "react-router";

interface AuthSuccessProps {
  message: ReactNode;
  ctaTo: string;
  ctaLabel: string;
  secondary?: ReactNode;
}

export function AuthSuccess({ message, ctaTo, ctaLabel, secondary }: AuthSuccessProps) {
  return (
    <div className="space-y-6">
      <div className="space-y-2 text-[15px] font-medium leading-[23px] text-ink/60">
        {message}
      </div>
      <div className="space-y-3">
        <Link
          to={ctaTo}
          className="flex h-12 w-full items-center justify-center rounded-full bg-inverse text-sm font-bold text-on-inverse transition-colors hover:bg-inverse/90"
        >
          {ctaLabel}
        </Link>
        {secondary && <div className="text-center">{secondary}</div>}
      </div>
    </div>
  );
}
