import { describe, expect, it } from "vitest";
import {
  formatCentsBRLCompact,
  maskCurrencyInput,
  parseCurrencyToCents,
} from "./currency";

// O Intl separa o símbolo com espaço não separável em pt-BR.
const normalize = (value: string) => value.replace(/\u00a0/g, " ");

describe("currency", () => {
  it("formata centavos sem decimais no modo compacto", () => {
    expect(normalize(formatCentsBRLCompact(5000))).toBe("R$ 50");
    expect(normalize(formatCentsBRLCompact(123456))).toBe("R$ 1.235");
  });

  it("mascara o input e converte de volta para centavos", () => {
    expect(maskCurrencyInput("123456")).toBe("1.234,56");
    expect(parseCurrencyToCents(maskCurrencyInput("123456"))).toBe(123456);
  });
});
