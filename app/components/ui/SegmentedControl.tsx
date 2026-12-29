import { Tabs } from "@base-ui/react/tabs";
import { cn } from "~/util/cn";

interface SegmentedOption<T extends string> {
  value: T;
  label: string;
}

const SIZES = {
  sm: { container: "", button: "px-3 h-8 text-[11px] font-extrabold" },
  md: { container: "", button: "px-3.5 h-9 text-xs font-bold" },
} as const;

interface SegmentedControlProps<T extends string> {
  options: readonly SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  label: string;
  size?: keyof typeof SIZES;
  fullWidth?: boolean;
}

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  label,
  size = "md",
  fullWidth = false,
}: SegmentedControlProps<T>) {
  return (
    <Tabs.Root
      value={value}
      onValueChange={(next) => onChange(next as T)}
      className={fullWidth ? "w-full" : undefined}
    >
      <Tabs.List
        aria-label={label}
        className={cn(
          "relative items-center gap-1 rounded-full border border-ink/10 bg-card p-1",
          fullWidth ? "flex w-full" : "inline-flex",
        )}
      >
        <Tabs.Indicator className="pointer-events-none absolute top-1 bottom-1 left-[var(--active-tab-left)] w-[var(--active-tab-width)] rounded-full bg-inverse shadow-xs transition-[left,width] duration-200 ease-out motion-reduce:transition-none" />
        {options.map((opt) => (
          <Tabs.Tab
            key={opt.value}
            value={opt.value}
            className={cn(
              "relative z-10 rounded-full outline-none transition-colors duration-150 cursor-pointer focus-visible:ring-2 focus-visible:ring-ink/20",
              SIZES[size].button,
              fullWidth && "flex-1",
              "text-ink/50 hover:text-ink",
              "data-active:text-on-inverse data-active:hover:text-on-inverse",
            )}
          >
            {opt.label}
          </Tabs.Tab>
        ))}
      </Tabs.List>
    </Tabs.Root>
  );
}
