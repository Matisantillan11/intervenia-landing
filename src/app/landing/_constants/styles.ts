export const FOCUS_RING =
  "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const BUTTON_BASE =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 text-sm font-medium transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100";

export const BUTTON_PRIMARY = `${BUTTON_BASE} bg-primary text-primary-foreground hover:bg-primary-hover ${FOCUS_RING}`;

export const BUTTON_SECONDARY = `${BUTTON_BASE} border border-input bg-surface text-foreground hover:border-gray-400 hover:bg-subtle ${FOCUS_RING}`;

export const H2 =
  "text-[clamp(1.875rem,4.5vw,3rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-balance";

/** The serif italic accent inside display headings. */
export const ACCENT = "font-serif font-normal tracking-[-0.01em] italic";

export const H3 = "text-lg font-semibold tracking-[-0.01em]";

export const LEAD = "text-lg leading-relaxed text-pretty text-muted-foreground";

export const CONTAINER = "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8";

export const CARD = "rounded-2xl border border-border bg-surface shadow-card";
