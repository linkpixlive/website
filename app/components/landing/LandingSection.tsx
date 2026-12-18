import type { ReactNode } from "react";

interface LandingSectionProps {
  id?: string;
  className?: string;
  children: ReactNode;
}

export function LandingSection({ id, className = "", children }: LandingSectionProps) {
  return (
    <section id={id} className={`mx-auto w-full max-w-page px-6 ${className}`}>
      {children}
    </section>
  );
}
