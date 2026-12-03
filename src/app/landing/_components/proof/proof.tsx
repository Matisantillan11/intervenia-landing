import { CheckIcon } from "~/components/icons";
import { PROOF } from "~/app/landing/_constants/landing-copy";
import { ACCENT, CONTAINER, LEAD } from "~/app/landing/_constants/styles";
import { cn } from "~/utils/cn";

// The one credential the business can publish today: where the product comes
// from, in the founding service's own words.
export default function Proof() {
  return (
    <section aria-labelledby="origen-title" className="py-16 md:py-20">
      <div
        data-reveal
        className={cn(
          CONTAINER,
          "grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16",
        )}
      >
        <div className="flex min-w-0 flex-col gap-4">
          <h2
            id="origen-title"
            className="text-[clamp(1.75rem,3vw,2.25rem)] leading-tight font-semibold tracking-[-0.03em] text-balance"
          >
            {PROOF.title}
          </h2>
          <p className={cn(LEAD, "text-foreground")}>{PROOF.lead}</p>
          <ul className="flex flex-col gap-2">
            {PROOF.items.map((item) => (
              <li
                key={item}
                className="flex gap-2.5 leading-relaxed text-muted-foreground"
              >
                <CheckIcon size={16} className="mt-1.5 shrink-0 text-primary" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <figure className="flex min-w-0 flex-col gap-3 border-l border-indigo-200 pl-6 lg:pl-10">
          <blockquote
            className={cn(
              ACCENT,
              "text-[clamp(1.75rem,3.5vw,2.5rem)] leading-tight text-balance text-primary",
            )}
          >
            <p>“{PROOF.quote}”</p>
          </blockquote>
          <figcaption className="text-sm text-muted-foreground">
            {PROOF.quoteSource}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
