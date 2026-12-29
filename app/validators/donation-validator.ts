import { z } from "zod";
import { parseCurrencyToCents } from "~/util/currency";

export type DonationMode = "tts" | "voice";

export interface DonationDraft {
  mode: DonationMode;
  name: string;
  message: string;
  amount: number;
  voiceId: string | null;
}

export interface DonationRequest extends DonationDraft {
  audio: Blob | null;
}

export function createDonationSchema(
  mode: DonationMode,
  maxMessageLength: number,
  minAmountCents: number,
) {
  const effectiveMaxMessageLength = Math.min(maxMessageLength, 250);

  return z
    .object({
      name: z.string().trim().max(100, "O nome deve ter no máximo 100 caracteres"),
      message:
        mode === "voice"
          ? z.string()
          : z.string().max(
              effectiveMaxMessageLength,
              `A mensagem deve ter no máximo ${effectiveMaxMessageLength} caracteres`,
            ),
      amountText: z
        .string()
        .min(1, "Informe um valor")
        .transform((value) => parseCurrencyToCents(value))
        .refine(
          (cents) => cents >= minAmountCents,
          `O valor mínimo é ${(minAmountCents / 100).toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL",
          })}`,
        ),
      voiceId: z.string().optional(),
      audioReady: z.boolean().optional(),
    })
    .superRefine((values, ctx) => {
      if (mode === "voice" && !values.audioReady) {
        ctx.addIssue({
          code: "custom",
          message: "Grave uma mensagem de voz antes de enviar.",
          path: ["audioReady"],
        });
      }
    });
}
