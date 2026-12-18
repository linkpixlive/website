import { useState } from "react";
import { Outlet } from "react-router";
import { BentoCard } from "~/components/landing/BentoCard";
import { DonationPlayground } from "~/components/landing/DonationPlayground";
import {
  CreateAccountIllustration,
  OverlaySetupIllustration,
  ReceiveDonationIllustration,
} from "~/components/landing/LandingIllustrations";
import { ModeratorPanelPreview } from "~/components/landing/ModeratorPanelPreview";
import { SongQueuePreview } from "~/components/landing/SongQueuePreview";
import { LandingSection } from "~/components/landing/LandingSection";
import { PublicPageShell } from "~/components/landing/PublicPageShell";
import { SectionHeading } from "~/components/landing/SectionHeading";
import { UsernameForm } from "~/components/landing/UsernameForm";
import { ToastProvider } from "~/contexts/ToastProvider";
import { useScrollReveal } from "~/hooks/useScrollReveal";
import {
  formatCentsBRL,
  formatCentsBRLCompact,
  maskCurrencyInput,
  parseCurrencyToCents,
} from "~/util/currency";
import { getEmailDomain, getPageBase } from "~/util/page-base";
import { pageTitle } from "~/util/page-title";
import type { Route } from "./+types/landing";

// Taxa padrão do usuário; contas podem ter taxa personalizada.
function readFeePercent() {
  const value = Number(import.meta.env.VITE_PLATFORM_FEE_PERCENT);
  return Number.isFinite(value) && value >= 0 && value <= 100 ? value : 4;
}

export function loader({ request }: Route.LoaderArgs) {
  return {
    pageBase: getPageBase(request),
    emailDomain: getEmailDomain(request),
    feePercent: readFeePercent(),
  };
}

export function meta({ loaderData }: Route.MetaArgs) {
  return [
    { title: pageTitle("Doações via Pix para streamers") },
    {
      name: "description",
      content: `Crie sua página de doações via Pix em minutos. Mensagens narradas por IA e taxa de ${loaderData?.feePercent ?? 4}% por doação.`,
    },
  ];
}

const startSteps = [
  {
    title: "Crie sua conta",
    description: "Crie sua conta e receba um link exclusivo.",
    illustration: <CreateAccountIllustration />,
  },
  {
    title: "Configure o overlay",
    description: "Configure o overlay na sua plataforma de lives.",
    illustration: <OverlaySetupIllustration />,
  },
  {
    title: "Comece a receber",
    description: "Receba doações e interaja com seu público ao vivo.",
    illustration: <ReceiveDonationIllustration />,
  },
];

const faqItems = [
  {
    question: "O que é o LinkPix?",
    answer:
      "A LinkPix é uma plataforma de doações via Pix para criadores e streamers. Você recebe as doações direto na sua carteira e acompanha tudo com alertas e widgets na live.",
  },
  {
    question: "Como meus dados são protegidos?",
    answer:
      "Tratamos seus dados de acordo com a LGPD e usamos só o que é necessário para a plataforma funcionar. Não vendemos nem compartilhamos suas informações para publicidade, e os dados bancários dos doadores nem passam por nós, porque o Pix é processado direto pelo banco. Você pode pedir acesso, correção ou exclusão dos seus dados quando quiser.",
  },
  {
    question: "Em quanto tempo a doação é processada?",
    answer:
      "A doação via Pix é confirmada na hora. Assim que o pagamento cai, o valor entra na carteira do creator e o alerta aparece na live.",
  },
  {
    question: "Posso sacar quando quiser?",
    answer:
      "Sim. O saque é gratuito, com valor mínimo de R$ 10, e o saldo da carteira fica disponível a qualquer momento, direto para uma chave Pix de sua titularidade. A transferência é feita pelo sistema bancário e pode levar alguns dias úteis para cair, dependendo do banco.",
  },
  {
    question: "As doações são reembolsáveis?",
    answer:
      "A LinkPix não oferece reembolso de doações. Todo doador deve estar ciente, no momento da doação, de que o valor é enviado por vontade própria e não será devolvido. Em caso de cobrança indevida, fale com o suporte.",
  },
  {
    question: "Preciso de CNPJ para usar a plataforma?",
    answer:
      "Não. Para receber doações basta ter 18 anos ou mais e criar sua conta com CPF. Não pedimos CNPJ de creators.",
  },
];

const SUGGESTED_AMOUNTS = [5000, 10000, 50000, 100000];

export default function Landing(props: Route.ComponentProps) {
  return (
    <ToastProvider>
      <LandingContent {...props} />
      <Outlet />
    </ToastProvider>
  );
}

function LandingContent({ loaderData }: Route.ComponentProps) {
  useScrollReveal();
  const [amountCents, setAmountCents] = useState(10000);
  const [musicCardHovered, setMusicCardHovered] = useState(false);
  const [moderatorCardHovered, setModeratorCardHovered] = useState(false);
  const { feePercent } = loaderData;
  const feeCents = Math.round((amountCents * feePercent) / 100);
  const netCents = amountCents - feeCents;

  return (
    <PublicPageShell emailDomain={loaderData.emailDomain}>
      <noscript
        dangerouslySetInnerHTML={{
          __html:
            "<style>[data-reveal]{opacity:1;transform:none;transition:none}</style>",
        }}
      />
      <section className="px-6 pt-[55px] text-center">
        <h1
          data-reveal
          className="mx-auto text-[64px] font-medium leading-[64px] tracking-[-3.2px]"
        >
          Monetize e engaje sua live.
        </h1>
        <p
          data-reveal
          style={{ transitionDelay: "80ms" }}
          className="mx-auto mt-4 max-w-[440px] text-[20px] font-normal tracking-[-1px] text-ink/40"
        >
          Recebe contribuições via Pix com mensagem de IA na live. Crie sua
          página em minutos.
        </p>
        <div data-reveal style={{ transitionDelay: "160ms" }}>
          <UsernameForm pageBase={loaderData.pageBase} />
        </div>
      </section>

      <section className="mt-12 px-6">
        <div
          data-reveal
          className="relative mx-auto aspect-[16/9] w-full max-w-[1168px] overflow-hidden rounded-2xl sm:rounded-[32px]"
        >
          <div
            aria-hidden="true"
            className="landing-hero-gradient absolute inset-0"
          />
          <img
            src="/landing/hero-visual.webp"
            alt="LinkPix"
            className="absolute left-1/2 top-1/2 w-[97%] -translate-x-1/2 -translate-y-1/2 object-contain sm:w-[93%]"
          />
        </div>
      </section>

      <LandingSection id="recursos" className="mt-section">
        <SectionHeading
          title="Dê vida às suas interações"
          description="Uma infraestrutura completa de alertas, para você focar apenas no que importa!"
        />

        <div className="mt-[58px] flex flex-col gap-5 lg:flex-row">
          <div
            data-reveal
            className="relative flex w-full flex-col overflow-hidden rounded-[32px] bg-gradient-to-br from-[#111216] via-[#1b1a1f] to-[#3b3113] p-6 md:aspect-[730/420] lg:aspect-[479/526] lg:w-[39.9167%] lg:shrink-0"
          >
            <div
              aria-hidden="true"
              className="landing-noise pointer-events-none absolute inset-0"
            />
            <div className="relative flex flex-1 items-center justify-center">
              <DonationPlayground />
            </div>
            <p className="relative mt-4 max-w-[300px] text-[20px] font-medium leading-[23px] tracking-[-1px] text-white">
              Receba doações e seja notificado em tempo real na sua live.
            </p>
          </div>

          <div className="flex min-w-0 flex-col gap-5 lg:flex-1">
            <div className="flex flex-col gap-5 sm:flex-row">
              <BentoCard
                className="group min-h-[220px] w-full sm:w-1/2 lg:h-auto lg:w-[39.943%] lg:min-h-[260px] lg:aspect-[280/253]"
                caption="Mensagens interativas narradas por personagens de IA."
                captionClassName="max-w-[260px] pb-[34px] pl-9 pr-4 md:pr-9"
              >
                <img
                  src="/landing/voice-alerts-still.png"
                  alt=""
                  className="absolute left-6 top-6 h-16 w-16 object-contain group-hover:hidden"
                />
                <img
                  src="/landing/voice-alerts.gif"
                  alt=""
                  className="absolute left-6 top-6 hidden h-16 w-16 object-contain group-hover:block"
                />
              </BentoCard>

              <BentoCard
                className="min-h-[240px] flex-auto sm:flex-1 lg:h-auto lg:min-h-[260px] lg:aspect-[401/253]"
                soon
                caption="Convide moderadores para controlar a exibição de mensagens na live."
                captionClassName="mt-3 mb-[22px] ml-[28px] mr-[28px] max-w-[250px] lg:mt-0"
                onPointerEnter={() => setModeratorCardHovered(true)}
                onPointerLeave={() => setModeratorCardHovered(false)}
              >
                <ModeratorPanelPreview hovering={moderatorCardHovered} />
              </BentoCard>
            </div>

            <div className="flex flex-col gap-5 sm:flex-row">
              <BentoCard
                className="min-h-[220px] flex-auto sm:flex-1 lg:h-auto lg:min-h-[260px] lg:aspect-[406/253]"
                soon
                caption="A playlist da sua live, escolhida por quem assiste."
                captionClassName="mt-3 mb-[22px] ml-[28px] mr-[28px] max-w-[240px] lg:mt-0"
                onPointerEnter={() => setMusicCardHovered(true)}
                onPointerLeave={() => setMusicCardHovered(false)}
              >
                <SongQueuePreview hovering={musicCardHovered} />
              </BentoCard>

              <BentoCard
                className="group min-h-[220px] w-full sm:w-[39.23%] lg:h-auto lg:min-h-[260px] lg:aspect-[275/253]"
                caption="Filtre mensagens tóxicas antes que apareçam na sua live"
                captionClassName="max-w-[260px] pb-[37px] pl-8 pr-4 md:pr-8"
              >
                <img
                  src="/landing/moderation-still.png"
                  alt=""
                  className="absolute left-[22px] top-8 h-16 w-16 object-contain group-hover:hidden"
                />
                <img
                  src="/landing/moderation.gif"
                  alt=""
                  className="absolute left-[22px] top-8 hidden h-16 w-16 object-contain group-hover:block"
                />
              </BentoCard>
            </div>
          </div>
        </div>
      </LandingSection>

      <LandingSection id="taxas" className="mt-section">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:justify-between">
          <div data-reveal className="mx-auto max-w-[390px] text-center lg:mx-0 lg:text-left">
            <h2 className="text-[38px] font-medium leading-[1.15] tracking-[-1.9px]">
              Simule uma doação
              <br />e veja quanto você recebe
            </h2>
            <p className="mt-3 text-[18px] leading-[29px] tracking-[-0.9px] text-ink/40">
              Informe o valor da doação para ver a taxa e o valor líquido em
              tempo real.
            </p>
          </div>
          <div data-reveal className="lg:w-[730px] lg:shrink-0">
            <div className="rounded-[24px] bg-surface p-6 lg:flex lg:aspect-[730/526] lg:items-center lg:justify-center">
              <div className="mx-auto w-full max-w-[420px]">
                <label
                  htmlFor="gross-amount"
                  className="text-[14px] font-medium tracking-[-0.7px] text-ink/40"
                >
                  Valor da doação
                </label>
                <div className="mt-2 flex h-14 items-center gap-2 rounded-full bg-card pl-6 pr-2 ring-1 ring-transparent focus-within:ring-ink/20">
                  <span className="shrink-0 text-[15.3px] font-medium text-muted">
                    R$
                  </span>
                  <input
                    id="gross-amount"
                    type="text"
                    inputMode="numeric"
                    value={maskCurrencyInput(String(amountCents)) || "0,00"}
                    onChange={(event) => {
                      setAmountCents(
                        parseCurrencyToCents(
                          maskCurrencyInput(event.target.value),
                        ),
                      );
                    }}
                    onFocus={(event) => event.target.select()}
                    className="min-w-0 flex-1 bg-transparent text-[15.3px] font-medium text-ink outline-none"
                  />
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {SUGGESTED_AMOUNTS.map((cents) => (
                    <button
                      key={cents}
                      type="button"
                      onClick={() => setAmountCents(cents)}
                      className={`h-9 cursor-pointer rounded-full px-4 text-[13.3px] font-medium transition-colors ${
                        amountCents === cents
                          ? "bg-inverse text-on-inverse"
                          : "bg-card text-ink hover:bg-card/60"
                      }`}
                    >
                      {formatCentsBRLCompact(cents)}
                    </button>
                  ))}
                </div>

                <div className="mt-4 rounded-[24px] bg-card px-6 py-5">
                  <div className="flex items-center justify-between text-[15.3px] tracking-[-0.8px]">
                    <span className="text-ink/40">Valor da doação</span>
                    <span className="font-medium">
                      {formatCentsBRL(amountCents)}
                    </span>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-[15.3px] tracking-[-0.8px]">
                    <span className="text-ink/40">Taxa ({feePercent}%)</span>
                    <span className="font-medium">
                      - {formatCentsBRL(feeCents)}
                    </span>
                  </div>
                  <div className="my-4 h-px bg-ink/10" />
                  <div className="flex items-center justify-between">
                    <span className="text-[16px] font-medium tracking-[-0.8px]">
                      Você recebe
                    </span>
                    <span className="text-[20px] font-semibold tracking-[-1px]">
                      {formatCentsBRL(netCents)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </LandingSection>

      <LandingSection id="como-funciona" className="mt-[128px]">
        <SectionHeading
          title="Como funciona"
          description="Três passos para começar a receber doações na sua live."
        />

        <div className="mt-[58px] flex flex-col items-center gap-10 text-center lg:mx-auto lg:max-w-[1110px] lg:flex-row lg:items-start lg:justify-between">
          {startSteps.map((step) => (
            <div
              key={step.title}
              data-reveal
              className="flex flex-col items-center lg:w-[255px]"
            >
              <div className="flex h-12 items-center justify-center">
                {step.illustration}
              </div>
              <p className="mt-[29px] text-[20px] font-medium tracking-[-1px]">
                {step.title}
              </p>
              <p className="mt-2 text-[16px] font-medium leading-[20px] tracking-[-0.8px] text-ink/40">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </LandingSection>

      <LandingSection id="perguntas" className="mt-[200px]">
        <div className="mx-auto w-full max-w-[760px]">
          <SectionHeading
            title="Perguntas frequentes"
            description="Tire suas dúvidas sobre a LinkPix."
          />

          <div className="mt-10 flex flex-col divide-y divide-ink/10">
            {faqItems.map((item) => (
              <details key={item.question} data-reveal className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[18px] font-medium tracking-[-0.8px] [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <span className="text-[20px] font-light text-ink/40 transition-transform duration-200 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="pt-3 text-[16px] font-medium leading-[23px] tracking-[-0.7px] text-ink/40">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </LandingSection>

      <section data-reveal className="mt-section px-6 pb-section text-center">
        <div className="mx-auto flex items-center justify-center gap-3">
          <img
            src="/brand/icon.svg"
            alt=""
            aria-hidden="true"
            className="h-16 w-auto"
          />
          <span className="text-[32px] font-extrabold tracking-tight">
            LinkPix
          </span>
        </div>
        <h2 className="mt-14 text-[56px] font-medium leading-[1.05] tracking-[-2.8px]">
          Monetize o que você já cria.
        </h2>
        <p className="mt-3 text-[20px] font-normal tracking-[-1px] text-ink/40">
          Pix instantâneo, alertas na live e mensagens narradas por IA.
        </p>
        <UsernameForm pageBase={loaderData.pageBase} />
      </section>
    </PublicPageShell>
  );
}
