import type { ReactNode } from "react";
import { Link } from "react-router";

interface LegalPageProps {
  title: string;
  updatedAt: string;
  children: ReactNode;
}

export function LegalPage({ title, updatedAt, children }: LegalPageProps) {
  return (
    <article className="mx-auto w-full max-w-[760px] px-6 pb-24 pt-[55px]">
      <h1 className="text-[56px] font-medium leading-[1.05] tracking-[-2.8px]">{title}</h1>
      <p className="mt-4 text-[16px] font-medium tracking-[-0.8px] text-ink/40">
        Última atualização: {updatedAt}
      </p>
      <div className="mt-12 flex flex-col gap-10 text-[16px] font-medium leading-[26px] tracking-[-0.8px] text-ink/60">
        {children}
      </div>
    </article>
  );
}

interface LegalSectionProps {
  title: string;
  children: ReactNode;
}

export function LegalSection({ title, children }: LegalSectionProps) {
  return (
    <section>
      <h2 className="text-[24px] font-semibold leading-[1.2] tracking-[-1.2px] text-ink">
        {title}
      </h2>
      <div className="mt-3 flex flex-col gap-4">{children}</div>
    </section>
  );
}

export function LegalLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link
      to={to}
      className="font-semibold text-ink underline underline-offset-4 hover:text-ink/60"
    >
      {children}
    </Link>
  );
}

export const LEGAL_CODE_CLASS =
  "rounded-[6px] bg-surface px-1.5 py-0.5 font-mono text-[14px] text-ink";
