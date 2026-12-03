import { CONTAINER, H2, LEAD } from "~/app/landing/_constants/styles";
import { cn } from "~/utils/cn";
import type { SectionProps } from "./types";

export default function Section({
  id,
  title,
  lead,
  align = "center",
  className,
  children,
}: SectionProps) {
  const centered = align === "center";
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn("py-20 md:py-28", className)}
    >
      <div
        data-reveal
        className={cn(
          CONTAINER,
          "flex flex-col gap-4",
          centered && "items-center text-center",
        )}
      >
        <h2 id={`${id}-title`} className={cn(H2, "max-w-3xl")}>
          {title}
        </h2>
        {lead && <p className={cn(LEAD, "max-w-2xl")}>{lead}</p>}
      </div>
      <div className={cn(CONTAINER, "mt-12 md:mt-16")}>{children}</div>
    </section>
  );
}
