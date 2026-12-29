import { describe, expect, it } from "vitest";
import { createDonationSchema } from "./donation-validator";

const base = { name: "Ana", message: "", amountText: "20,00", voiceId: "default" };

describe("createDonationSchema", () => {
  it("modo TTS aplica maxLength e minimo de texto", () => {
    const schema = createDonationSchema("tts", 5, 2000);

    const long = schema.safeParse({ ...base, message: "123456" });
    expect(long.success).toBe(false);

    const cheap = schema.safeParse({ ...base, message: "oi", amountText: "19,99" });
    expect(cheap.success).toBe(false);

    const valid = schema.safeParse({ ...base, message: "oi", audioReady: false });
    expect(valid.success).toBe(true);
    if (valid.success) expect(valid.data.amountText).toBe(2000);
  });

  it("modo voz exige audioReady e ignora maxLength/message", () => {
    const schema = createDonationSchema("voice", 5, 5000);
    const longMessage = "x".repeat(500);

    const missingAudio = schema.safeParse({
      ...base,
      message: longMessage,
      amountText: "50,00",
    });
    expect(missingAudio.success).toBe(false);
    if (!missingAudio.success) {
      expect(missingAudio.error.issues[0].path).toEqual(["audioReady"]);
    }

    const cheap = schema.safeParse({
      ...base,
      message: longMessage,
      audioReady: true,
      amountText: "4,99",
    });
    expect(cheap.success).toBe(false);

    const valid = schema.safeParse({
      ...base,
      message: longMessage,
      audioReady: true,
      amountText: "50,00",
    });
    expect(valid.success).toBe(true);
    if (valid.success) expect(valid.data.amountText).toBe(5000);
  });
});
