import { useState } from "react";
import { Popover } from "@base-ui/react/popover";
import { Button } from "~/components/ui/Button";
import { Icon } from "~/components/ui/Icon";
import type { OverlayDonationEntity } from "~/types/queue";
import { popupClasses } from "~/components/ui/header-styles";
import { useNow } from "~/hooks/useNow";
import { QueueRow } from "./QueueRow";
import { useConfirmRemove } from "./useConfirmRemove";

interface DonationQueuePopoverProps {
  queue: OverlayDonationEntity[];
  token: string | null;
  quiet?: boolean;
  isPaused?: boolean;
}

export function DonationQueuePopover({
  queue,
  token,
  quiet = false,
  isPaused = false,
}: DonationQueuePopoverProps) {
  const [open, setOpen] = useState(false);
  const now = useNow();
  const { confirm, removing, handleConfirmClick, handleRemove, resetConfirm } =
    useConfirmRemove(queue, token);

  const pendingCount = queue.length;

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (!nextOpen) resetConfirm();
  };

  return (
    <Popover.Root open={open} onOpenChange={handleOpenChange}>
      <Popover.Trigger
          render={
            quiet ? (
              <button
                type="button"
                className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-ink/50 transition-colors outline-none hover:text-ink focus-visible:ring-2 focus-visible:ring-ink/20"
              >
                <Icon name="list" size={16} strokeWidth={2} />
                Ver fila{pendingCount > 0 ? ` (${pendingCount})` : ""}
              </button>
            ) : (
              <Button variant="secondary" size="sm">
                <Icon name="list" size={16} strokeWidth={2} />
                Ver fila {pendingCount > 0 ? `(${pendingCount})` : ""}
              </Button>
            )
          }
        />
        <Popover.Portal>
          <Popover.Positioner
            align="end"
            side="bottom"
            sideOffset={8}
            className="z-50"
          >
            <Popover.Popup
              className={`w-[380px] max-w-[92vw] p-4 max-h-[70vh] overflow-y-auto scrollbar-thin ${popupClasses}`}
            >
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <h3 className="text-[11px] font-extrabold tracking-wider text-muted uppercase">
                    Fila de exibição
                  </h3>
                  {queue.length > 0 && (
                    <span className="rounded-full bg-ink/5 px-2 py-0.5 text-[11px] font-extrabold text-ink/50">
                      {queue.length}
                    </span>
                  )}
                  {isPaused && (
                    <span className="rounded-full bg-highlight/15 px-2 py-0.5 text-[11px] font-extrabold text-ink">
                      Pausada
                    </span>
                  )}
                </div>
                <Popover.Close
                  render={
                    <button
                      type="button"
                      className="rounded-full p-1 text-muted hover:bg-ink/5 hover:text-ink transition-colors outline-none"
                    >
                      <Icon name="close-circle" size={18} strokeWidth={2} />
                    </button>
                  }
                />
              </div>

              {queue.length === 0 ? (
                <div className="py-6 text-center">
                  <p className="text-sm font-bold text-ink">Fila vazia</p>
                  <p className="text-xs font-medium text-ink/50 mt-1">
                    Nenhuma doação aguardando exibição.
                  </p>
                </div>
              ) : (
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
              )}
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
    </Popover.Root>
  );
}
