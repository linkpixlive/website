import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useFetcher } from "react-router";
import { OtpField } from "~/components/auth/OtpField";
import { PasswordField } from "~/components/auth/PasswordField";
import { AlertMessage } from "~/components/ui/AlertMessage";
import { Modal } from "~/components/ui/Modal";
import { SubmitButton } from "~/components/ui/SubmitButton";
import { useToast } from "~/contexts/useToast";
import { useFetcherFeedback } from "~/hooks/useFetcherFeedback";
import { useResetOnOpen } from "~/hooks/useResetOnOpen";
import {
  revokeSessionsSchema,
  type RevokeSessionsValues,
} from "~/validators/account-validator";

export type RevokeTarget =
  | { kind: "session"; sid: string; device: string | null }
  | { kind: "others" };

interface RevokeSessionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  has2fa?: boolean;
  target: RevokeTarget;
}

type RevokeResult = { success: boolean; error?: string; message?: string };

export function RevokeSessionsModal({
  isOpen,
  onClose,
  has2fa,
  target,
}: RevokeSessionsModalProps) {
  const fetcher = useFetcher<RevokeResult>();
  const loading = fetcher.state === "submitting";
  const { toast } = useToast();
  const [localError, setLocalError] = useState<string | null>(null);

  const isOthers = target.kind === "others";
  const title = isOthers ? "Encerrar outras sessões" : "Encerrar sessão";
  const confirmLabel = isOthers ? "Encerrar outras sessões" : "Encerrar sessão";
  const description =
    target.kind === "others"
      ? "Todas as outras sessões serão encerradas e desconectadas. Este dispositivo continuará conectado."
      : `A sessão em ${target.device ?? "outro dispositivo"} será encerrada e desconectada agora.`;

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(revokeSessionsSchema),
    defaultValues: { password: "" } as RevokeSessionsValues,
  });

  const totp = watch("totp");

  useResetOnOpen(isOpen, () => {
    reset({ password: "" });
    setLocalError(null);
  });

  useFetcherFeedback<RevokeResult>({
    data: fetcher.data,
    state: fetcher.state,
    onResult: (result) => {
      if (result.success) {
        toast(result.message ?? "Sessões encerradas com sucesso.", "success");
        onClose();
      } else if (result.error) {
        setLocalError(result.error);
      }
    },
    onSubmitting: () => setLocalError(null),
  });

  const onSubmit = (values: RevokeSessionsValues) => {
    const formData = new FormData();
    if (target.kind === "session") {
      formData.append("intent", "revokeSession");
      formData.append("sid", target.sid);
    } else {
      formData.append("intent", "revokeOthers");
    }
    formData.append("password", values.password);
    if (values.totp) formData.append("totp", values.totp);
    fetcher.submit(formData, { method: "post" });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} size="sm">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3.5">
        {localError && <AlertMessage variant="error" message={localError} />}

        <p className="text-[13px] font-medium leading-relaxed text-ink/50">
          {description}
        </p>

        <PasswordField
          label="Senha atual"
          icon="lock"
          autoComplete="current-password"
          error={errors.password?.message}
          disabled={loading}
          {...register("password")}
        />

        {has2fa && (
          <>
            <div aria-hidden="true" className="h-px bg-ink/15" />
            <p className="text-xs font-medium leading-relaxed text-muted">
              Etapa final · com a proteção ativa, pedimos o código atual do app
              para provar que é você.
            </p>
            <OtpField
              label="Código atual do app (6 dígitos)"
              isOpen={isOpen}
              disabled={loading}
              error={Boolean(localError) && !totp}
              onChange={(code) => setValue("totp", code, { shouldValidate: false })}
            />
          </>
        )}

        <SubmitButton
          loading={loading}
          disabled={loading || (has2fa && totp?.length !== 6)}
          className="mt-1"
        >
          {confirmLabel}
        </SubmitButton>
      </form>
    </Modal>
  );
}
