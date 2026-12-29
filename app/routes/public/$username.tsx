import { useLoaderData, useParams } from "react-router";
import type { Route } from "./+types/$username";
import {
  createDonation,
  createVoiceDonation,
  getStreamerByUsername,
  listVoices,
} from "~/api/modules/public-donations";
import { pageTitle } from "~/util/page-title";
import { normalizeUsername } from "~/util/username";
import { UnifiedDonationCard } from "~/components/donate/UnifiedDonationCard";
import { DonationFooter } from "~/components/donate/DonationFooter";
import { ToastProvider } from "~/contexts/ToastProvider";
import type { DonationRequest } from "~/validators/donation-validator";

export function meta({ loaderData }: Route.MetaArgs) {
  return [
    {
      title: pageTitle(
        loaderData?.streamer
          ? `Doar para ${loaderData.streamer.name}`
          : "Página não encontrada",
      ),
    },
  ];
}

export async function loader({ params }: Route.LoaderArgs) {
  const username = normalizeUsername(params.username);
  const [streamer, voices] = await Promise.all([
    username ? getStreamerByUsername(username) : null,
    listVoices(),
  ]);
  if (!streamer) {
    throw new Response("Página não encontrada", { status: 404 });
  }
  return { streamer, voices };
}

export default function DonationPage() {
  const { streamer, voices } = useLoaderData<typeof loader>();
  const { username } = useParams();

  async function handleCreateDonation(values: DonationRequest) {
    const safeUsername = normalizeUsername(username);
    if (!safeUsername) throw new Error("Streamer inválido.");
    if (values.mode === "voice") {
      if (!values.audio) {
        throw new Error("Grave uma mensagem de voz antes de enviar.");
      }
      return createVoiceDonation(
        {
          name: values.name,
          amount: values.amount,
          audio: values.audio,
        },
        safeUsername,
      );
    }
    return createDonation(
      {
        name: values.name,
        message: values.message,
        amount: values.amount,
        voiceId: values.voiceId,
      },
      safeUsername,
    );
  }

  return (
    <ToastProvider>
      <main className="flex flex-1 items-center justify-center px-4 py-6 sm:py-10">
        <div className="w-full max-w-md flex flex-col gap-5 animate-fade-in">
          <UnifiedDonationCard
            profile={streamer}
            voices={voices}
            onCreateDonation={handleCreateDonation}
          />

          <DonationFooter />
        </div>
      </main>
    </ToastProvider>
  );
}
