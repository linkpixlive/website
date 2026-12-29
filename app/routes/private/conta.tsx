import { useState } from "react";
import {
  redirect,
  useActionData,
  useLoaderData,
  useRevalidator,
} from "react-router";
import {
  accountSessionsApi,
  type AccountSessions,
} from "~/api/modules/account-sessions";
import {
  accountSettingsApi,
  type AccountSettings,
} from "~/api/modules/account-settings";
import { AccountPanel } from "~/components/account/AccountPanel";
import { PageHeader } from "~/components/dashboard/PageHeader";
import { ChangeEmailModal } from "~/components/account/ChangeEmailModal";
import { ChangePasswordModal } from "~/components/account/ChangePasswordModal";
import { DeactivateAccountModal } from "~/components/account/DeactivateAccountModal";
import {
  RevokeSessionsModal,
  type RevokeTarget,
} from "~/components/account/RevokeSessionsModal";
import { TwoFactorModal } from "~/components/account/TwoFactorModal";
import { clearAuthCookie, getAuthToken } from "~/util/session.server";
import {
  changeEmailSchema,
  changePasswordActionSchema,
  confirmEmailChangeSchema,
  deactivateAccountSchema,
  revokeSessionsSchema,
  setup2faSchema,
} from "~/validators/account-validator";
import { pageTitle } from "~/util/page-title";
import type { Route } from "./+types/conta";

const FALLBACK_SETTINGS: AccountSettings = {
  id: "",
  email: "",
  has2fa: false,
  active: true,
  usernameChangedAt: null,
  verifiedEmail: false,
};

export function meta() {
  return [
    { title: pageTitle("Conta") },
    {
      name: "description",
      content: "Senha, e-mail e segunda camada — o cofre da sua operação.",
    },
  ];
}

export async function loader({ request }: Route.LoaderArgs) {
  const token = getAuthToken(request);

  const [settingsResult, sessionsResult] = await Promise.allSettled([
    accountSettingsApi.getSettings(token),
    accountSessionsApi.listSessions(token),
  ]);

  let settings = FALLBACK_SETTINGS;
  if (settingsResult.status === "rejected") {
    console.error("Failed to load account settings:", settingsResult.reason);
  } else if (settingsResult.value.success) {
    settings = settingsResult.value.data;
  } else {
    console.error(
      "Failed to load account settings:",
      settingsResult.value.error.message,
    );
  }

  let sessions: AccountSessions | null = null;
  let sessionsError: string | null = null;
  if (sessionsResult.status === "rejected") {
    sessionsError = "Não foi possível carregar as sessões ativas.";
    console.error("Failed to load account sessions:", sessionsResult.reason);
  } else if (sessionsResult.value.success) {
    sessions = sessionsResult.value.data;
  } else {
    sessionsError = sessionsResult.value.error.message;
    console.error("Failed to load account sessions:", sessionsError);
  }

  return { settings, sessions, sessionsError };
}

type AccountActionResult =
  | { success: false; action: string; error: string }
  | { success: true; action: string; message: string }
  | {
      success: true;
      action: string;
      data: { otpauthUrl: string; secret: string };
    };

const fail = (action: string, error: string) => ({
  success: false as const,
  action,
  error,
});
const okMessage = (action: string, message: string) => ({
  success: true as const,
  action,
  message,
});
const okData = (
  action: string,
  data: { otpauthUrl: string; secret: string },
) => ({ success: true as const, action, data });

const str = (formData: FormData, key: string) =>
  String(formData.get(key) ?? "");

const optStr = (formData: FormData, key: string) => {
  const value = formData.get(key);
  return value ? String(value) : undefined;
};

const parseRevokeSessionsForm = (formData: FormData) =>
  revokeSessionsSchema.safeParse({
    password: str(formData, "password"),
    totp: optStr(formData, "totp"),
  });

type IntentHandler = (
  token: string | null,
  formData: FormData,
  intent: string,
) => Promise<AccountActionResult>;

const intentHandlers: Record<string, IntentHandler> = {
  changePassword: async (token, formData, intent) => {
    const parsed = changePasswordActionSchema.safeParse({
      currentPassword: str(formData, "currentPassword"),
      newPassword: str(formData, "newPassword"),
      totp: optStr(formData, "totp"),
    });

    if (!parsed.success) {
      return fail(intent, parsed.error.issues[0]?.message ?? "Dados inválidos");
    }
    const res = await accountSettingsApi.changePassword(token, parsed.data);
    if (!res.success) return fail(intent, res.error.message);
    return okMessage(intent, res.data.message);
  },
  changeEmail: async (token, formData, intent) => {
    const parsed = changeEmailSchema.safeParse({
      email: str(formData, "email"),
      password: str(formData, "password"),
      totp: optStr(formData, "totp"),
    });
    if (!parsed.success) {
      return fail(intent, parsed.error.issues[0]?.message ?? "Dados inválidos");
    }
    const res = await accountSettingsApi.changeEmail(token, parsed.data);
    if (!res.success) return fail(intent, res.error.message);
    return okMessage(intent, "Código enviado para o novo e-mail.");
  },
  confirmEmailChange: async (token, formData, intent) => {
    const parsed = confirmEmailChangeSchema.safeParse({
      otp: str(formData, "otp"),
    });
    if (!parsed.success) {
      return fail(intent, parsed.error.issues[0]?.message ?? "Código inválido");
    }
    const res = await accountSettingsApi.confirmEmailChange(token, parsed.data);
    if (!res.success) return fail(intent, res.error.message);
    return okMessage(intent, res.data.message);
  },
  "2faSetup": async (token, formData, intent) => {
    const parsed = setup2faSchema.safeParse({
      password: str(formData, "password"),
    });
    if (!parsed.success) {
      return fail(intent, parsed.error.issues[0]?.message ?? "Dados inválidos");
    }
    const res = await accountSettingsApi.setup2fa(token, parsed.data);
    if (!res.success) return fail(intent, res.error.message);
    return okData(intent, {
      otpauthUrl: res.data.otpauthUrl,
      secret: res.data.secret,
    });
  },
  "2faEnable": async (token, formData, intent) => {
    const res = await accountSettingsApi.enable2fa(token, {
      token: str(formData, "token"),
    });
    if (!res.success) return fail(intent, res.error.message);
    return okMessage(intent, res.data.message);
  },
  "2faDisable": async (token, formData, intent) => {
    const res = await accountSettingsApi.disable2fa(token, {
      password: str(formData, "password"),
      token: str(formData, "token"),
    });
    if (!res.success) return fail(intent, res.error.message);
    return okMessage(intent, res.data.message);
  },
  deactivate: async (token, formData, intent) => {
    const parsed = deactivateAccountSchema.safeParse({
      password: str(formData, "password"),
    });
    if (!parsed.success) {
      return fail(intent, parsed.error.issues[0]?.message ?? "Dados inválidos");
    }
    const res = await accountSettingsApi.deactivateAccount(token, parsed.data);
    if (!res.success) return fail(intent, res.error.message);
    throw redirect("/auth/login", {
      headers: { "Set-Cookie": clearAuthCookie() },
    });
  },
  revokeSession: async (token, formData, intent) => {
    const sid = str(formData, "sid");
    if (!sid) return fail(intent, "Sessão inválida.");
    const parsed = parseRevokeSessionsForm(formData);
    if (!parsed.success) {
      return fail(intent, parsed.error.issues[0]?.message ?? "Dados inválidos");
    }
    const res = await accountSessionsApi.revokeSession(
      token,
      sid,
      parsed.data,
    );
    if (!res.success) return fail(intent, res.error.message);
    return okMessage(intent, res.data.message);
  },
  revokeOthers: async (token, formData, intent) => {
    const parsed = parseRevokeSessionsForm(formData);
    if (!parsed.success) {
      return fail(intent, parsed.error.issues[0]?.message ?? "Dados inválidos");
    }
    const res = await accountSessionsApi.revokeOtherSessions(
      token,
      parsed.data,
    );
    if (!res.success) return fail(intent, res.error.message);
    return okMessage(intent, res.data.message);
  },
};

export async function action({ request }: Route.ActionArgs) {
  const token = getAuthToken(request);
  const formData = await request.formData();
  const intent = String(formData.get("intent"));
  const handler = intentHandlers[intent];
  if (!handler) return null;
  return handler(token, formData, intent);
}

export default function AccountPage() {
  const { settings, sessions, sessionsError } = useLoaderData<typeof loader>();
  const actionData = useActionData<typeof action>();
  const revalidator = useRevalidator();
  const [modal, setModal] = useState<
    "password" | "email" | "2fa" | "deactivate" | null
  >(null);
  const [revokeTarget, setRevokeTarget] = useState<RevokeTarget | null>(null);

  const deactivateActionError =
    actionData && "error" in actionData && actionData.action === "deactivate"
      ? actionData.error
      : undefined;

  return (
    <div>
      <PageHeader
        title="Conta"
        subtitle="Gerencie suas credenciais e proteja sua conta."
      />

      <AccountPanel
        settings={settings}
        sessions={sessions}
        sessionsError={sessionsError}
        sessionsLoading={revalidator.state === "loading"}
        onChangePassword={() => setModal("password")}
        onChangeEmail={() => setModal("email")}
        onToggleTwoFactor={() => setModal("2fa")}
        onDeactivate={() => setModal("deactivate")}
        onRevokeSession={(session) =>
          setRevokeTarget({
            kind: "session",
            sid: session.id,
            device: session.device,
          })
        }
        onRevokeOthers={() => setRevokeTarget({ kind: "others" })}
        onReloadSessions={() => revalidator.revalidate()}
      />
      {revokeTarget && (
        <RevokeSessionsModal
          isOpen
          has2fa={settings.has2fa}
          target={revokeTarget}
          onClose={() => setRevokeTarget(null)}
        />
      )}
      {modal === "deactivate" && (
        <DeactivateAccountModal
          isOpen
          actionError={deactivateActionError}
          onClose={() => setModal(null)}
        />
      )}
      {modal === "email" && settings && (
        <ChangeEmailModal
          isOpen
          currentEmail={settings.email}
          has2fa={settings.has2fa}
          onClose={() => setModal(null)}
        />
      )}
      {modal === "password" && settings && (
        <ChangePasswordModal
          isOpen
          has2fa={settings.has2fa}
          onClose={() => setModal(null)}
        />
      )}
      {modal === "2fa" && settings && (
        <TwoFactorModal
          isOpen
          enabled={settings.has2fa}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}
