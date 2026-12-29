import { AlertMessage } from "~/components/ui/AlertMessage";
import { AudioPlayer } from "~/components/ui/AudioPlayer";
import { Button } from "~/components/ui/Button";
import { FieldError } from "~/components/ui/FieldError";
import { Icon } from "~/components/ui/Icon";
import type { VoiceRecorderController } from "~/hooks/useVoiceRecorder";

function formatSeconds(totalSeconds: number) {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

interface VoiceRecorderProps {
  recorder: VoiceRecorderController;
  maxDurationSeconds: number;
  disabled?: boolean;
  error?: string | null;
}

export function VoiceRecorder({
  recorder,
  maxDurationSeconds,
  disabled = false,
  error,
}: VoiceRecorderProps) {
  const {
    status,
    previewUrl,
    error: recorderError,
    elapsedSeconds,
    start,
    stop,
  } = recorder;
  const busy = status === "requesting" || status === "processing";

  return (
    <div className="flex flex-col gap-2">
      <span className="text-[13px] font-medium text-ink/60">
        Mensagem de voz
      </span>

      {status === "ready" && previewUrl ? (
        <div className="flex flex-col gap-2">
          <AudioPlayer src={previewUrl} showDownload={false} />
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => void start()}
            disabled={disabled}
            className="self-start"
          >
            <Icon name="refresh" size={16} strokeWidth={2} />
            Regravar
          </Button>
        </div>
      ) : status === "recording" ? (
        <div className="flex flex-col gap-3 rounded-2xl border border-ink/10 bg-field px-4 py-3">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 text-sm font-bold text-ink">
              <span
                className="h-2 w-2 animate-pulse rounded-full bg-error-solid"
                aria-hidden="true"
              />
              Gravando
            </span>
            <span
              aria-live="polite"
              className="text-xs font-semibold text-muted tabular-nums"
            >
              {formatSeconds(elapsedSeconds)} /{" "}
              {formatSeconds(maxDurationSeconds)}
            </span>
          </div>
          <Button
            type="button"
            variant="danger-soft"
            size="sm"
            onClick={stop}
            disabled={disabled}
            className="self-start"
          >
            <Icon name="stop-circle" size={16} strokeWidth={2} />
            Parar gravação
          </Button>
        </div>
      ) : (
        <div className="flex">
          <Button
            type="button"
            variant="secondary"
            onClick={() => void start()}
            loading={busy}
            disabled={disabled || busy}
          >
            {!busy && <Icon name="microphone" size={16} strokeWidth={2} />}
            {status === "requesting"
              ? "Solicitando microfone..."
              : status === "processing"
                ? "Preparando áudio..."
                : status === "error"
                  ? "Tentar novamente"
                  : "Gravar voz"}
          </Button>
        </div>
      )}

      <p className="text-xs font-medium text-muted">
        Grave até {formatSeconds(maxDurationSeconds)}. Você pode ouvir e
        regravar antes de enviar.
      </p>

      {recorderError && (
        <AlertMessage variant="error" message={recorderError} />
      )}
      <FieldError message={error} />
    </div>
  );
}
