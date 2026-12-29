import { useState } from "react";
import type {
  AccountSession,
  AccountSessions,
} from "~/api/modules/account-sessions";
import type { AccountSettings } from "~/api/modules/account-settings";
import { AlertMessage } from "~/components/ui/AlertMessage";
import { Button } from "~/components/ui/Button";
import { EyeToggleButton } from "~/components/ui/EyeToggleButton";
import { Icon } from "~/components/ui/Icon";
import { LINK_CLASS, SECTION_HEADING_CLASS } from "~/components/ui/classes";
import { useToast } from "~/contexts/useToast";
import {
  formatSessionDateTime,
  getRevokeLockMessage,
} from "~/util/session-format";

export function AccountPanel({
  settings,
  sessions,
  sessionsError,
  sessionsLoading,
  onChangePassword,
  onChangeEmail,
  onToggleTwoFactor,
  onDeactivate,
  onRevokeSession,
  onRevokeOthers,
  onReloadSessions,
}: {
  settings?: AccountSettings;
  sessions?: AccountSessions | null;
  sessionsError?: string | null;
  sessionsLoading?: boolean;
  onChangePassword: () => void;
  onChangeEmail: () => void;
  onToggleTwoFactor: () => void;
  onDeactivate: () => void;
  onRevokeSession: (session: AccountSession) => void;
  onRevokeOthers: () => void;
  onReloadSessions: () => void;
}) {
  const { toast } = useToast();
  const [showSensitive, setShowSensitive] = useState(false);
  const has2fa = settings?.has2fa ?? false;
  const email = settings?.email || "Carregando...";
  const verified = settings?.verifiedEmail ?? false;

  const otherSessionsCount = sessions
    ? sessions.sessions.filter((session) => !session.isCurrent).length
    : 0;
  const revokeLocked = sessions ? !sessions.canRevokeOthers : true;
  const lockMessage = sessions
    ? getRevokeLockMessage(
        sessions.canRevokeOthers,
        sessions.revokeAvailableAt,
      )
    : null;

  const handleRevokeOthers = () => {
    if (lockMessage) {
      toast(lockMessage, "info");
      return;
    }
    onRevokeOthers();
  };

  const handleRevokeSession = (session: AccountSession) => {
    if (lockMessage) {
      toast(lockMessage, "info");
      return;
    }
    onRevokeSession(session);
  };

  return (
    <div>
      <section
        aria-label="Autenticação em dois fatores"
        className="rounded-[28px] bg-rail text-white p-6 sm:p-8"
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[1fr_auto] md:items-center">
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/60">
              Segunda camada
            </p>
            <p className="mt-2 text-2xl sm:text-[28px] font-medium tracking-[-1.2px] leading-tight">
              {has2fa ? "Proteção extra ativa" : "Proteção extra desligada"}
            </p>
            <p className="mt-2 max-w-md text-[13px] font-medium leading-relaxed text-white/70">
              {has2fa
                ? "Pedimos um código do seu app a cada login. É o que protege seus saques."
                : "Ao ativar, toda ação crítica exigirá um código do seu app autenticador."}
            </p>
          </div>
          <div className="flex flex-row items-center gap-3 md:flex-col md:items-end">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold ${
                has2fa
                  ? "bg-on-inverse text-inverse"
                  : "bg-error-fill text-white"
              }`}
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-current"
              />
              {has2fa ? "Ativa" : "Inativa"}
            </span>
            <Button
              type="button"
              variant="on-ink"
              size="sm"
              onClick={onToggleTwoFactor}
              className="px-6"
            >
              {has2fa ? "Gerenciar" : "Ativar proteção"}
            </Button>
          </div>
        </div>
      </section>

      <section aria-label="Credenciais" className="mt-10">
        <h2 className={SECTION_HEADING_CLASS}>Credenciais</h2>
        <dl className="mt-2 divide-y divide-ink/10 border-y border-ink/10">
          <div className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <div className="min-w-0">
              <dt className="text-xs font-medium text-muted">E-mail</dt>
              <dd className="mt-0.5 truncate text-[15px] font-bold tracking-tight text-ink">
                {email}{" "}
                <span
                  className={`ml-1 text-xs font-bold ${verified ? "text-success-solid" : "text-muted"}`}
                >
                  · {verified ? "Verificado" : "Pendente"}
                </span>
              </dd>
            </div>
            <button
              type="button"
              onClick={onChangeEmail}
              className={`${LINK_CLASS} shrink-0 self-start text-sm font-bold sm:self-auto cursor-pointer`}
            >
              Alterar
            </button>
          </div>
          <div className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <div className="min-w-0">
              <dt className="text-xs font-medium text-muted">Senha</dt>
              <dd className="mt-0.5 text-[15px] font-bold tracking-tight text-ink">
                ••••••••
              </dd>
            </div>
            <button
              type="button"
              onClick={onChangePassword}
              className={`${LINK_CLASS} shrink-0 self-start text-sm font-bold sm:self-auto cursor-pointer`}
            >
              Alterar
            </button>
          </div>
        </dl>
      </section>

      <section aria-label="Sessões ativas" className="mt-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5">
            <h2 className={SECTION_HEADING_CLASS}>Sessões ativas</h2>
            {sessions && sessions.sessions.length > 0 && (
              <EyeToggleButton
                visible={showSensitive}
                onToggle={() => setShowSensitive((v) => !v)}
                showLabel="Mostrar localização e IP"
                hideLabel="Ocultar localização e IP"
              />
            )}
          </div>
          {sessions && (
            <Button
              type="button"
              variant="danger-soft"
              size="sm"
              disabled={otherSessionsCount === 0}
              aria-disabled={revokeLocked || undefined}
              onClick={handleRevokeOthers}
            >
              Encerrar outras sessões
            </Button>
          )}
        </div>

        {sessionsError ? (
          <div className="mt-3 space-y-3">
            <AlertMessage variant="error" message={sessionsError} />
            <Button
              type="button"
              variant="secondary"
              size="sm"
              loading={sessionsLoading}
              onClick={onReloadSessions}
            >
              Tentar novamente
            </Button>
          </div>
        ) : sessions ? (
          <>
            <ul className="mt-2 divide-y divide-ink/10 border-y border-ink/10">
              {sessions.sessions.map((session) => (
                <li
                  key={session.id}
                  className="flex flex-col gap-3 py-4 sm:flex-row sm:items-start sm:justify-between sm:gap-4"
                >
                  <div className="min-w-0">
                    <p className="flex flex-wrap items-center gap-2 text-[15px] font-bold tracking-tight text-ink">
                      <span className="break-words">
                        {session.device ?? "Dispositivo não identificado"}
                      </span>
                      {session.isCurrent && (
                        <span className="rounded-full bg-ink/5 px-2 py-0.5 text-[11px] font-extrabold text-muted">
                          Este dispositivo
                        </span>
                      )}
                    </p>
                    {session.createdAt ? (
                      <>
                        <p
                          className={`mt-1 break-words text-xs font-medium text-muted ${
                            showSensitive ? "" : "blur-[3px] select-none"
                          }`}
                        >
                          {session.location ?? "Localização indisponível"} · IP{" "}
                          {session.ip ?? "não identificado"}
                        </p>
                        <p className="mt-0.5 text-xs font-medium text-muted">
                          Sessão iniciada em{" "}
                          {formatSessionDateTime(session.createdAt)}
                        </p>
                      </>
                    ) : (
                      <p className="mt-1 text-xs font-medium text-muted">
                        Dados de acesso indisponíveis
                      </p>
                    )}
                  </div>
                  {!session.isCurrent && (
                    <button
                      type="button"
                      onClick={() => handleRevokeSession(session)}
                      aria-disabled={revokeLocked || undefined}
                      className={`shrink-0 self-start text-sm font-bold sm:self-auto ${
                        revokeLocked
                          ? "cursor-not-allowed text-muted no-underline"
                          : "cursor-pointer text-error-solid underline underline-offset-4 transition-colors hover:text-error-solid/70"
                      }`}
                    >
                      Sair
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </>
        ) : null}
      </section>

      <section
        aria-label="Zona de risco"
        className="mt-10 rounded-[28px] border border-error-solid/30 bg-error-solid/[0.06] p-5 sm:p-6"
      >
        <h2 className="flex items-center gap-2 text-sm font-extrabold text-error-solid">
          <Icon name="danger-circle" size={16} strokeWidth={2} />
          Zona de risco
        </h2>
        <ul className="mt-2 max-w-md list-disc space-y-1 pl-5 text-xs font-medium leading-relaxed text-ink/50">
          <li>Widgets e links param de funcionar.</li>
          <li>Todas as sessões são encerradas.</li>
          <li>Reativação fazendo login novamente.</li>
        </ul>
        <div className="mt-4">
          <Button
            variant="danger-soft"
            size="sm"
            type="button"
            onClick={onDeactivate}
          >
            Desativar conta
          </Button>
        </div>
      </section>
    </div>
  );
}
