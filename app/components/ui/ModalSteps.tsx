import { Icon } from "./Icon";
import { SECTION_HEADING_CLASS } from "./classes";

interface ModalStepsProps {
  step: number;
  total: number;
  label: string;
  onBack?: () => void;
  backDisabled?: boolean;
}

export function ModalSteps({
  step,
  total,
  label,
  onBack,
  backDisabled,
}: ModalStepsProps) {
  return (
    <div className="flex items-start gap-2">
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          disabled={backDisabled}
          aria-label="Voltar para a etapa anterior"
          className="-mt-1 rounded-full p-1 text-muted transition-colors outline-none hover:bg-ink/5 hover:text-ink focus-visible:ring-2 focus-visible:ring-ink/20 disabled:pointer-events-none disabled:opacity-40"
        >
          <Icon name="alt-arrow-left" size={16} strokeWidth={2} />
        </button>
      )}
      <div className="min-w-0 flex-1">
        <p className={SECTION_HEADING_CLASS}>
          Etapa {step} de {total} · {label}
        </p>
        <div className="mt-1.5 flex gap-1" aria-hidden="true">
          {Array.from({ length: total }, (_, index) => (
            <span
              key={index}
              className={`h-1 flex-1 rounded-full transition-colors ${
                index < step ? "bg-ink" : "bg-ink/10"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
