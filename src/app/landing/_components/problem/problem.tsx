import { PROBLEM } from "~/app/landing/_constants/landing-copy";
import { CONTAINER, H2, H3, LEAD } from "~/app/landing/_constants/styles";
import { cn } from "~/utils/cn";

export default function Problem() {
  return (
    <section
      id="problema"
      aria-labelledby="problema-title"
      className="border-y border-border bg-subtle py-20 md:py-28"
    >
      <div
        className={cn(
          CONTAINER,
          "grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20",
        )}
      >
        <div
          data-reveal
          className="flex flex-col gap-4 lg:sticky lg:top-28 lg:self-start"
        >
          <h2 id="problema-title" className={H2}>
            {PROBLEM.title}
          </h2>
          <p className={LEAD}>{PROBLEM.lead}</p>
        </div>
        <ol className="flex flex-col">
          {PROBLEM.items.map((item, index) => (
            <li
              key={item.title}
              data-reveal
              className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-1 border-t border-border py-7 first:border-t-0 first:pt-0 lg:first:pt-2"
            >
              <span
                aria-hidden="true"
                className="row-span-2 w-10 font-serif text-3xl leading-none text-indigo-400 italic"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className={H3}>{item.title}</h3>
              <p className="text-muted-foreground">{item.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
