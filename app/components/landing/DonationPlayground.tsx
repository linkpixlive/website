import { useRef, useState } from "react";
import { DonationAlertCard } from "~/components/overlay/DonationAlertCard";
import type { OverlayDonationEntity } from "~/types/queue";
import { formatCentsBRL } from "~/util/currency";

const AMOUNTS_CENTS = [1000, 2500, 5000];

let audioContext: AudioContext | null = null;

// Bipe curto de aviso; sem arquivo de áudio, só o Web Audio.
function playNotificationSound() {
  const context = (audioContext ??= new AudioContext());
  if (context.state === "suspended") void context.resume();

  const start = context.currentTime;
  [988, 1319].forEach((frequency, index) => {
    const at = start + index * 0.09;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(0.12, at + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.14);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start(at);
    oscillator.stop(at + 0.15);
  });
}

interface DonationPlaygroundProps {
  className?: string;
}

export function DonationPlayground({
  className = "",
}: DonationPlaygroundProps) {
  const [name, setName] = useState("Maria");
  const [message, setMessage] = useState("Mandando energia pra live!");
  const [amountCents, setAmountCents] = useState(2500);
  const [clicks, setClicks] = useState(0);
  const [echoes, setEchoes] = useState<
    { id: number; donation: OverlayDonationEntity }[]
  >([]);
  const nextEchoId = useRef(0);

  const donation: OverlayDonationEntity = {
    id: "preview",
    name: name.trim() || "Anônimo",
    amount: amountCents / 100,
    message: message.trim() || null,
    audioUrl: null,
    messageType: null,
    createdAt: "",
  };

  return (
    <div
      className={`flex w-full flex-col items-center gap-4 md:flex-row md:justify-center md:gap-8 lg:flex-col lg:gap-5 ${className}`}
    >
      <div className="@container relative w-full max-w-[min(340px,92%)] lg:max-w-[min(320px,80%)]">
        {echoes.map((echo, index) => (
          <div
            key={echo.id}
            aria-hidden="true"
            className="animate-echo-out absolute inset-x-0 top-0"
            style={{
              transform: `translateY(${-(index + 1) * 5}px) scale(${1 - (index + 1) * 0.025})`,
              opacity: 0.6 - index * 0.15,
            }}
            onAnimationEnd={(event) => {
              if (event.target !== event.currentTarget) return;
              setEchoes((current) =>
                current.filter((item) => item.id !== echo.id),
              );
            }}
          >
            <DonationAlertCard donation={echo.donation} />
          </div>
        ))}
        <div className="relative">
          <DonationAlertCard key={clicks} donation={donation} />
        </div>
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          playNotificationSound();
          setClicks((count) => count + 1);
          const id = nextEchoId.current++;
          setEchoes((current) =>
            [{ id, donation }, ...current].slice(0, 3),
          );
        }}
        className="w-full max-w-[min(320px,90%)] rounded-[20px] border border-ink/10 bg-card p-4 lg:max-w-[min(290px,70%)]"
      >
        <label
          htmlFor="donation-name"
          className="text-[10px] font-semibold uppercase tracking-[0.08em] text-ink/40"
        >
          Nome
        </label>
        <input
          id="donation-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          maxLength={24}
          className="mt-1 h-8 w-full rounded-full border border-ink/10 bg-transparent px-3 text-[11px] font-medium text-ink outline-none focus:border-ink/30"
        />

        <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.08em] text-ink/40">
          Valor
        </p>
        <div className="mt-1 flex flex-wrap gap-1.5">
          {AMOUNTS_CENTS.map((cents) => (
            <button
              key={cents}
              type="button"
              onClick={() => setAmountCents(cents)}
              className={`h-7 cursor-pointer rounded-full px-3 text-[10px] font-semibold transition-colors ${
                amountCents === cents
                  ? "bg-inverse text-on-inverse"
                  : "bg-ink/5 text-ink/60 hover:bg-ink/10"
              }`}
            >
              {formatCentsBRL(cents)}
            </button>
          ))}
        </div>

        <label
          htmlFor="donation-message"
          className="mt-3 block text-[10px] font-semibold uppercase tracking-[0.08em] text-ink/40"
        >
          Mensagem
        </label>
        <input
          id="donation-message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          maxLength={60}
          className="mt-1 h-8 w-full rounded-full border border-ink/10 bg-transparent px-3 text-[11px] font-medium text-ink outline-none focus:border-ink/30"
        />

        <button
          type="submit"
          className="mt-3 flex h-8 w-full cursor-pointer items-center justify-center rounded-full bg-inverse text-[11px] font-semibold text-on-inverse"
        >
          Simular doação
        </button>
      </form>
    </div>
  );
}
