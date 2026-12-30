import { Icon } from "~/components/ui/Icon";

interface QueueControlsProps {
  skipLoading?: boolean;
  clearLoading?: boolean;
  onSkip: () => void;
  onClear: () => void;
}

export function QueueControls({
  skipLoading = false,
  clearLoading = false,
  onSkip,
  onClear,
}: QueueControlsProps) {
  return (
    <div className="flex min-h-[36px] items-center gap-2">
      <button
        type="button"
        onClick={onSkip}
        disabled={skipLoading}
        className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-ink/10 bg-card px-3 text-xs font-bold text-ink/50 transition-colors outline-none hover:bg-ink/5 hover:text-ink focus-visible:ring-2 focus-visible:ring-ink/20 disabled:cursor-wait disabled:opacity-60"
      >
        <Icon name="skip-next" size={16} strokeWidth={2} />
        {skipLoading ? "Pulando…" : "Pular"}
      </button>

      <button
        type="button"
        onClick={onClear}
        disabled={clearLoading}
        className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-ink/10 bg-card px-3 text-xs font-bold text-error-solid/80 transition-colors outline-none hover:bg-error-solid/10 hover:text-error-solid focus-visible:ring-2 focus-visible:ring-ink/20 disabled:cursor-wait disabled:opacity-60"
      >
        <Icon name="trash-bin-minimalistic" size={16} strokeWidth={2} />
        {clearLoading ? "Limpando…" : "Limpar"}
      </button>
    </div>
  );
}
