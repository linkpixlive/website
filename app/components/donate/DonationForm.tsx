import { FormProvider, type UseFormReturn } from "react-hook-form";
import type { z } from "zod";
import { FormField } from "~/components/ui/FormField";
import { FieldError } from "~/components/ui/FieldError";
import { SubmitButton } from "~/components/ui/SubmitButton";
import { AutoGrowTextarea } from "~/components/ui/AutoGrowTextarea";
import { CurrencyInput } from "~/components/ui/CurrencyInput";
import { SegmentedControl } from "~/components/ui/SegmentedControl";
import { AmountPresetPills } from "./AmountPresetPills";
import { VoiceRecorder } from "./VoiceRecorder";
import { VoiceSelectField } from "./VoiceSelectField";
import {
  createDonationSchema,
  type DonationDraft,
  type DonationMode,
} from "~/validators/donation-validator";
import { DEFAULT_VOICE_VALUE } from "./VoiceSelectField";
import type { VoiceRecorderController } from "~/hooks/useVoiceRecorder";
import type { StreamerProfile, TtsVoice } from "~/types/donation";
import {
  formatCentsBRL,
  formatCentsToInput,
  parseCurrencyToCents,
} from "~/util/currency";
import { SECTION_HEADING_CLASS } from "~/components/ui/classes";

const AMOUNT_PRESET_MULTIPLIERS = [1, 1.2, 1.5, 2];
const LOW_AMOUNT_PRESETS_CENTS = [500, 1000, 2000, 5000, 10000];
const MIN_PRESET_GAP_CENTS = 200;
const DONATION_MODE_OPTIONS = [
  { value: "tts", label: "Mensagem com TTS" },
  { value: "voice", label: "Gravar voz" },
] as const satisfies readonly { value: DonationMode; label: string }[];

export type DonationFormInput = z.input<
  ReturnType<typeof createDonationSchema>
>;
export type DonationFormOutput = z.output<
  ReturnType<typeof createDonationSchema>
>;

export type DonationFormInstance = UseFormReturn<
  DonationFormInput,
  unknown,
  DonationFormOutput
>;

interface DonationFormProps {
  profile: StreamerProfile;
  voices: TtsVoice[];
  loading: boolean;
  form: DonationFormInstance;
  mode: DonationMode;
  onModeChange: (mode: DonationMode) => void;
  recorder: VoiceRecorderController;
  onSubmit: (values: DonationDraft) => void;
}

export function DonationFormInner({
  profile,
  voices,
  loading,
  form,
  mode,
  onModeChange,
  recorder,
  onSubmit,
}: DonationFormProps) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = form;

  const isVoiceMode = mode === "voice";
  const watchedAmount = watch("amountText") ?? "";
  const watchedMessage = watch("message") ?? "";
  const watchedVoiceId = watch("voiceId") ?? null;
  const minCents = Math.round(
    (isVoiceMode ? profile.minAudioAmount : profile.minTextAmount) * 100,
  );
  const amountPresets =
    minCents <= 1000
      ? [
          minCents,
          ...LOW_AMOUNT_PRESETS_CENTS.filter(
            (cents) => cents - minCents >= MIN_PRESET_GAP_CENTS,
          ).slice(0, 3),
        ]
      : AMOUNT_PRESET_MULTIPLIERS.map((multiplier) =>
          Math.round(minCents * multiplier),
        );

  const handleAmountSelect = (cents: number) => {
    setValue("amountText", formatCentsToInput(cents), {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  const submitHandler = handleSubmit((values) => {
    onSubmit({
      mode,
      name: values.name,
      message: isVoiceMode ? "" : values.message,
      amount: values.amountText,
      voiceId: isVoiceMode
        ? null
        : values.voiceId && values.voiceId !== DEFAULT_VOICE_VALUE
          ? values.voiceId
          : null,
    });
  });

  const messageError = errors.message?.message;
  const amountError = errors.amountText?.message;

  return (
    <FormProvider {...form}>
      <form onSubmit={submitHandler} className="flex flex-col gap-4">
        <span className={`block ${SECTION_HEADING_CLASS}`}>
          Fazer uma doação
        </span>

        {profile.voiceRecordingEnabled && (
          <div className="flex">
            <SegmentedControl
              options={DONATION_MODE_OPTIONS}
              value={mode}
              onChange={onModeChange}
              label="Tipo de mensagem"
            />
          </div>
        )}

        <FormField
          label="Seu nome (opcional)"
          {...register("name")}
          error={errors.name?.message}
          placeholder="Como quer aparecer no alerta?"
          disabled={loading}
        />

        {isVoiceMode ? (
          <VoiceRecorder
            recorder={recorder}
            maxDurationSeconds={profile.maxVoiceDuration}
            disabled={loading}
            error={errors.audioReady?.message}
          />
        ) : (
          <div className="flex flex-col gap-1.5 w-full">
            <label
              htmlFor="donation-message"
              className="text-[13px] font-medium text-ink/60"
            >
              Mensagem
            </label>
            <AutoGrowTextarea
              id="donation-message"
              value={watchedMessage}
              onChange={(value) =>
                setValue("message", value, {
                  shouldValidate: true,
                  shouldDirty: true,
                })
              }
              maxLength={profile.maxLength}
              placeholder="Mande um carinho (ou um desafio) para o streamer..."
              disabled={loading}
              showCounter
              minRows={3}
              maxRows={6}
              className={
                messageError
                  ? "border-error-solid focus:border-error-solid focus:ring-2 focus:ring-error-solid/20"
                  : undefined
              }
            />
            <FieldError message={messageError} />
          </div>
        )}

        <div className="-mt-2 flex flex-col gap-2">
          <label
            htmlFor="donation-amount"
            className="text-[13px] font-medium text-ink/60"
          >
            Valor
          </label>
          <CurrencyInput
            name="amountText"
            placeholder="0,00"
            disabled={loading}
            minCents={minCents}
            error={amountError}
          />
          {minCents > 0 && (
            <p className="text-xs font-medium text-muted">
              Valor mínimo: {formatCentsBRL(minCents)}
            </p>
          )}
          <AmountPresetPills
            presets={amountPresets}
            selectedValue={watchedAmount}
            onSelect={handleAmountSelect}
            disabled={loading}
          />
        </div>

        {!isVoiceMode && (
          <VoiceSelectField
            voices={voices}
            value={
              watchedVoiceId && watchedVoiceId !== DEFAULT_VOICE_VALUE
                ? watchedVoiceId
                : null
            }
            onChange={(voiceId) =>
              setValue("voiceId", voiceId ?? DEFAULT_VOICE_VALUE, {
                shouldValidate: false,
                shouldDirty: true,
              })
            }
            disabled={loading}
          />
        )}

        <SubmitButton loading={loading}>
          Doar
          {watchedAmount && parseCurrencyToCents(watchedAmount) > 0
            ? ` ${formatCentsBRL(parseCurrencyToCents(watchedAmount))}`
            : ""}
        </SubmitButton>
      </form>
    </FormProvider>
  );
}
