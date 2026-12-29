import { describe, expect, it } from "vitest";
import { audioBufferToVoiceWav, encodeWavMono16, resampleToMono16k } from "./wav";

async function parseWav(blob: Blob) {
  const buffer = await blob.arrayBuffer();
  const view = new DataView(buffer);
  const bytes = new Uint8Array(buffer);
  const text = (offset: number, length: number) =>
    String.fromCharCode(...bytes.subarray(offset, offset + length));
  const dataSize = view.getUint32(40, true);
  const samples: number[] = [];
  for (let offset = 44; offset < 44 + dataSize; offset += 2) {
    samples.push(view.getInt16(offset, true));
  }
  return { view, text, dataSize, samples, size: buffer.byteLength };
}

describe("wav", () => {
  it("gera WAV PCM mono 16 kHz 16 bits com header válido", async () => {
    const blob = encodeWavMono16(new Float32Array([0, 0.5, -0.5, 1, -1]));
    expect(blob.type).toBe("audio/wav");

    const wav = await parseWav(blob);
    expect(wav.text(0, 4)).toBe("RIFF");
    expect(wav.text(8, 4)).toBe("WAVE");
    expect(wav.text(12, 4)).toBe("fmt ");
    expect(wav.text(36, 4)).toBe("data");
    expect(wav.view.getUint32(4, true)).toBe(36 + wav.dataSize);
    expect(wav.view.getUint32(16, true)).toBe(16);
    expect(wav.view.getUint16(20, true)).toBe(1);
    expect(wav.view.getUint16(22, true)).toBe(1);
    expect(wav.view.getUint32(24, true)).toBe(16000);
    expect(wav.view.getUint32(28, true)).toBe(32000);
    expect(wav.view.getUint16(32, true)).toBe(2);
    expect(wav.view.getUint16(34, true)).toBe(16);
    expect(wav.dataSize).toBe(10);
    expect(wav.samples).toEqual([0, 16384, -16384, 32767, -32768]);
  });

  it("mistura canais para mono e reamostra com interpolação linear", () => {
    const left = new Float32Array([0, 1, 0, -1, 0, 0]);
    const right = new Float32Array(6);
    const output = resampleToMono16k([left, right], 24000, 10);

    expect(output).toHaveLength(4);
    expect(Array.from(output)).toEqual([0, 0.25, -0.5, 0]);
  });

  it("corta a duração excedente e mantém o WAV dentro de 2 MiB", async () => {
    const cut = resampleToMono16k(
      [new Float32Array(16000).fill(0.5)],
      16000,
      0.5,
    );
    expect(cut).toHaveLength(8000);

    const oneMinute = resampleToMono16k(
      [new Float32Array(16000 * 61).fill(0.25)],
      16000,
      60,
    );
    expect(oneMinute).toHaveLength(960000);

    const wav = await parseWav(encodeWavMono16(oneMinute));
    expect(wav.dataSize).toBe(1920000);
    expect(wav.size).toBeLessThanOrEqual(2 * 1024 * 1024);
  });

  it("converte um AudioBuffer em WAV 16 kHz mono", async () => {
    const left = new Float32Array(48000).fill(0.5);
    const right = new Float32Array(48000).fill(0.25);
    const fakeBuffer = {
      numberOfChannels: 2,
      sampleRate: 48000,
      getChannelData: (channel: number) => (channel === 0 ? left : right),
    } as unknown as AudioBuffer;

    const wav = await parseWav(audioBufferToVoiceWav(fakeBuffer, 60));
    expect(wav.view.getUint16(22, true)).toBe(1);
    expect(wav.view.getUint32(24, true)).toBe(16000);
    expect(wav.view.getUint16(34, true)).toBe(16);
    expect(wav.dataSize).toBe(16000 * 2);
    expect(wav.samples[0]).toBe(12288);
    expect(wav.samples[wav.samples.length - 1]).toBe(12288);
  });
});
