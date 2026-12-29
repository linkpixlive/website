const TARGET_SAMPLE_RATE = 16000;
const WAV_HEADER_BYTES = 44;

function writeAscii(view: DataView, offset: number, text: string) {
  for (let i = 0; i < text.length; i++) {
    view.setUint8(offset + i, text.charCodeAt(i));
  }
}

export function resampleToMono16k(
  channels: readonly Float32Array[],
  inputSampleRate: number,
  maxDurationSeconds: number,
): Float32Array {
  if (!Number.isFinite(inputSampleRate) || inputSampleRate <= 0) {
    throw new Error("Taxa de amostragem inválida.");
  }
  if (
    channels.length === 0 ||
    !Number.isFinite(maxDurationSeconds) ||
    maxDurationSeconds <= 0
  ) {
    return new Float32Array(0);
  }

  let inputFrames = Infinity;
  for (const channel of channels) {
    inputFrames = Math.min(inputFrames, channel.length);
  }
  if (!Number.isFinite(inputFrames) || inputFrames <= 0) {
    return new Float32Array(0);
  }

  const sourceFrames = Math.min(
    inputFrames,
    Math.ceil(maxDurationSeconds * inputSampleRate),
  );
  const outputLength = Math.min(
    Math.floor(maxDurationSeconds * TARGET_SAMPLE_RATE),
    Math.floor((sourceFrames * TARGET_SAMPLE_RATE) / inputSampleRate),
  );
  if (outputLength <= 0) {
    return new Float32Array(0);
  }

  const output = new Float32Array(outputLength);
  const channelCount = channels.length;
  const readFrame = (frame: number) => {
    let sum = 0;
    for (let channel = 0; channel < channelCount; channel++) {
      sum += channels[channel][frame];
    }
    return sum / channelCount;
  };

  for (let i = 0; i < outputLength; i++) {
    const position = (i * inputSampleRate) / TARGET_SAMPLE_RATE;
    const index = Math.floor(position);
    const next = Math.min(index + 1, sourceFrames - 1);
    const fraction = position - index;
    output[i] =
      readFrame(index) * (1 - fraction) + readFrame(next) * fraction;
  }

  return output;
}

export function encodeWavMono16(
  samples: Float32Array,
  sampleRate = TARGET_SAMPLE_RATE,
): Blob {
  const dataBytes = samples.length * 2;
  const buffer = new ArrayBuffer(WAV_HEADER_BYTES + dataBytes);
  const view = new DataView(buffer);

  writeAscii(view, 0, "RIFF");
  view.setUint32(4, 36 + dataBytes, true);
  writeAscii(view, 8, "WAVE");
  writeAscii(view, 12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeAscii(view, 36, "data");
  view.setUint32(40, dataBytes, true);

  for (let i = 0; i < samples.length; i++) {
    const clamped = Math.max(-1, Math.min(1, samples[i]));
    const value =
      clamped < 0
        ? Math.round(clamped * 0x8000)
        : Math.round(clamped * 0x7fff);
    view.setInt16(
      WAV_HEADER_BYTES + i * 2,
      Math.max(-0x8000, Math.min(0x7fff, value)),
      true,
    );
  }

  return new Blob([buffer], { type: "audio/wav" });
}

export function audioBufferToVoiceWav(
  buffer: AudioBuffer,
  maxDurationSeconds: number,
): Blob {
  const channels: Float32Array[] = [];
  for (let channel = 0; channel < buffer.numberOfChannels; channel++) {
    channels.push(buffer.getChannelData(channel));
  }
  return encodeWavMono16(
    resampleToMono16k(channels, buffer.sampleRate, maxDurationSeconds),
  );
}
