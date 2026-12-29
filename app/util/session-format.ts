const dateTimeFormatter = new Intl.DateTimeFormat("pt-BR", {
  timeZone: "America/Sao_Paulo",
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

/** Formata em America/Sao_Paulo para o SSR e o cliente exibirem o mesmo horário. */
export function formatSessionDateTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "Data indisponível";

  const parts: Record<string, string> = {};
  for (const part of dateTimeFormatter.formatToParts(date)) {
    parts[part.type] = part.value;
  }
  return `${parts.day}/${parts.month}/${parts.year} às ${parts.hour}:${parts.minute}`;
}

export function getRevokeLockMessage(
  canRevokeOthers: boolean,
  revokeAvailableAt: string | null,
): string | null {
  if (canRevokeOthers) return null;

  const base =
    "Por segurança, encerrar outras sessões fica disponível 24 horas após o login.";
  return revokeAvailableAt
    ? `${base} Disponível em ${formatSessionDateTime(revokeAvailableAt)}.`
    : base;
}
