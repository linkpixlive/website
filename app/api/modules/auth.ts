import type { components } from "../generated/api-schema";
import { api, authHeaders, fetchApi } from "../http/client";

export type RegisterPayload = components["schemas"]["RegisterAuthDto"];
export type RegisterInitPayload = components["schemas"]["RegisterInitDto"];
export type LoginPayload = components["schemas"]["LoginAuthDto"];
export type ForgotPasswordPayload = components["schemas"]["ForgotPasswordDto"];
export type ResetPasswordPayload = components["schemas"]["ResetPasswordDto"];
export type VerifyOtpPayload = components["schemas"]["VerifyOtpDto"];
export type LoginResult =
  | string
  | components["schemas"]["Pending2faDto"];
export type Login2faPayload = components["schemas"]["Login2faDto"];
export type RevokeSessionsPayload = components["schemas"]["RevokeSessionsDto"];
export type MessageResponse = components["schemas"]["MessageDto"];

/** Resposta do verify-otp: JWT (conta existente), conclusão pendente (e-mail novo) ou 2FA */
export type VerifyOtpResult =
  | string
  | components["schemas"]["RegistrationPendingDto"]
  | { requiresLogin: boolean };

type ValidateUsernameResult = { available: true };

/** Contexto do navegador repassado pelo SSR (IP/User-Agent reais). */
type ClientContextHeaders = Record<string, string>;

export const authApi = {
  validateUsername: (username: string) =>
    fetchApi<ValidateUsernameResult>(
      api.post("/auth/validate-username", { username }),
    ),
  registerInit: (body: RegisterInitPayload) =>
    fetchApi<string>(api.post("/auth/register/init", body)),
  register: (body: RegisterPayload, headers?: ClientContextHeaders) =>
    fetchApi<string>(api.post("/auth/register", body, { headers })),
  login: (body: LoginPayload, headers?: ClientContextHeaders) =>
    fetchApi<LoginResult>(api.post("/auth/login", body, { headers })),
  login2fa: (body: Login2faPayload, headers?: ClientContextHeaders) =>
    fetchApi<string>(api.post("/auth/login-2fa", body, { headers })),
  verifyOtp: (body: VerifyOtpPayload, headers?: ClientContextHeaders) =>
    fetchApi<VerifyOtpResult>(api.post("/auth/verify-otp", body, { headers })),
  forgotPassword: (body: ForgotPasswordPayload) =>
    fetchApi<string>(api.post("/auth/forgot-password", body)),
  resetPassword: (body: ResetPasswordPayload) =>
    fetchApi<string>(api.post("/auth/reset-password", body)),
  logout: (token: string | null) =>
    fetchApi<MessageResponse>(
      api.post("/auth/logout", undefined, { headers: authHeaders(token) }),
    ),
  logoutAll: (token: string | null, body: RevokeSessionsPayload) =>
    fetchApi<MessageResponse>(
      api.post("/auth/logout-all", body, { headers: authHeaders(token) }),
    ),
};
