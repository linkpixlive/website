/**
 * Repassa IP e User-Agent do navegador para o backend nos endpoints que criam
 * sessão: o SSR fala com a API como servidor e perderia os dados originais.
 */
export function getClientContextHeaders(request: Request): Record<string, string> {
  const headers: Record<string, string> = {};

  const userAgent = request.headers.get("user-agent");
  if (userAgent) headers["User-Agent"] = userAgent;

  // Na Vercel o x-forwarded-for é sobrescrito com o IP público do cliente.
  const forwardedFor = request.headers.get("x-forwarded-for");
  const ip =
    forwardedFor?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip")?.trim();
  if (ip) headers["X-Client-IP"] = ip;

  return headers;
}
