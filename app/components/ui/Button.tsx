import { Button as BaseButton } from "@base-ui/react/button";
import type { ReactNode } from "react";
import { Spinner } from "./Spinner";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?:
    | "primary"
    | "secondary"
    | "on-ink"
    | "danger"
    | "danger-soft"
    | "success";
  size?: "sm" | "md";
  loading?: boolean;
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  className = "",
  disabled,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading;

  const baseStyles =
    "inline-flex items-center justify-center font-semibold transition-all duration-150 rounded-full outline-none cursor-pointer focus-visible:ring-2 focus-visible:ring-ink/20";

  const sizeStyles = {
    sm: "px-4 h-10 text-xs gap-1.5",
    md: "px-5 py-2.5 text-sm gap-2",
  };

  const variantStyles = {
    primary: isDisabled
      ? "bg-ink/15 text-ink/40 cursor-not-allowed"
      : "bg-inverse text-on-inverse hover:bg-inverse/90 active:scale-[0.98]",
    secondary: isDisabled
      ? "bg-ink/5 text-muted cursor-not-allowed"
      : "bg-ink/5 text-ink/60 hover:bg-ink/10 active:scale-[0.98]",
    "on-ink": isDisabled
      ? "bg-on-inverse/40 text-inverse/40 cursor-not-allowed"
      : "bg-on-inverse text-inverse hover:bg-on-inverse/90 active:scale-[0.98]",
    danger: isDisabled
      ? "bg-error-fill/40 text-white cursor-not-allowed"
      : "bg-error-fill text-white hover:bg-error-fill-hover active:scale-[0.98]",
    "danger-soft": isDisabled
      ? "bg-ink/5 text-muted cursor-not-allowed"
      : "bg-error-solid/10 text-error-solid border border-error-solid/20 hover:bg-error-solid/15 active:scale-[0.98]",
    success: isDisabled
      ? "bg-success-fill/40 text-white cursor-not-allowed"
      : "bg-success-fill text-white hover:bg-success-fill-hover active:scale-[0.98]",
  };

  return (
    <BaseButton
      disabled={isDisabled}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {loading && <Spinner />}
      {children}
    </BaseButton>
  );
}
