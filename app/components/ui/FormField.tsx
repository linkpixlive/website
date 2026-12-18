import { forwardRef, useEffect, useId, useRef, useState } from "react";
import { Icon } from "./Icon";
import { FieldError } from "./FieldError";
import type { IconName } from "./Icon";

export interface FormFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'name'> {
  name: string;
  label: string;
  error?: string | null;
  icon?: IconName;
  prefix?: string;
}

export const FormField = forwardRef<HTMLInputElement, FormFieldProps>(
  ({ id, label, error, icon, prefix, className, disabled, style, ...props }, ref) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const showPrefix = !icon && prefix;
    const prefixRef = useRef<HTMLSpanElement>(null);
    const [prefixWidth, setPrefixWidth] = useState(0);

    useEffect(() => {
      if (showPrefix && prefixRef.current) {
        setPrefixWidth(prefixRef.current.offsetWidth);
      }
    }, [showPrefix, prefix]);

    return (
      <div className="flex flex-col gap-1.5 w-full">
        <label htmlFor={inputId} className="text-[13px] font-medium text-ink/60">
          {label}
        </label>
        <div className="relative flex items-center">
          {icon && (
            <Icon
              name={icon}
              size={16}
              strokeWidth={1.9}
              className="absolute left-4 pointer-events-none text-ink/40"
            />
          )}
          {showPrefix && (
            <span
              ref={prefixRef}
              aria-hidden="true"
              className="pointer-events-none absolute left-4 whitespace-nowrap text-sm font-medium text-muted"
            >
              {prefix}
            </span>
          )}
          <input
            ref={ref}
            {...props}
            id={inputId}
            disabled={disabled}
            aria-invalid={error ? true : undefined}
            style={
              showPrefix
                ? { ...style, paddingLeft: 16 + prefixWidth + 2 }
                : style
            }
            className={`
              w-full rounded-full py-2.5 text-sm font-medium transition-colors duration-150 outline-none
              bg-field text-ink placeholder:text-muted
              ${icon ? "pl-10 pr-4" : ""}
              ${showPrefix ? "pr-4" : ""}
              ${!icon && !showPrefix ? "px-4" : ""}
              ${
                error
                  ? "ring-2 ring-error-solid/30"
                  : "focus:ring-2 focus:ring-ink/15"
              }
              ${disabled ? "opacity-50 cursor-not-allowed" : ""}
              ${className || ""}
            `}
          />
        </div>
        <FieldError message={error} />
      </div>
    );
  }
);
FormField.displayName = "FormField";
