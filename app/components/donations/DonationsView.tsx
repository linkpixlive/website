import { useMemo, useState } from "react";
import { useNavigation } from "react-router";
import type { PaginatedResponse } from "~/api/http/types";
import {
  type DonationHistory,
} from "~/api/modules/dashboard";
import { HistoryFilters } from "~/components/donations/HistoryFilters";
import { DonationLedger } from "~/components/donations/DonationLedger";
import { QueueControls } from "~/components/donations/QueueControls";
import { QueueList } from "~/components/donations/QueueList";
import { PageHeader } from "~/components/dashboard/PageHeader";
import { useDonationsPage } from "~/components/queue/useDonationsPage";
import { Button } from "~/components/ui/Button";
import { Icon } from "~/components/ui/Icon";
import { Pagination } from "~/components/ui/Pagination";
import { SegmentedControl } from "~/components/ui/SegmentedControl";
import { usePageParam } from "~/hooks/usePageParam";
import { DEFAULT_HISTORY_DAYS } from "~/util/history-filters";

interface DonationsViewData {
  token: string | null;
  history: PaginatedResponse<DonationHistory>;
  page: number;
  totalPages: number;
}

interface DonationsViewProps {
  loaderData: DonationsViewData;
  liveEnabled?: boolean;
  initialView?: "history" | "queue";
}

export function DonationsView({
  loaderData,
  liveEnabled = true,
  initialView = "history",
}: DonationsViewProps) {
  const { token, history, page, totalPages } = loaderData;
  const [view, setView] = useState<"history" | "queue">(initialView);
  const { searchParams, handlePageChange } = usePageParam();
  const navigation = useNavigation();
  const filters = {
    status: searchParams.get("status") || undefined,
    days: searchParams.get("days") || DEFAULT_HISTORY_DAYS,
    search: searchParams.get("search") || undefined,
    searchBy: searchParams.get("searchBy") || undefined,
  };
  const {
    queue,
    isPaused,
    liveItems,
    liveTotal,
    actionLoading,
    replayLoading,
    handleTogglePause,
    handleSkip,
    handleClear,
    handleTest,
    handleReplay,
  } = useDonationsPage({ token, history, page, filters, enabled: liveEnabled });

  const loadingData = navigation.state === "loading";
  const displayItems = liveItems;
  const displayTotal = liveTotal;

  const current =
    queue.find((d) => d.isCurrent) ?? (queue.length > 0 ? queue[0] : null);
  const currentId = current?.id ?? null;
  const queuedIds = useMemo(
    () => new Set(queue.filter((d) => !d.isTest).map((d) => d.id)),
    [queue],
  );

  const displayItemsWithCurrent = useMemo(() => {
    if (!current || current.isTest) return displayItems;
    if (displayItems.some((d) => d.id === current.id)) return displayItems;
    const synthesized: DonationHistory = {
      id: current.id,
      name: current.name,
      amount: current.amount,
      message: current.message,
      messageType: (current.messageType as "audio" | "text" | null) ?? null,
      status: "paid",
      voiceUrl: current.audioUrl,
      approvedAt: current.createdAt,
    };
    return [synthesized, ...displayItems];
  }, [current, displayItems]);

  const handleOpenPopup = () => {
    window.open(
      "/fila/popout",
      "queue_popup",
      "width=1024,height=800,resizable=yes,scrollbars=yes",
    );
  };

  const viewOptions = [
    {
      value: "history" as const,
      label: displayTotal > 0 ? `Histórico (${displayTotal})` : "Histórico",
    },
    {
      value: "queue" as const,
      label: queue.length > 0 ? `Fila (${queue.length})` : "Fila",
    },
  ];

  return (
    <div>
      <PageHeader
        title="Doações"
        subtitle="Acompanhe e gerencie suas doações."
        actions={
          <>
            <Button
              variant="secondary"
              size="sm"
              onClick={handleTest}
              loading={actionLoading.test}
            >
              <Icon name="test-tube" size={16} strokeWidth={2} />
              Testar alerta
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={handleTogglePause}
              loading={actionLoading.togglePause}
            >
              <Icon
                name={isPaused ? "play" : "pause"}
                size={16}
                strokeWidth={2}
              />
              {isPaused ? "Retomar fila" : "Pausar fila"}
            </Button>
            <Button variant="secondary" size="sm" onClick={handleOpenPopup}>
              <Icon name="square-arrow-right-up" size={16} strokeWidth={2} />
              Abrir popup
            </Button>
          </>
        }
      />

      {isPaused && (
        <div
          role="status"
          aria-live="polite"
          className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-highlight/50 bg-highlight/15 px-4 py-3 animate-slide-down"
        >
          <Icon
            name="pause"
            size={18}
            strokeWidth={2.2}
            className="shrink-0 text-ink"
          />
          <p className="min-w-0 flex-1 text-[13px] font-bold text-ink">
            Fila pausada — os alertas não estão sendo exibidos na live.
          </p>
          <Button
            variant="secondary"
            size="sm"
            onClick={handleTogglePause}
            loading={actionLoading.togglePause}
          >
            <Icon name="play" size={16} strokeWidth={2} />
            Retomar fila
          </Button>
        </div>
      )}

      <section
        aria-label={
          view === "queue" ? "Fila de exibição" : "Histórico de doações"
        }
        className="mt-8 border-t border-ink/10 pt-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 min-h-[40px]">
          <SegmentedControl
            options={viewOptions}
            value={view}
            onChange={setView}
            label="Visualização das doações"
          />

          {view === "queue" && queue.length > 0 && (
            <QueueControls
              skipLoading={actionLoading.skip}
              clearLoading={actionLoading.clear}
              onSkip={handleSkip}
              onClear={handleClear}
            />
          )}
        </div>

        {view === "queue" ? (
          <div className="mt-4">
            <QueueList queue={queue} token={token} />
          </div>
        ) : (
          <>
            <div className="mt-4">
              <HistoryFilters />
            </div>

            <div className="mt-4">
              <DonationLedger
                items={displayItemsWithCurrent}
                loading={loadingData}
                onReplay={handleReplay}
                replayLoading={replayLoading}
                currentId={currentId}
                queuedIds={queuedIds}
                token={token}
              />
            </div>

            <Pagination
              page={page}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </section>
    </div>
  );
}
