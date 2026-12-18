/** Base da URL pública (host + "/") a partir do request do loader. */
export function getPageBase(request: Request): string {
  return `${new URL(request.url).host}/`;
}

/** Hostname do request, usado para domínio de suporte e textos legais. */
export function getEmailDomain(request: Request): string {
  return new URL(request.url).hostname;
}

/** E-mail de contato público, com o domínio do ambiente atual. */
export function getContactEmail(emailDomain: string): string {
  return `contato@${emailDomain}`;
}
