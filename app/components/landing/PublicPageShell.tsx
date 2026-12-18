import type { ReactNode } from "react";
import { LandingFooter } from "./LandingFooter";
import { LandingHeader } from "./LandingHeader";

interface PublicPageShellProps {
  emailDomain: string;
  children: ReactNode;
}

export function PublicPageShell({ emailDomain, children }: PublicPageShellProps) {
  return (
    <>
      <main className="landing-root relative z-10 mb-[var(--landing-footer-height)] min-h-dvh rounded-b-[28px] bg-canvas text-ink antialiased md:rounded-b-[48px]">
        <LandingHeader />
        {children}
      </main>
      <LandingFooter emailDomain={emailDomain} />
    </>
  );
}
