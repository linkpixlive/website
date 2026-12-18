import type { OverlayDonationEntity } from "~/types/queue";
import { formatBRLReais } from "~/util/currency";

interface DonationAlertCardProps {
  donation: OverlayDonationEntity;
}

export function DonationAlertCard({ donation }: DonationAlertCardProps) {
  const { name, amount, message } = donation;

  return (
    <div className="animate-scale-in relative flex w-full items-center gap-[4cqw] rounded-r-[2cqw] bg-card py-[4cqw] pl-[6cqw] pr-[5cqw] ring-1 ring-ink/10">

      <span className="absolute inset-y-0 left-0 w-[1.5cqw] bg-success-solid" aria-hidden="true" />

      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-[1cqw] text-[3.75cqw] font-extrabold leading-tight text-ink">
          <span className="truncate">{name}</span>
          <span className="shrink-0">enviou</span>
          <span className="shrink-0 whitespace-nowrap">
            {formatBRLReais(amount)}
          </span>
        </p>
        {message && (
          <p className="mt-[1.5cqw] text-[3.75cqw] font-medium leading-snug text-ink/55 line-clamp-2 break-words">
            {message}
          </p>
        )}
      </div>

      <img
        src="/brand/icon.svg"
        alt=""
        aria-hidden="true"
        className="h-[9cqw] w-auto shrink-0"
      />
    </div>
  );
}
