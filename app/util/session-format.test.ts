import { describe, expect, it } from "vitest";
import { formatSessionDateTime, getRevokeLockMessage } from "./session-format";

describe("session-format", () => {
  it("formata a data em America/Sao_Paulo", () => {
    expect(formatSessionDateTime("2026-12-28T17:32:00.000Z")).toBe(
      "28/12/2026 às 14:32",
    );
    expect(formatSessionDateTime("2026-01-01T02:05:00.000Z")).toBe(
      "31/12/2025 às 23:05",
    );
  });

  it("retorna fallback para data inválida", () => {
    expect(formatSessionDateTime("não-é-data")).toBe("Data indisponível");
  });

  it("retorna null quando já pode encerrar outras sessões", () => {
    expect(getRevokeLockMessage(true, null)).toBeNull();
    expect(
      getRevokeLockMessage(true, "2026-12-29T17:32:00.000Z"),
    ).toBeNull();
  });

  it("monta o aviso de bloqueio com e sem horário de liberação", () => {
    expect(getRevokeLockMessage(false, "2026-12-29T17:32:00.000Z")).toBe(
      "Por segurança, encerrar outras sessões fica disponível 24 horas após o login. Disponível em 29/12/2026 às 14:32.",
    );
    expect(getRevokeLockMessage(false, null)).toBe(
      "Por segurança, encerrar outras sessões fica disponível 24 horas após o login.",
    );
  });
});
