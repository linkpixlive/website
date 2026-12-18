import { useState } from "react";
import { RadioGroup } from "@base-ui/react/radio-group";
import { Radio } from "@base-ui/react/radio";
import { Modal } from "~/components/ui/Modal";
import { Icon } from "~/components/ui/Icon";
import { VoiceSampleButton } from "~/components/ui/VoiceSampleButton";
import { isSafeMediaUrl } from "~/util/safe-url";

export interface VoiceOption {
  value: string;
  label: string;
  tag: string;
  sampleUrl: string | null;
  imageUrl: string | null;
}

const AVATAR_SIZES = {
  xs: { box: "size-6 rounded-lg", icon: 13 },
  sm: { box: "size-9 rounded-[12px]", icon: 16 },
  md: { box: "size-11 rounded-[14px]", icon: 18 },
} as const;

export function VoiceOptionAvatar({
  imageUrl,
  size = "md",
}: {
  imageUrl: string | null;
  size?: keyof typeof AVATAR_SIZES;
}) {
  const [failed, setFailed] = useState(false);
  const { box, icon } = AVATAR_SIZES[size];

  if (imageUrl && isSafeMediaUrl(imageUrl) && !failed) {
    return (
      <img
        src={imageUrl}
        alt=""
        aria-hidden="true"
        onError={() => setFailed(true)}
        className={`${box} object-cover border border-ink/10 shrink-0`}
      />
    );
  }

  return (
    <span className={`flex items-center justify-center ${box} bg-ink/5 shrink-0`}>
      <Icon name="tuning" size={icon} strokeWidth={1.9} className="text-ink/50" />
    </span>
  );
}

interface VoicePickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  options: VoiceOption[];
  value: string;
  onSelect: (value: string) => void;
}

export function VoicePickerModal({
  isOpen,
  onClose,
  options,
  value,
  onSelect,
}: VoicePickerModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Escolher voz" size="sm">
      <RadioGroup
        value={value}
        onValueChange={onSelect}
        aria-label="Voz da mensagem"
        className="flex flex-col gap-1"
      >
        {options.map((option) => {
          const selected = option.value === value;
          return (
            <Radio.Root
              key={option.value}
              value={option.value}
              aria-label={option.label}
              className={`
                relative flex items-center gap-3 rounded-2xl px-3.5 py-2.5 outline-none cursor-pointer
                transition-colors duration-150
                hover:bg-ink/5 focus-visible:ring-2 focus-visible:ring-ink/20
                ${selected ? "bg-ink/5" : ""}
              `}
            >
              <VoiceOptionAvatar imageUrl={option.imageUrl} size="md" />
              <span className="flex-1 min-w-0">
                <span
                  className={`block truncate text-[13px] ${
                    selected ? "font-bold text-ink" : "font-semibold text-ink/60"
                  }`}
                >
                  {option.label}
                </span>
                {option.tag && (
                  <span className="block truncate text-xs font-medium text-muted">
                    {option.tag}
                  </span>
                )}
              </span>
              {option.sampleUrl && isSafeMediaUrl(option.sampleUrl) && (
                <VoiceSampleButton src={option.sampleUrl} voiceName={option.label} />
              )}
              {selected && (
                <span className="shrink-0 h-4 w-4 text-ink" aria-hidden="true">
                  <Icon name="check-circle" size={16} strokeWidth={2.3} />
                </span>
              )}
            </Radio.Root>
          );
        })}
      </RadioGroup>
    </Modal>
  );
}
