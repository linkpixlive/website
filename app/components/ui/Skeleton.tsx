interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  tone?: "wash" | "card";
}

export function Skeleton({ className = "", tone = "wash", ...props }: SkeletonProps) {
  return (
    <div
      className={`${tone === "card" ? "bg-card" : "bg-ink/10"} animate-pulse rounded-xl ${className}`}
      {...props}
    />
  );
}
