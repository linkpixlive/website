import { LegalShell } from "~/components/landing/LegalShell";
import { LegalPage, LegalSection } from "~/components/landing/LegalPage";
import { getContactEmail, getEmailDomain } from "~/util/page-base";
import { pageTitle } from "~/util/page-title";
import type { Route } from "./+types/privacidade";

export function loader({ request }: Route.LoaderArgs) {
  return { emailDomain: getEmailDomain(request) };
}

export function meta() {
  return [{ title: pageTitle("Política de Privacidade") }];
}

const ULTIMA_ATUALIZACAO = "29/12/2026";

export default function Privacidade({ loaderData }: Route.ComponentProps) {
  return (
    <LegalShell emailDomain={loaderData.emailDomain} current="privacidade">
      <LegalPage title="Política de Privacidade" updatedAt={ULTIMA_ATUALIZACAO}>
        <p>
          A LinkPix é uma plataforma de doações via Pix para criadores de conteúdo. Esta política
          explica quais dados pessoais coletamos, como usamos e quais são os seus direitos, em
          conformidade com a Lei nº 13.709/2018 (LGPD). Ela se aplica a creators que recebem
          doações e a doadores que enviam valores pela plataforma.
        </p>

        <LegalSection title="Dados que coletamos">
          <p>
            <strong className="font-semibold text-ink">De creators:</strong> nome, e-mail, CPF,
            nome de usuário, chaves Pix cadastradas para saque e o histórico de doações e saques da
            carteira. Também registramos dados de acesso e sessão: endereço IP, dispositivo e
            navegador, localização aproximada (cidade, estado e país, estimada a partir do IP) e
            horários de login e de início de sessão.
          </p>
          <p>
            <strong className="font-semibold text-ink">De doadores:</strong> nome ou apelido, o
            valor da doação e a mensagem enviada. Não coletamos dados bancários do doador: o Pix é
            processado diretamente pelo seu banco.
          </p>
        </LegalSection>

        <LegalSection title="Como usamos seus dados">
          <p>
            Usamos os dados coletados para criar e autenticar sua conta, operar a plataforma,
            processar saques, registrar o histórico de doações, fornecer suporte e gerar a narração
            das mensagens de doação por voz com IA. Os dados de acesso e sessão são usados para
            proteger sua conta: listar e encerrar dispositivos conectados e enviar alertas de novo
            login por e-mail.
          </p>
        </LegalSection>

        <LegalSection title="Compartilhamento">
          <p>
            Não vendemos, alugamos ou compartilhamos dados pessoais com terceiros, exceto com
            prestadores de serviço essenciais à operação (como hospedagem, o serviço de narração
            por IA, o provedor de envio de e-mails e o serviço de geolocalização aproximada por
            IP), quando necessário para processar um pagamento ou para cumprir obrigação legal.
          </p>
        </LegalSection>

        <LegalSection title="A doação é pública">
          <p>
            O nome ou apelido e a mensagem da doação são exibidos na página pública do creator e no
            overlay de transmissão (OBS). Envie uma mensagem apenas com o que deseja ver em público.
          </p>
        </LegalSection>

        <LegalSection title="Cookies">
          <p>
            Usamos apenas o cookie essencial de sessão, que mantém você autenticado. Não usamos
            cookies de rastreamento ou publicidade, e dados de navegação não são utilizados para
            anúncios.
          </p>
        </LegalSection>

        <LegalSection title="Retenção e exclusão">
          <p>
            Mantemos seus dados enquanto sua conta existir e pelo prazo exigido por obrigações
            legais e fiscais, como registros de transações. Os dados de acesso das sessões (IP,
            dispositivo, localização aproximada e horário de login) são mantidos apenas enquanto a
            sessão estiver ativa, por até 20 dias, e são removidos quando você encerra a sessão ou
            ela expira. Você pode solicitar correção ou exclusão dos seus dados a qualquer momento
            pelo seu perfil ou escrevendo para {getContactEmail(loaderData.emailDomain)}.
          </p>
        </LegalSection>

        <LegalSection title="Seus direitos">
          <p>Nos termos do art. 18 da LGPD, você pode solicitar:</p>
          <ul className="list-disc space-y-1 pl-5 marker:text-muted">
            <li>Acesso aos seus dados e confirmação de tratamento</li>
            <li>Correção de dados incompletos, inexatos ou desatualizados</li>
            <li>Exclusão dos dados tratados com base em consentimento</li>
            <li>Portabilidade dos dados a outro fornecedor</li>
            <li>Informação sobre com quem compartilhamos seus dados</li>
            <li>Revogação do consentimento e oposição a tratamentos</li>
          </ul>
        </LegalSection>

        <LegalSection title="Contato">
          <p>Dúvidas sobre esta política: {getContactEmail(loaderData.emailDomain)}.</p>
        </LegalSection>
      </LegalPage>
    </LegalShell>
  );
}
