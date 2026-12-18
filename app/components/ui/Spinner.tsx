import { cn } from "~/util/cn";

const SIZES = {
  sm: "w-4 h-4",
  md: "w-5 h-5",
} as const;

export function Spinner({
  size = "sm",
  className,
}: {
  size?: keyof typeof SIZES;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "rounded-full border-2 animate-spin shrink-0 border-current/30 border-t-current",
        SIZES[size],
        className,
      )}
    />
  );
}
