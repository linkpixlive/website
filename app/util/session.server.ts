export function createAuthCookie(token: string): string {
  // Acompanha JWT_EXPIRES_IN_DAYS (padrão 20) do backend; mudar um exige ajustar o outro.
  const maxAge = 20 * 24 * 60 * 60;
  const isProduction = process.env.NODE_ENV === "production";

  const parts = [
    `auth_token=${token}`,
    "HttpOnly",
    "SameSite=Strict",
    "Path=/",
    `Max-Age=${maxAge}`,
  ];

  if (isProduction) {
    parts.push("Secure");
  }

  return parts.join("; ");
}

export function clearAuthCookie(): string {
  return "auth_token=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0";
}

export function getAuthToken(request: Request): string | null {
  const cookie = request.headers.get("Cookie");
  if (!cookie) return null;
  const match = cookie.match(/auth_token=([^;]+)/);
  return match ? match[1] : null;
}
