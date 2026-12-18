/** Shared style for the round header action buttons (theme, notifications). */
export const roundButtonClasses =
  "relative grid h-10 w-10 shrink-0 place-items-center rounded-full bg-card border border-ink/10 shadow-xs text-muted transition-colors duration-150 hover:bg-ink/5 hover:text-ink cursor-pointer outline-none active:scale-95";

/** Shared popup animation for anchored header menus (matches DatePicker). */
export const popupClasses =
  "origin-[var(--transform-origin)] rounded-[20px] bg-card border border-ink/10 shadow-pop outline-none transition-[opacity,scale] duration-150 ease-out data-starting-style:opacity-0 data-starting-style:scale-[0.96] data-ending-style:opacity-0 data-ending-style:scale-[0.96]";

/** Shared row style for menu items inside header popups. */
export const menuRowClasses =
  "flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-semibold text-ink/60 outline-none transition-colors duration-150 data-[highlighted]:bg-ink/5 data-[highlighted]:text-ink";

/** Destructive menu row (e.g. logout). Own color token — appending text-error
 *  to menuRowClasses loses to text-ink/60 in the cascade. */
export const menuRowDangerClasses =
  "flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-error-solid outline-none transition-colors duration-150 data-[highlighted]:bg-error-solid/10";
