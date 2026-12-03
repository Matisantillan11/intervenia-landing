import type { ReactNode } from "react";

export type SectionProps = {
  id: string;
  title: string;
  lead?: string;
  /** Centered header (default) or left-aligned beside wide content. */
  align?: "center" | "start";
  /** Band styling, e.g. the subtle background. */
  className?: string;
  children: ReactNode;
};
