import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import { Icon } from "./Icon";

interface CheckboxProps {
  id?: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
  invalid?: boolean;
  className?: string;
}

export function Checkbox({
  id,
  checked,
  onCheckedChange,
  disabled,
  invalid,
  className,
}: CheckboxProps) {
  return (
    <BaseCheckbox.Root
      id={id}
      checked={checked}
      onCheckedChange={onCheckedChange}
      disabled={disabled}
      aria-invalid={invalid || undefined}
      className={`
        flex size-5 shrink-0 items-center justify-center rounded-full transition duration-150 outline-none cursor-pointer active:scale-95
        focus-visible:ring-2 focus-visible:ring-ink/15
        disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100
        ${
          checked
            ? ""
            : invalid
              ? "border border-error-solid bg-error-solid/10"
              : "border border-ink/25 bg-field hover:border-ink/45"
        }
        ${className ?? ""}
      `}
    >
      <BaseCheckbox.Indicator className="flex animate-check-pop data-unchecked:hidden">
        <Icon
          name="check-circle"
          size={24}
          strokeWidth={2.3}
          className={invalid ? "text-error-solid" : "text-ink"}
        />
      </BaseCheckbox.Indicator>
    </BaseCheckbox.Root>
  );
}
