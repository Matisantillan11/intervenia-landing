import { STEPS } from "~/app/landing/_constants/landing-copy";
import { FOCUS_RING, H3 } from "~/app/landing/_constants/styles";
import { cn } from "~/utils/cn";
import Section from "../section";

export default function Steps() {
  return (
    <Section
      id="como-empezar"
      title={STEPS.title}
      className="border-t border-border"
    >
      <div className="relative">
        {/* Rail behind the step numbers; its fill follows the scroll. */}
        <div
          aria-hidden="true"
          className="absolute top-5 right-[12.5%] left-[12.5%] hidden h-px bg-border lg:block"
        >
          <div data-progress className="h-full origin-left bg-primary" />
        </div>
        <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {STEPS.items.map((step, index) => (
            <li
              key={step.title}
              data-reveal
              className="relative flex flex-col gap-3 lg:items-center lg:text-center"
            >
              <span
                aria-hidden="true"
                className="flex size-10 items-center justify-center rounded-full border border-indigo-200 bg-surface text-sm font-semibold text-primary tabular-nums"
              >
                {index + 1}
              </span>
              <h3 className={H3}>
                {/* The first step is the page's ask, so it links to the form. */}
                {index === 0 ? (
                  <a
                    href="#demo"
                    className={cn(
                      FOCUS_RING,
                      "rounded-sm text-primary underline decoration-indigo-200 underline-offset-4 hover:decoration-primary",
                    )}
                  >
                    {step.title}
                  </a>
                ) : (
                  step.title
                )}
              </h3>
              <p className="max-w-64 leading-relaxed text-muted-foreground">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
