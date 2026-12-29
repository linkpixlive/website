import { describe, expect, it } from "vitest";
import type { components } from "../generated/api-schema";
import {
  buildVoiceDonationFormData,
  DonationRequestError,
  mapStreamerProfile,
} from "./public-donations";

type PublicUser = components["schemas"]["PublicUserEntity"];

const baseProfile: PublicUser = {
  name: "Streamer",
  username: "streamer",
  verified: true,
  profileImageUrl: null,
  overlayActive: true,
  minAudioAmount: 5,
  minTextAmount: 2,
  maxDonationAmount: 999999.99,
  maxLength: 250,
  voiceRecordingEnabled: true,
  maxVoiceDuration: 45,
};

describe("mapStreamerProfile", () => {
  it("mapeia configurações de voz e limita a duração a 60s", () => {
    const mapped = mapStreamerProfile(baseProfile);
    expect(mapped.voiceRecordingEnabled).toBe(true);
    expect(mapped.maxVoiceDuration).toBe(45);

    const clamped = mapStreamerProfile({
      ...baseProfile,
      maxVoiceDuration: 90,
    });
    expect(clamped.maxVoiceDuration).toBe(60);
  });

  it("usa fallback seguro quando o backend ainda não envia os campos", () => {
    const legacy = { ...baseProfile } as Partial<PublicUser>;
    delete legacy.voiceRecordingEnabled;
    delete legacy.maxVoiceDuration;

    const mapped = mapStreamerProfile(legacy as PublicUser);
    expect(mapped.voiceRecordingEnabled).toBe(false);
    expect(mapped.maxVoiceDuration).toBe(60);
  });
});

describe("buildVoiceDonationFormData", () => {
  const audio = new Blob(["wav"], { type: "audio/wav" });

  it("monta o multipart com nome opcional, valor em reais e áudio WAV", () => {
    const form = buildVoiceDonationFormData(
      { name: "  Ana  ", amount: 1234, audio },
      "streamer",
    );

    expect(form.get("name")).toBe("Ana");
    expect(form.get("amount")).toBe("12.34");
    expect(form.get("username")).toBe("streamer");
    const file = form.get("audio");
    expect(file).toBeInstanceOf(Blob);
    expect((file as File).name).toBe("voice.wav");
    expect((file as File).size).toBe(3);
  });

  it("omite nome vazio e formata centavos inteiros com duas casas", () => {
    const form = buildVoiceDonationFormData(
      { name: "   ", amount: 1000, audio },
      "streamer",
    );

    expect(form.has("name")).toBe(false);
    expect(form.get("amount")).toBe("10.00");
  });

  it("rejeita valor inválido e nome longo demais", () => {
    expect(() =>
      buildVoiceDonationFormData({ amount: 0, audio }, "streamer"),
    ).toThrow(DonationRequestError);
    expect(() =>
      buildVoiceDonationFormData({ amount: 10.5, audio }, "streamer"),
    ).toThrow(DonationRequestError);
    expect(() =>
      buildVoiceDonationFormData(
        { name: "a".repeat(101), amount: 1000, audio },
        "streamer",
      ),
    ).toThrow(DonationRequestError);
  });
});
