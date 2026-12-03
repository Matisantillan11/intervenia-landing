import { SECURITY } from "~/app/landing/_constants/landing-copy";
import { CONTAINER, H2, LEAD } from "~/app/landing/_constants/styles";
import { cn } from "~/utils/cn";

export default function Security() {
  return (
    <section
      id="seguridad"
      aria-labelledby="seguridad-title"
      className="border-y border-border bg-subtle py-20 md:py-28"
    >
      <div
        className={cn(
          CONTAINER,
          "grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16",
        )}
      >
        <div data-reveal className="flex flex-col items-start gap-4">
          <h2 id="seguridad-title" className={H2}>
            {SECURITY.title}
          </h2>
          <p className={LEAD}>{SECURITY.lead}</p>
        </div>
        {/* A spec sheet, not another card grid: the buyer reads it as terms. */}
        <dl className="divide-y divide-border border-y border-border">
          {SECURITY.items.map((item) => (
            <div
              key={item.title}
              data-reveal
              className="grid min-w-0 gap-1 py-5 sm:grid-cols-[11rem_1fr] sm:gap-8"
            >
              <dt className="font-semibold tracking-[-0.01em]">{item.title}</dt>
              <dd className="leading-relaxed text-muted-foreground">
                {item.body}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
