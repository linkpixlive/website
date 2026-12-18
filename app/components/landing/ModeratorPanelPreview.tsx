import { Icon } from "~/components/ui/Icon";
import { useHoverQueue } from "~/hooks/useHoverQueue";

const MESSAGES = [
  { name: "Maria", message: "Bom dia, streamer!", outcome: "approved" },
  { name: "Bot", message: "compre seguidores agora", outcome: "hidden" },
  { name: "Ana", message: "Joga mais uma!", outcome: "approved" },
] as const;

const MODERATORS = ["L", "P", "A"];
const ROW_STRIDE = 28;

interface ModeratorPanelPreviewProps {
  hovering: boolean;
}

export function ModeratorPanelPreview({
  hovering,
}: ModeratorPanelPreviewProps) {
  const { rows, sliding, handleTransitionEnd } = useHoverQueue(
    MESSAGES,
    hovering,
  );

  return (
    <div
      aria-hidden="true"
      className="absolute left-[28px] top-[40px] w-[240px]"
    >
      <div className="flex items-center gap-2">
        <div className="flex -space-x-1.5">
          {MODERATORS.map((initial, index) => (
            <span
              key={initial}
              className={`flex h-5 w-5 items-center justify-center rounded-full border-2 border-surface text-[8px] font-bold ${
                index === 0 ? "bg-ink text-highlight" : "bg-card text-ink/60"
              }`}
            >
              {initial}
            </span>
          ))}
        </div>
        <p className="text-[9px] font-bold text-ink/60">3 moderadores</p>
        <Icon
          name="add-circle"
          size={14}
          strokeWidth={2}
          className="ml-auto text-ink/40"
        />
      </div>

      <div className="mt-1 h-[82px] overflow-hidden">
        <div
          className={`flex flex-col gap-0.5 ${
            sliding ? "transition-transform duration-500 ease-out" : ""
          }`}
          style={{
            transform: sliding
              ? `translateY(-${ROW_STRIDE}px)`
              : "translateY(0)",
          }}
          onTransitionEnd={handleTransitionEnd}
        >
          {rows.map(({ index, item, position }) => {
            if (index < 0) {
              return <div key={`empty-${index}`} className="h-[26px]" />;
            }

            const isFocus = position === 1;
            const isPassed = position === 0;
            const approved = item.outcome === "approved";

            return (
              <div
                key={`${item.name}-${index}`}
                className={`flex h-[26px] items-center gap-1.5 rounded-[8px] border px-2 ${
                  isFocus
                    ? "border-ink/40 bg-card transition-all duration-300"
                    : isPassed
                      ? `delay-500 duration-[1200ms] opacity-0 transition-opacity ${
                          approved
                            ? "border-success-solid/50 bg-success-solid/10"
                            : "border-error-solid/50 bg-error-solid/10"
                        }`
                      : "border-transparent bg-card opacity-100 transition-all duration-300"
                }`}
              >
                <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-ink/5 text-[7px] font-bold text-ink/60">
                  {item.name.charAt(0)}
                </span>
                <p
                  className={`min-w-0 flex-1 truncate text-[9px] ${
                    isPassed && !approved ? "line-through" : ""
                  }`}
                >
                  <span className="font-bold text-ink">{item.name}</span>{" "}
                  <span className="font-medium text-ink/50">{item.message}</span>
                </p>
                {isFocus && (
                  <>
                    <Icon
                      name="check-circle"
                      size={12}
                      strokeWidth={2}
                      className="shrink-0 text-ink"
                    />
                    <Icon
                      name="close-circle"
                      size={12}
                      strokeWidth={2}
                      className="shrink-0 text-ink/30"
                    />
                  </>
                )}
                {isPassed && (
                  <Icon
                    name={approved ? "check-circle" : "close-circle"}
                    size={16}
                    strokeWidth={2}
                    className={`shrink-0 ${
                      approved ? "text-success-solid" : "text-error-solid"
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
