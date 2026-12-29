import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { useDonationStatus } from "~/hooks/useDonationStatus";
import { useVoiceRecorder } from "~/hooks/useVoiceRecorder";
import { DonationRequestError } from "~/api/modules/public-donations";
import type {
  DonationPayment,
  StreamerProfile,
} from "~/types/donation";
import type {
  DonationDraft,
  DonationMode,
  DonationRequest,
} from "~/validators/donation-validator";
import { createDonationSchema } from "~/validators/donation-validator";
import {
  type DonationFormInput,
  type DonationFormOutput,
} from "./DonationForm";
import { DEFAULT_VOICE_VALUE } from "./VoiceSelectField";

const MODERATION_BLOCK_HINT = "Mensagem não permitida";
const MODERATION_BLOCK_CODES: ReadonlyArray<unknown> = ["MODERATION_BLOCKED"];

function isModerationBlock(error: unknown): boolean {
  if (
    error instanceof DonationRequestError &&
    MODERATION_BLOCK_CODES.includes(error.code)
  ) {
    return true;
  }
  const message = error instanceof Error ? error.message : "";
  return message.includes(MODERATION_BLOCK_HINT);
}

function focusDonationMessage() {
  requestAnimationFrame(() => {
    document
      .getElementById("donation-message")
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
    document.getElementById("donation-message")?.focus({ preventScroll: true });
  });
}

export function useDonationPayment({
  profile,
  onCreateDonation,
}: {
  profile: StreamerProfile;
  onCreateDonation: (values: DonationRequest) => Promise<DonationPayment>;
}) {
  const navigate = useNavigate();
  const [payment, setPayment] = useState<DonationPayment | null>(null);
  const [donation, setDonation] = useState<DonationRequest | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [regenerating, setRegenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mode, setMode] = useState<DonationMode>("tts");
  const recorder = useVoiceRecorder(profile.maxVoiceDuration);
  const { status, connectionLost } = useDonationStatus(payment?.id ?? null, {
    enabled: !!payment,
  });

  const minAmountCents = Math.round(
    (mode === "voice" ? profile.minAudioAmount : profile.minTextAmount) * 100,
  );
  const resolver = useMemo(
    () =>
      zodResolver(
        createDonationSchema(mode, profile.maxLength, minAmountCents),
      ),
    [mode, profile.maxLength, minAmountCents],
  );

  const form = useForm<DonationFormInput, unknown, DonationFormOutput>({
    resolver,
    defaultValues: {
      name: "",
      message: "",
      amountText: "",
      voiceId: DEFAULT_VOICE_VALUE,
      audioReady: false,
    },
  });

  useEffect(() => {
    form.setValue("audioReady", recorder.status === "ready");
    if (recorder.status === "ready") {
      form.clearErrors("audioReady");
    }
  }, [recorder.status, form]);

  useEffect(() => {
    if (payment && status === "paid") {
      navigate(`/doacao/${payment.id}`);
    }
  }, [payment, status, navigate]);

  function handleModeChange(nextMode: DonationMode) {
    if (nextMode === mode) return;
    if (nextMode === "voice" && !profile.voiceRecordingEnabled) return;
    setMode(nextMode);
    form.clearErrors();
    if (
      nextMode === "tts" &&
      (recorder.status === "requesting" ||
        recorder.status === "recording" ||
        recorder.status === "processing")
    ) {
      recorder.reset();
    }
  }

  async function runDonationTask(
    task: () => Promise<DonationPayment>,
    fallbackMessage: string,
    setBusy: (busy: boolean) => void,
  ) {
    setBusy(true);
    setError(null);
    try {
      const result = await task();
      setPayment(result);
      return result;
    } catch (e) {
      const message = e instanceof Error ? e.message : fallbackMessage;
      setError(message);
      if (isModerationBlock(e)) focusDonationMessage();
      return null;
    } finally {
      setBusy(false);
    }
  }

  async function handleSubmit(values: DonationDraft) {
    const audio = values.mode === "voice" ? recorder.blob : null;
    if (values.mode === "voice" && !audio) {
      form.setError("audioReady", {
        message: "Grave uma mensagem de voz antes de enviar.",
      });
      return;
    }
    const request: DonationRequest = { ...values, audio };
    const result = await runDonationTask(
      () => onCreateDonation(request),
      "Não foi possível criar a doação. Tente novamente.",
      setSubmitting,
    );
    if (result) setDonation(request);
  }

  async function handleRegenerate() {
    if (!donation) return;
    await runDonationTask(
      () => onCreateDonation(donation),
      "Não foi possível gerar um novo QR Code. Tente novamente.",
      setRegenerating,
    );
  }

  function handleEditDonation() {
    setPayment(null);
  }

  return {
    form,
    payment,
    submitting,
    regenerating,
    error,
    status,
    connectionLost,
    mode,
    recorder,
    handleModeChange,
    handleSubmit,
    handleRegenerate,
    handleEditDonation,
  };
}
