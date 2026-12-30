import { QueueRow } from "~/components/queue/QueueRow";
import { useConfirmRemove } from "~/components/queue/useConfirmRemove";
import { EmptyState } from "~/components/ui/EmptyState";
import { useNow } from "~/hooks/useNow";
import type { OverlayDonationEntity } from "~/types/queue";

interface QueueListProps {
  queue: OverlayDonationEntity[];
  token: string | null;
}

export function QueueList({ queue, token }: QueueListProps) {
  const now = useNow();
  const { confirm, removing, handleConfirmClick, handleRemove, resetConfirm } =
    useConfirmRemove(queue, token);

  if (queue.length === 0) {
    return (
      <EmptyState
        title="Fila vazia"
        description="Nenhuma doação aguardando exibição."
      />
    );
  }

  return (
    <ul className="divide-y divide-ink/10">
      {queue.map((donation, index) => (
        <QueueRow
          key={
            donation.id != null
              ? `${donation.id}-${index}`
              : `fila-${index}`
          }
          donation={donation}
          index={index}
          isConfirming={confirm?.index === index}
          removing={removing}
          onConfirmClick={handleConfirmClick}
          onRemove={handleRemove}
          onCancel={resetConfirm}
          now={now}
        />
      ))}
    </ul>
  );
}
