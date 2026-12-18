import { Icon } from "~/components/ui/Icon";
import { useHoverQueue } from "~/hooks/useHoverQueue";

const SONGS = [
  { title: "Midnight City", subtitle: "M83" },
  { title: "Levitating", subtitle: "Pedida por Pedro" },
  { title: "Blinding Lights", subtitle: "Pedida por Ana" },
];

const WAVEFORM = [6, 10, 4, 12, 8, 11, 5];
const ROW_STRIDE = 36;

interface SongQueuePreviewProps {
  hovering: boolean;
}

export function SongQueuePreview({ hovering }: SongQueuePreviewProps) {
  const { rows, sliding, handleTransitionEnd } = useHoverQueue(SONGS, hovering);

  return (
    <div
      aria-hidden="true"
      className="absolute left-[28px] top-[40px] w-[240px]"
    >
      <div className="h-[106px] overflow-hidden">
        <div
          className={`flex flex-col gap-0.5 ${
            sliding ? "transition-transform duration-500 ease-out" : ""
          }`}
          style={{
            transform: sliding ? `translateY(-${ROW_STRIDE}px)` : "translateY(0)",
          }}
          onTransitionEnd={handleTransitionEnd}
        >
          {rows.map(({ index, item: song, position }) => {
            const isActive = position === 1;
            const isPassed = position === 0;

            return (
              <div
                key={`${song.title}-${index}`}
                className={`flex h-[34px] items-center gap-2 rounded-[9px] border bg-card px-2 transition-opacity duration-300 ${
                  isActive ? "border-ink/40" : "border-transparent"
                } ${isPassed ? "opacity-40" : "opacity-100"}`}
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] ${
                    isActive ? "bg-ink" : "bg-ink/5"
                  }`}
                >
                  <Icon
                    name={isActive ? (hovering ? "pause" : "play") : "list"}
                    size={11}
                    strokeWidth={2.4}
                    className={isActive ? "text-highlight" : "text-ink/30"}
                  />
                </span>
                <div className="min-w-0 flex-1">
                  <p
                    className={`truncate text-[9px] leading-tight ${
                      isActive
                        ? "font-bold text-ink"
                        : "font-semibold text-ink/60"
                    }`}
                  >
                    {song.title}
                  </p>
                  <p className="truncate text-[8px] font-medium leading-tight text-ink/40">
                    {song.subtitle}
                  </p>
                </div>
                {isActive && (
                  <span className="flex h-3 items-end gap-[2px]">
                    {WAVEFORM.map((height, barIndex) => (
                      <span
                        key={barIndex}
                        className={`w-[2px] origin-bottom rounded-full bg-ink ${
                          hovering ? "animate-equalizer" : ""
                        }`}
                        style={{
                          height,
                          animationDelay: `${barIndex * -0.12}s`,
                        }}
                      />
                    ))}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
