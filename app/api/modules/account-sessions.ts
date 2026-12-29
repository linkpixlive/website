import type { components } from "../generated/api-schema";
import { api, authHeaders, fetchApi } from "../http/client";

export type AccountSession = components["schemas"]["AccountSessionEntity"];
export type AccountSessions = components["schemas"]["AccountSessionsEntity"];
export type RevokeSessionsPayload = components["schemas"]["RevokeSessionsDto"];
export type MessageResponse = components["schemas"]["MessageDto"];

export const accountSessionsApi = {
  listSessions: (token: string | null) =>
    fetchApi<AccountSessions>(
      api.get("/account/sessions", { headers: authHeaders(token) }),
    ),
  revokeSession: (
    token: string | null,
    sid: string,
    body: RevokeSessionsPayload,
  ) =>
    fetchApi<MessageResponse>(
      api.post(`/account/sessions/${encodeURIComponent(sid)}/revoke`, body, {
        headers: authHeaders(token),
      }),
    ),
  revokeOtherSessions: (token: string | null, body: RevokeSessionsPayload) =>
    fetchApi<MessageResponse>(
      api.post("/auth/logout-all", body, { headers: authHeaders(token) }),
    ),
};
