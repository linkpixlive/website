import { z } from "zod";

export const donationSettingsSchema = z.object({
  minTextAmount: z.coerce
    .number({
      error:
        "Informe um valor mínimo válido para mensagem de texto (R$ 1,00 ou mais).",
    })
    .min(
      1,
      "Informe um valor mínimo válido para mensagem de texto (R$ 1,00 ou mais).",
    ),
  minAudioAmount: z.coerce
    .number({
      error: "Informe um valor mínimo válido para áudio (R$ 1,00 ou mais).",
    })
    .min(1, "Informe um valor mínimo válido para áudio (R$ 1,00 ou mais)."),
  maxLength: z.coerce
    .number({
      error: "Informe um tamanho máximo de mensagem válido (entre 0 e 250).",
    })
    .int("Informe um tamanho máximo de mensagem válido (entre 0 e 250).")
    .min(0, "Informe um tamanho máximo de mensagem válido (entre 0 e 250).")
    .max(250, "Informe um tamanho máximo de mensagem válido (entre 0 e 250)."),
  voiceRecordingEnabled: z.boolean(),
  maxVoiceDuration: z.coerce
    .number({
      error: "Informe uma duração máxima válida (entre 5 e 60 segundos).",
    })
    .int("Informe uma duração máxima válida (entre 5 e 60 segundos).")
    .min(5, "A duração máxima deve ser de pelo menos 5 segundos.")
    .max(60, "A duração máxima deve ser de no máximo 60 segundos."),
  aiModeration: z.boolean(),
  filterProfanity: z.boolean(),
  filterSpam: z.boolean(),
  filterHateSpeech: z.boolean(),
  customRules: z
    .string()
    .max(1000, "As regras customizadas devem ter no máximo 1000 caracteres."),
});

export type DonationSettingsFormValues = z.infer<typeof donationSettingsSchema>;
