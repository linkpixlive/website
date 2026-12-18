import type { ReactNode } from "react";

interface BadgeProps {
  status: "pending" | "success" | "failed" | string;
  children?: ReactNode;
}

const statusMap: Record<string, { label: string; className: string }> = {
  pending: {
    label: "Pendente",
    className: "text-ink bg-highlight/15",
  },
  processing: {
    label: "Processando",
    className: "text-info bg-info/10",
  },
  success: {
    label: "Concluído",
    className: "text-success-solid bg-success-solid/10",
  },
  approved: {
    label: "Aprovado",
    className: "text-success-solid bg-success-solid/10",
  },
  failed: {
    label: "Falhou",
    className: "text-error-solid bg-error-solid/10",
  },
  rejected: {
    label: "Rejeitado",
    className: "text-error-solid bg-error-solid/10",
  },
};

export function Badge({ status, children }: BadgeProps) {
  const normalizedStatus = status.toLowerCase();
  const config = statusMap[normalizedStatus] || {
    label: status,
    className: "text-ink/50 bg-ink/5",
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${config.className}`}
    >
      {children || config.label}
    </span>
  );
}
