import { Link } from "react-router";
import { LogoTile } from "~/components/ui/LogoTile";

const linkClass =
  "underline underline-offset-2 transition-colors hover:text-ink";

export function DonationFooter() {
  return (
    <div className="flex flex-col items-center gap-2 pb-2">
      <LogoTile href="/" variant="auto" imgClassName="h-6" textClassName="text-lg" />
      <p className="max-w-[280px] text-center text-[11px] font-medium text-muted">
        Ao usar nossos serviços, você concorda com os{" "}
        <Link to="/termos" target="_blank" rel="noopener noreferrer" className={linkClass}>
          termos de uso
        </Link>{" "}
        e{" "}
        <Link to="/privacidade" target="_blank" rel="noopener noreferrer" className={linkClass}>
          privacidade
        </Link>
        .
      </p>
    </div>
  );
}
