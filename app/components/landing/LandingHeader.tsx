import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { Icon } from "~/components/ui/Icon";
import { LogoTile } from "~/components/ui/LogoTile";
import { NAV_LINKS } from "./nav-links";

export function LandingHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      triggerRef.current?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (menuRef.current?.contains(target)) return;
      if (triggerRef.current?.contains(target)) return;
      setMenuOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 flex h-header items-center justify-between bg-canvas px-6 md:px-12 lg:px-[120px]">
        <LogoTile href="/" variant="dark" className="landing-enter" />
        <nav className="hidden items-center gap-5 md:flex md:gap-7">
          <div className="hidden items-center gap-6 lg:flex">
            {NAV_LINKS.map(([href, label], index) => (
              <a
                key={href}
                href={href}
                style={{ animationDelay: `${80 + index * 50}ms` }}
                className="landing-enter text-[15.3px] font-medium transition-colors hover:text-ink/60"
              >
                {label}
              </a>
            ))}
          </div>
          <Link
            to="/auth/login"
            prefetch="render"
            style={{ animationDelay: "280ms" }}
            className="landing-enter text-[15.3px] font-medium transition-colors hover:text-ink/60"
          >
            Entrar
          </Link>
          <Link
            to="/auth/register"
            prefetch="render"
            style={{ animationDelay: "330ms" }}
            className="landing-enter flex h-[37px] items-center justify-center rounded-full bg-inverse px-5 text-[13.3px] font-medium text-on-inverse transition-opacity hover:opacity-80"
          >
            Criar conta
          </Link>
        </nav>
        <button
          ref={triggerRef}
          type="button"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
          style={{ animationDelay: "80ms" }}
          className="landing-enter flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-ink/5 md:hidden"
        >
          {menuOpen ? (
            <Icon name="close-circle" size={20} strokeWidth={1.8} />
          ) : (
            <Icon name="hamburger-menu" size={20} strokeWidth={1.8} />
          )}
        </button>
      </header>

      {menuOpen && (
        <div
          ref={menuRef}
          id="mobile-menu"
          className="landing-menu-in fixed right-6 top-header z-40 grid w-[280px] grid-rows-[1fr] drop-shadow-[0_16px_40px_rgba(0,0,0,0.12)] md:hidden"
        >
          <div className="min-h-0 overflow-hidden">
            <nav className="flex flex-col gap-1 rounded-[24px] border border-ink/5 bg-card p-3 text-[16px] font-medium">
              {NAV_LINKS.map(([href, label]) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-[16px] px-4 py-3 transition-colors hover:bg-ink/5"
                >
                  {label}
                </a>
              ))}
              <Link
                to="/auth/login"
                prefetch="render"
                onClick={() => setMenuOpen(false)}
                className="rounded-[16px] px-4 py-3 transition-colors hover:bg-ink/5"
              >
                Entrar
              </Link>
              <Link
                to="/auth/register"
                prefetch="render"
                onClick={() => setMenuOpen(false)}
                className="mt-1 flex h-11 items-center justify-center rounded-full bg-inverse text-[15.3px] text-on-inverse"
              >
                Criar conta
              </Link>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
