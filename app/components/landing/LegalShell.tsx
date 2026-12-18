import type { ReactNode } from "react";
import { Link } from "react-router";
import { LogoTile } from "~/components/ui/LogoTile";
import { getContactEmail } from "~/util/page-base";

const LEGAL_LINKS = [
  ["/termos", "Termos de uso", "termos"],
  ["/privacidade", "Privacidade", "privacidade"],
] as const;

interface LegalShellProps {
  emailDomain: string;
  current: (typeof LEGAL_LINKS)[number][2];
  children: ReactNode;
}

export function LegalShell({ emailDomain, current, children }: LegalShellProps) {
  const contactEmail = getContactEmail(emailDomain);
  return (
    <div className="landing-root flex min-h-dvh flex-col bg-canvas text-ink antialiased">
      <header className="flex h-header items-center justify-between px-6 md:px-12 lg:px-[120px]">
        <LogoTile href="/" variant="dark" />
        <nav className="flex items-center gap-5 text-[14px] font-medium tracking-[-0.5px]">
          {LEGAL_LINKS.map(([href, label, key]) => (
            <Link
              key={href}
              to={href}
              aria-current={key === current ? "page" : undefined}
              className={
                key === current ? "text-ink" : "text-ink/40 transition-colors hover:text-ink"
              }
            >
              {label}
            </Link>
          ))}
        </nav>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="mx-auto w-full max-w-[760px] px-6 pb-10">
        <div className="flex flex-col gap-2 border-t border-ink/10 pt-6 text-[14px] tracking-[-0.6px] text-ink/40 md:flex-row md:items-center md:justify-between">
          <p>© 2026 LinkPix. Todos os direitos reservados.</p>
          <a href={`mailto:${contactEmail}`} className="hover:text-ink">
            {contactEmail}
          </a>
        </div>
      </footer>
    </div>
  );
}
