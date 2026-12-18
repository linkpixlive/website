import { Select } from "@base-ui/react/select";
import { Icon } from "./Icon";
import { FieldError } from "./FieldError";
import { MENU_ITEM_CLASS } from "./classes";
import { popupClasses } from "./header-styles";

interface Option {
  value: string;
  label: string;
}

interface SelectFieldProps {
  label: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  error?: string | null;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

export function SelectField({
  label,
  options,
  value,
  onChange,
  error,
  placeholder = "Selecione uma opção",
  disabled = false,
  className = "",
}: SelectFieldProps) {
  const selectedOption = options.find((opt) => opt.value === value);

  return (
    <div className={`flex flex-col gap-1.5 w-full ${className}`}>
      <Select.Root
        items={options}
        value={selectedOption ? value : null}
        onValueChange={(newValue) => onChange(newValue as string)}
        disabled={disabled}
        modal={false}
      >
        <Select.Label className="text-[13px] font-medium text-ink/50">
          {label}
        </Select.Label>
        <Select.Trigger
          className={`
              w-full bg-field rounded-full py-2.5 px-4 text-left text-sm font-medium text-ink
              transition-shadow duration-150 outline-none cursor-pointer flex items-center justify-between
              ${
                error
                  ? "ring-2 ring-error-solid/30"
                  : "focus:ring-2 focus:ring-ink/15"
              }
              ${disabled ? "opacity-50 cursor-not-allowed" : ""}
            `}
        >
          <Select.Value
            placeholder={placeholder}
            className={!selectedOption ? "text-muted" : "block truncate"}
          />
          <Select.Icon className="text-muted pointer-events-none shrink-0 ml-2">
            <Icon name="alt-arrow-down" size={16} strokeWidth={1.9} />
          </Select.Icon>
        </Select.Trigger>

        <Select.Portal>
          <Select.Positioner
            alignItemWithTrigger={false}
            sideOffset={8}
            align="start"
            className="z-50 outline-hidden select-none"
          >
            <Select.Popup
              className={`max-h-60 min-w-[var(--anchor-width)] overflow-y-auto p-2 ${popupClasses}`}
            >
              {options.length === 0 ? (
                <div className="py-2 px-3.5 text-[13px] font-medium text-muted">
                  Nenhuma opção disponível
                </div>
              ) : (
                options.map((option) => (
                  <Select.Item
                    key={option.value}
                    value={option.value}
                    className={`
                      ${MENU_ITEM_CLASS} px-3.5
                      data-selected:font-bold data-selected:text-ink
                    `}
                  >
                    <Select.ItemText className="block truncate">{option.label}</Select.ItemText>
                    <Select.ItemIndicator className="absolute inset-y-0 right-3 h-4 w-4 my-auto text-ink">
                      <Icon name="check-circle" size={16} strokeWidth={2.3} />
                    </Select.ItemIndicator>
                  </Select.Item>
                ))
              )}
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
      <FieldError message={error} />
    </div>
  );
}
