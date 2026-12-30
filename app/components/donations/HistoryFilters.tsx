import { useState } from "react";
import { useSearchParams } from "react-router";
import { FilterSearchField } from "~/components/history/FilterSearchField";
import { FilterShell } from "~/components/ui/FilterShell";
import { SegmentedControl } from "~/components/ui/SegmentedControl";
import { SelectField } from "~/components/ui/SelectField";
import { DEFAULT_HISTORY_DAYS } from "~/util/history-filters";
import { setParamOrDelete, updateParams } from "~/util/search-params";

const statusOptions = [
  { value: "all", label: "Todos" },
  { value: "paid", label: "Não exibidos" },
  { value: "displayed", label: "Exibidos" },
] as const;

type StatusValue = (typeof statusOptions)[number]["value"];

interface HistoryFiltersProps {
  view: "history" | "queue";
  onViewChange: (view: "history" | "queue") => void;
  queueCount: number;
}

const daysOptions = [
  { value: "today", label: "Hoje" },
  { value: "7", label: "Últimos 7 dias" },
  { value: "15", label: "Últimos 15 dias" },
  { value: "30", label: "Últimos 30 dias" },
];

const searchByOptions = [
  { value: "name", label: "Nome" },
  { value: "message", label: "Mensagem" },
];

export function HistoryFilters({
  view,
  onViewChange,
  queueCount,
}: HistoryFiltersProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isOpen, setIsOpen] = useState(false);

  const status = (searchParams.get("status") || "all") as StatusValue;
  const days = searchParams.get("days") || DEFAULT_HISTORY_DAYS;
  const searchBy = searchParams.get("searchBy") || "name";
  const searchParam = searchParams.get("search") || "";
  const isQueue = view === "queue";

  const options = [
    ...statusOptions,
    {
      value: "queue" as const,
      label: queueCount > 0 ? `Fila (${queueCount})` : "Fila",
    },
  ];

  const handleStatusChange = (value: StatusValue | "queue") => {
    if (value === "queue") {
      onViewChange("queue");
      return;
    }
    onViewChange("history");
    updateParams(searchParams, setSearchParams, (params) => {
      setParamOrDelete(params, "status", value, "all");
    });
  };

  const handleDaysChange = (value: string) => {
    updateParams(searchParams, setSearchParams, (params) => {
      setParamOrDelete(params, "days", value, DEFAULT_HISTORY_DAYS);
    });
  };

  const handleSearchByChange = (value: string) => {
    updateParams(searchParams, setSearchParams, (params) => {
      params.set("searchBy", value);
    });
  };

  const handleSearchCommit = (trimmed: string) => {
    updateParams(searchParams, setSearchParams, (params) => {
      if (trimmed.length >= 2) {
        params.set("search", trimmed);
        params.set("searchBy", searchBy);
      } else {
        params.delete("search");
      }
    });
  };

  const handleClearFilters = () => {
    updateParams(searchParams, setSearchParams, (params) => {
      params.delete("status");
      params.delete("days");
      params.delete("search");
      params.delete("searchBy");
    });
  };

  const daysParam = searchParams.get("days");
  const hasActiveFilters =
    searchParams.has("status") ||
    (daysParam !== null && daysParam !== DEFAULT_HISTORY_DAYS) ||
    searchParams.has("search");

  return (
    <FilterShell
      hasActiveFilters={!isQueue && hasActiveFilters}
      onClearFilters={handleClearFilters}
      isOpen={isOpen}
      onToggleOpen={() => setIsOpen(!isOpen)}
    >
      <div className="flex flex-col gap-1.5">
        <span
          id="history-status-label"
          className="text-[13px] font-medium text-ink/50"
        >
          Status
        </span>
        <SegmentedControl
          options={options}
          value={
            isQueue
              ? "queue"
              : statusOptions.some((o) => o.value === status)
                ? status
                : "all"
          }
          onChange={handleStatusChange}
          label="Status"
          size="sm"
        />
      </div>

      {!isQueue && (
        <>
          <div className="w-full sm:w-44">
            <SelectField
              label="Período"
              options={daysOptions}
              value={days}
              onChange={handleDaysChange}
            />
          </div>

          <div className="w-full sm:w-80 sm:flex-none">
            <FilterSearchField
              label="Buscar"
              options={searchByOptions}
              value={searchBy}
              onValueChange={handleSearchByChange}
              searchValue={searchParam}
              onSearchCommit={handleSearchCommit}
              placeholder={
                searchBy === "message"
                  ? "Buscar na mensagem (mín. 2 letras)"
                  : "Buscar por nome (mín. 2 letras)"
              }
            />
          </div>
        </>
      )}
    </FilterShell>
  );
}
