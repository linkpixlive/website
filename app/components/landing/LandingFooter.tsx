import { LogoTile } from "~/components/ui/LogoTile";
import { getContactEmail } from "~/util/page-base";
import { NAV_LINKS } from "./nav-links";

const FOOTER_COLUMNS = [
  {
    title: "Produto",
    links: NAV_LINKS,
  },
  {
    title: "Conta",
    links: [
      ["/auth/login", "Entrar"],
      ["/auth/register", "Criar conta"],
    ],
  },
  {
    title: "Legal",
    links: [
      ["/termos", "Termos de uso"],
      ["/privacidade", "Privacidade"],
    ],
  },
] as const;

interface LandingFooterProps {
  emailDomain: string;
}

export function LandingFooter({ emailDomain }: LandingFooterProps) {
  const contactEmail = getContactEmail(emailDomain);
  return (
    <footer className="landing-footer fixed inset-x-0 bottom-0 z-0 h-[var(--landing-footer-height)] overflow-hidden bg-inverse text-on-inverse">
      <div className="mx-auto flex h-full w-full max-w-page flex-col px-6 pb-8 pt-8 md:pb-10 md:pt-10">
        <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto md:flex-row md:justify-between md:gap-10">
          <div className="max-w-[280px]">
            <LogoTile href="/" variant="light" />
            <p className="mt-4 text-[15.3px] font-medium leading-[22px] tracking-[-0.7px] text-white/40">
              A plataforma de doações via Pix para creators: receba o apoio do seu público, com
              alertas em tempo real e widgets integrados à sua live.
            </p>
            <a
              href="https://stats.uptimerobot.com/nvnb3RjIXm"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1 text-[13px] font-medium tracking-[-0.6px] text-white/60 transition-colors hover:border-white/25 hover:text-white/80"
            >
              <span aria-hidden="true" className="size-1.5 rounded-full bg-white/40" />
              Status dos sistemas
            </a>
          </div>

          <div className="flex flex-col gap-8 text-[16px] font-medium tracking-[-0.7px] md:flex-row md:flex-wrap md:gap-x-20 md:gap-y-6">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title} className="flex min-w-[110px] flex-col gap-3">
                <p className="text-white">{column.title}</p>
                {column.links.map(([href, label]) => (
                  <a key={href} href={href} className="text-white/40 hover:text-white/70">
                    {label}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 flex shrink-0 flex-col gap-2 text-[14px] tracking-[-0.6px] text-white/40 md:mt-auto md:flex-row md:items-center md:justify-between">
          <p>© 2026 LinkPix. Todos os direitos reservados.</p>
          <a href={`mailto:${contactEmail}`} className="hover:text-white/70">
            {contactEmail}
          </a>
        </div>
      </div>
    </footer>
  );
}
