import { useCallback, useEffect, useRef, useState } from "react";
import { audioBufferToVoiceWav } from "~/util/wav";

export type VoiceRecorderStatus =
  | "idle"
  | "requesting"
  | "recording"
  | "processing"
  | "ready"
  | "error";

export interface VoiceRecorderController {
  status: VoiceRecorderStatus;
  blob: Blob | null;
  previewUrl: string | null;
  error: string | null;
  elapsedSeconds: number;
  start: () => Promise<void>;
  stop: () => void;
  reset: () => void;
}

const PROCESSING_ERROR =
  "Não foi possível processar o áudio. Tente gravar novamente.";

function microphoneErrorMessage(error: unknown): string {
  const name =
    typeof error === "object" && error !== null && "name" in error
      ? String((error as { name?: unknown }).name)
      : "";

  if (
    name === "NotAllowedError" ||
    name === "PermissionDeniedError" ||
    name === "SecurityError"
  ) {
    return "Permissão para usar o microfone foi negada. Libere o acesso nas configurações do navegador e tente novamente.";
  }
  if (name === "NotFoundError" || name === "DevicesNotFoundError") {
    return "Nenhum microfone foi encontrado neste dispositivo.";
  }
  if (name === "NotReadableError" || name === "TrackStartError") {
    return "Não foi possível acessar o microfone. Ele pode estar em uso por outro aplicativo.";
  }
  return "Não foi possível iniciar a gravação. Tente novamente.";
}

export function useVoiceRecorder(
  maxDurationSeconds: number,
): VoiceRecorderController {
  const [status, setStatus] = useState<VoiceRecorderStatus>("idle");
  const [blob, setBlob] = useState<Blob | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const statusRef = useRef<VoiceRecorderStatus>("idle");
  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const previewUrlRef = useRef<string | null>(null);
  const runIdRef = useRef(0);
  const startedAtRef = useRef(0);
  const tickTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const autoStopTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const updateStatus = useCallback((next: VoiceRecorderStatus) => {
    statusRef.current = next;
    setStatus(next);
  }, []);

  const clearTimers = useCallback(() => {
    if (tickTimerRef.current !== null) {
      clearInterval(tickTimerRef.current);
      tickTimerRef.current = null;
    }
    if (autoStopTimerRef.current !== null) {
      clearTimeout(autoStopTimerRef.current);
      autoStopTimerRef.current = null;
    }
  }, []);

  const stopStream = useCallback(() => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
  }, []);

  const revokePreviewUrl = useCallback(() => {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = null;
    }
  }, []);

  const detachRecorder = useCallback((recorder: MediaRecorder | null) => {
    if (!recorder) return;
    recorder.ondataavailable = null;
    recorder.onstop = null;
    recorder.onerror = null;
    if (recorder.state !== "inactive") {
      try {
        recorder.stop();
      } catch {
        // O gravador já pode ter sido encerrado pelo navegador.
      }
    }
  }, []);

  const stop = useCallback(() => {
    clearTimers();
    const recorder = recorderRef.current;
    if (!recorder) return;
    if (recorder.state === "inactive") {
      stopStream();
      return;
    }

    updateStatus("processing");
    try {
      recorder.stop();
    } catch {
      runIdRef.current += 1;
      recorderRef.current = null;
      stopStream();
      setError("Não foi possível finalizar a gravação. Tente novamente.");
      updateStatus("error");
      return;
    }
    stopStream();
  }, [clearTimers, stopStream, updateStatus]);

  const reset = useCallback(() => {
    runIdRef.current += 1;
    clearTimers();
    detachRecorder(recorderRef.current);
    recorderRef.current = null;
    stopStream();
    chunksRef.current = [];
    revokePreviewUrl();

    setPreviewUrl(null);
    setBlob(null);
    setError(null);
    setElapsedSeconds(0);
    updateStatus("idle");
  }, [
    clearTimers,
    detachRecorder,
    revokePreviewUrl,
    stopStream,
    updateStatus,
  ]);

  const start = useCallback(async () => {
    const currentStatus = statusRef.current;
    if (
      currentStatus === "requesting" ||
      currentStatus === "recording" ||
      currentStatus === "processing"
    ) {
      return;
    }

    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices?.getUserMedia ||
      typeof MediaRecorder === "undefined"
    ) {
      setError(
        "Seu navegador não suporta gravação de voz. Use a mensagem com TTS.",
      );
      updateStatus("error");
      return;
    }

    const runId = ++runIdRef.current;
    clearTimers();
    detachRecorder(recorderRef.current);
    recorderRef.current = null;
    stopStream();
    chunksRef.current = [];
    revokePreviewUrl();
    setPreviewUrl(null);
    setBlob(null);
    setError(null);
    setElapsedSeconds(0);
    updateStatus("requesting");

    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (err) {
      if (runIdRef.current !== runId) return;
      setError(microphoneErrorMessage(err));
      updateStatus("error");
      return;
    }

    if (runIdRef.current !== runId) {
      stream.getTracks().forEach((track) => track.stop());
      return;
    }
    streamRef.current = stream;

    let recorder: MediaRecorder;
    try {
      recorder = new MediaRecorder(stream);
    } catch {
      stopStream();
      setError("Não foi possível iniciar a gravação. Tente novamente.");
      updateStatus("error");
      return;
    }
    recorderRef.current = recorder;
    chunksRef.current = [];

    recorder.ondataavailable = (event) => {
      if (runIdRef.current !== runId) return;
      if (event.data && event.data.size > 0) {
        chunksRef.current.push(event.data);
      }
    };
    recorder.onerror = () => {
      if (runIdRef.current !== runId) return;
      runIdRef.current += 1;
      clearTimers();
      recorderRef.current = null;
      stopStream();
      setError("Ocorreu um erro durante a gravação. Tente novamente.");
      updateStatus("error");
    };
    recorder.onstop = () => {
      if (runIdRef.current !== runId) return;
      void (async () => {
        clearTimers();
        stopStream();
        recorderRef.current = null;
        updateStatus("processing");

        try {
          const recorded = new Blob(chunksRef.current, {
            type: recorder.mimeType || "audio/webm",
          });
          chunksRef.current = [];
          if (recorded.size === 0) throw new Error("empty recording");

          const AudioContextCtor: typeof AudioContext | undefined =
            window.AudioContext ??
            (
              window as typeof window & {
                webkitAudioContext?: typeof AudioContext;
              }
            ).webkitAudioContext;
          if (!AudioContextCtor) throw new Error("audio context unavailable");

          const arrayBuffer = await recorded.arrayBuffer();
          const context = new AudioContextCtor();
          let audioBuffer: AudioBuffer;
          try {
            audioBuffer = await context.decodeAudioData(arrayBuffer);
          } finally {
            void context.close().catch(() => {});
          }
          if (runIdRef.current !== runId) return;

          const wav = audioBufferToVoiceWav(audioBuffer, maxDurationSeconds);
          if (!wav.size) throw new Error("empty wav");

          const url = URL.createObjectURL(wav);
          previewUrlRef.current = url;
          setBlob(wav);
          setPreviewUrl(url);
          updateStatus("ready");
        } catch {
          if (runIdRef.current !== runId) return;
          setError(PROCESSING_ERROR);
          updateStatus("error");
        }
      })();
    };

    startedAtRef.current = Date.now();
    try {
      recorder.start();
    } catch {
      stopStream();
      recorderRef.current = null;
      setError("Não foi possível iniciar a gravação. Tente novamente.");
      updateStatus("error");
      return;
    }
    updateStatus("recording");

    tickTimerRef.current = setInterval(() => {
      if (runIdRef.current !== runId) return;
      const elapsed = Math.min(
        maxDurationSeconds,
        Math.floor((Date.now() - startedAtRef.current) / 1000),
      );
      setElapsedSeconds(elapsed);
    }, 250);
    autoStopTimerRef.current = setTimeout(() => {
      if (runIdRef.current !== runId) return;
      setElapsedSeconds(maxDurationSeconds);
      stop();
    }, maxDurationSeconds * 1000);
  }, [
    clearTimers,
    detachRecorder,
    maxDurationSeconds,
    revokePreviewUrl,
    stop,
    stopStream,
    updateStatus,
  ]);

  useEffect(() => {
    return () => {
      runIdRef.current += 1;
      clearTimers();
      detachRecorder(recorderRef.current);
      recorderRef.current = null;
      stopStream();
      chunksRef.current = [];
      revokePreviewUrl();
    };
  }, [clearTimers, detachRecorder, revokePreviewUrl, stopStream]);

  return {
    status,
    blob,
    previewUrl,
    error,
    elapsedSeconds,
    start,
    stop,
    reset,
  };
}
