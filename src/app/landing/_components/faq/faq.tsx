import { PlusIcon } from "~/components/icons";
import { FAQ } from "~/app/landing/_constants/landing-copy";
import { FOCUS_RING } from "~/app/landing/_constants/styles";
import { cn } from "~/utils/cn";
import Section from "../section";

export default function Faq() {
  return (
    <Section id="preguntas" title={FAQ.title}>
      <div className="mx-auto max-w-3xl divide-y divide-border border-y border-border">
        {FAQ.items.map((item) => (
          <details key={item.question} data-reveal className="group">
            <summary
              className={cn(
                FOCUS_RING,
                "flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 rounded-md py-5 text-left font-medium [&::-webkit-details-marker]:hidden",
              )}
            >
              {item.question}
              <PlusIcon
                size={18}
                className="shrink-0 text-muted-foreground transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none"
              />
            </summary>
            <p className="pr-10 pb-6 leading-relaxed text-muted-foreground">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </Section>
  );
}
