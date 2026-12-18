interface ConfirmButtonsProps {
  confirmLabel: string;
  cancelLabel: string;
  onCancel: () => void;
  onConfirm?: () => void;
  loading?: boolean;
  loadingLabel?: string;
}

export function ConfirmButtons({
  confirmLabel,
  cancelLabel,
  onCancel,
  onConfirm,
  loading = false,
  loadingLabel,
}: ConfirmButtonsProps) {
  return (
    <div className="flex flex-col gap-2">
      <button
        type={onConfirm ? "button" : "submit"}
        onClick={onConfirm}
        disabled={loading}
        className="w-full px-3 py-2.5 rounded-full bg-error-fill text-white text-[11px] font-bold hover:bg-error-fill-hover active:scale-[0.98] transition-all duration-150 cursor-pointer outline-none disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading && loadingLabel ? loadingLabel : confirmLabel}
      </button>
      <button
        type="button"
        onClick={onCancel}
        disabled={loading}
        className="w-full px-3 py-2.5 rounded-full bg-ink/5 text-[11px] font-bold text-ink/60 hover:bg-ink/10 active:scale-[0.98] transition-all duration-150 cursor-pointer outline-none disabled:opacity-60"
      >
        {cancelLabel}
      </button>
    </div>
  );
}
