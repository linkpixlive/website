import type { ReactNode } from "react";
import { Link } from "react-router";
import { LogoTile } from "~/components/ui/LogoTile";

interface AuthShellProps {
  eyebrow: string;
  title: string;
  lede?: ReactNode;
  aside?: { to: string; label: string };
  children: ReactNode;
}

export function AuthShell({ eyebrow, title, lede, aside, children }: AuthShellProps) {
  return (
    <div className="flex min-h-dvh flex-col bg-canvas text-ink">
      <header className="flex h-header shrink-0 items-center justify-between px-6 md:px-12 lg:px-[120px]">
        <LogoTile href="/" variant="auto" />
        {aside && (
          <Link
            to={aside.to}
            className="shrink-0 rounded-full px-4 py-2 text-[13.3px] font-medium text-ink transition-colors hover:bg-ink/5"
          >
            {aside.label}
          </Link>
        )}
      </header>

      <main className="mx-auto flex w-full max-w-[440px] flex-1 flex-col justify-center px-6 pb-16 pt-10">
        <p className="text-[13px] font-medium uppercase tracking-[0.08em] text-muted">
          {eyebrow}
        </p>
        <h1 className="mt-3 text-[38px] font-medium leading-[1.1] tracking-[-1.9px]">
          {title}
        </h1>
        {lede && (
          <p className="mt-3 text-[16px] font-medium leading-[23px] tracking-[-0.8px] text-ink/40">
            {lede}
          </p>
        )}
        <div className="mt-8">{children}</div>
      </main>
    </div>
  );
}
