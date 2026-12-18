import type { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  subtitle?: ReactNode;
  actions?: ReactNode;
}

export function PageHeader({ title, subtitle, actions }: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-6">
      <div className="min-w-0">
        <h1 className="text-[28px] font-semibold tracking-[-1.1px] leading-tight text-ink">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-1.5 text-[15px] font-medium tracking-[-0.5px] text-ink/40 leading-snug">
            {subtitle}
          </p>
        )}
      </div>
      <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
        {actions}
      </div>
    </div>
  );
}
