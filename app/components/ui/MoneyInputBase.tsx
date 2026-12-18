import type { ReactNode } from "react";
import { FieldError } from "./FieldError";
import { cn } from "~/util/cn";

interface MoneyInputBaseProps {
  id: string;
  label?: ReactNode;
  hint?: string;
  error?: string | null;
  disabled?: boolean;
  children: (inputClassName: string) => ReactNode;
}

export function MoneyInputBase({
  id,
  label,
  hint,
  error,
  disabled,
  children,
}: MoneyInputBaseProps) {
  const inputClassName = cn(
    "w-full bg-field rounded-full py-2.5 pl-10 pr-4 text-sm font-medium text-ink placeholder:text-muted transition-colors duration-150 outline-none",
    error
      ? "ring-2 ring-error-solid/30"
      : "focus:ring-2 focus:ring-ink/15",
    disabled && "opacity-50 cursor-not-allowed",
  );

  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label
          htmlFor={id}
          className="text-[13px] font-medium text-ink/50"
        >
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-4 text-sm font-medium text-muted"
        >
          R$
        </span>
        {children(inputClassName)}
      </div>
      {hint && (
        <p className="text-xs font-medium text-muted leading-snug">
          {hint}
        </p>
      )}
      <FieldError message={error} />
    </div>
  );
}
