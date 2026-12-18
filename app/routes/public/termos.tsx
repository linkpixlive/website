import { LegalShell } from "~/components/landing/LegalShell";
import {
  LEGAL_CODE_CLASS,
  LegalLink,
  LegalPage,
  LegalSection,
} from "~/components/landing/LegalPage";
import { getContactEmail, getEmailDomain } from "~/util/page-base";
import { pageTitle } from "~/util/page-title";
import type { Route } from "./+types/termos";

export function loader({ request }: Route.LoaderArgs) {
  return { emailDomain: getEmailDomain(request) };
}

export function meta() {
  return [{ title: pageTitle("Termos de Uso") }];
}

const ULTIMA_ATUALIZACAO = "23/10/2026";

export default function Termos({ loaderData }: Route.ComponentProps) {
  return (
    <LegalShell emailDomain={loaderData.emailDomain} current="termos">
      <LegalPage title="Termos de Uso" updatedAt={ULTIMA_ATUALIZACAO}>
        <p>
          Estes termos regulam o uso da LinkPix, plataforma de doações via Pix para criadores de
          conteúdo. Ao criar uma conta ou usar a plataforma, você concorda com eles e com a nossa{" "}
          <LegalLink to="/privacidade">Política de Privacidade</LegalLink>.
        </p>

        <LegalSection title="Aceitação">
          <p>
            O acesso à plataforma, a criação de conta e o uso de qualquer funcionalidade implicam
            aceitação integral destes termos.
          </p>
        </LegalSection>

        <LegalSection title="Sua conta">
          <p>
            Para criar sua conta você fornece nome, e-mail, CPF e nome de usuário, e confirma o
            e-mail de cadastro. Mantenha seus dados verdadeiros e atualizados: a LinkPix pode
            solicitá-los para validar saques ou cumprir obrigações legais. Sua senha é de
            responsabilidade exclusiva sua; comunique-nos imediatamente qualquer acesso não
            autorizado.
          </p>
        </LegalSection>

        <LegalSection title="Idade mínima">
          <p>
            Você deve ter 18 anos ou mais para criar conta e receber doações na plataforma.
          </p>
        </LegalSection>

        <LegalSection title="Página de doações">
          <p>
            Sua página de doações (<code className={LEGAL_CODE_CLASS}>{loaderData.emailDomain}/seu-nome</code>) é pública e definida por
            você: nome, mensagem e widgets exibidos. O tratamento dos dados de creators e doadores
            é descrito na Política de Privacidade.
          </p>
        </LegalSection>

        <LegalSection title="Doações e taxas">
          <p>
            As doações são enviadas via Pix, com taxa da plataforma informada antes da confirmação
            de cada doação. O valor líquido é creditado na sua carteira.
          </p>
        </LegalSection>

        <LegalSection title="Carteira e saques">
          <p>
            O saldo da carteira pode ser sacado a qualquer momento para uma chave Pix de
            titularidade própria. A transferência é processada pelo sistema bancário e pode estar
            sujeita aos prazos das instituições financeiras.
          </p>
        </LegalSection>

        <LegalSection title="Widgets e overlay OBS">
          <p>
            Os widgets (overlay OBS) são fornecidos como estão. A LinkPix pode alterar ou
            descontinuar funcionalidades, comunicando mudanças relevantes por e-mail.
          </p>
        </LegalSection>

        <LegalSection title="Conduta proibida">
          <p>
            Conteúdo ilegal, discurso de ódio ou fraude resultam em encerramento da conta e
            retenção de valores associados.
          </p>
        </LegalSection>

        <LegalSection title="Mudanças nestes termos">
          <p>
            Podemos atualizar estes termos para refletir novas funcionalidades ou exigências
            legais. Mudanças relevantes são comunicadas por e-mail ou na própria plataforma, e o
            uso continuado após a comunicação significa aceitação da versão vigente.
          </p>
        </LegalSection>

        <LegalSection title="Legislação e contato">
          <p>
            Estes termos são regidos pelas leis do Brasil, e eventuais disputas serão resolvidas
            no foro do domicílio do usuário. Dúvidas sobre estes termos:{" "}
            {getContactEmail(loaderData.emailDomain)}.
          </p>
        </LegalSection>
      </LegalPage>
    </LegalShell>
  );
}
