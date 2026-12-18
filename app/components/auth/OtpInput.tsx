import { useEffect, useRef } from "react";
import { OTPField } from "@base-ui/react/otp-field";

interface OtpInputProps {
  length?: number;
  onComplete: (code: string) => void;
  onChange?: (code: string) => void;
  disabled?: boolean;
  error?: boolean;
  autoFocus?: boolean;
}

export function OtpInput({
  length = 6,
  onComplete,
  onChange,
  disabled,
  error,
  autoFocus = false,
}: OtpInputProps) {
  const firstRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (autoFocus && !disabled) {
      firstRef.current?.focus();
    }
  }, [autoFocus, disabled]);

  return (
    <OTPField.Root
      length={length}
      disabled={disabled}
      onValueChange={onChange}
      onValueComplete={onComplete}
      className={`flex justify-center gap-2 ${error ? "animate-[shake_0.4s_ease-in-out]" : ""}`}
    >
      {Array.from({ length }, (_, index) => (
        <OTPField.Input
          key={index}
          ref={index === 0 ? firstRef : undefined}
          inputMode="numeric"
          className={`
            w-11 h-12 text-center text-lg font-semibold bg-field rounded-full text-ink
            transition-shadow duration-150 outline-none
            ${
              error
                ? "ring-2 ring-error-solid/30"
                : "focus:ring-2 focus:ring-ink/15"
            }
            ${disabled ? "opacity-50 cursor-not-allowed" : ""}
          `}
        />
      ))}
    </OTPField.Root>
  );
}
