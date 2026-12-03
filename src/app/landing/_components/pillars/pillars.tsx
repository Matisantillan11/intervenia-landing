import { PILLARS } from "~/app/landing/_constants/landing-copy";
import { CONTAINER, H2, H3 } from "~/app/landing/_constants/styles";
import { cn } from "~/utils/cn";
import { LANDING_ICONS } from "~/app/landing/_constants/icons";
import ListPreview from "../list-preview";

export default function Pillars() {
  return (
    <section
      id="por-que"
      aria-labelledby="por-que-title"
      className="border-y border-border bg-subtle py-20 md:py-28"
    >
      <div className={cn(CONTAINER, "flex flex-col items-center text-center")}>
        <h2 id="por-que-title" data-reveal className={cn(H2, "max-w-3xl")}>
          {PILLARS.title}
        </h2>
      </div>
      {/* The pillars beside the management view that backs the evidence one. */}
      <div
        className={cn(
          CONTAINER,
          "mt-14 grid items-center gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16",
        )}
      >
        <ul className="grid min-w-0 gap-x-10 gap-y-10 sm:grid-cols-2">
          {PILLARS.items.map((item) => {
            const Icon = LANDING_ICONS[item.icon];
            return (
              <li
                key={item.title}
                data-reveal
                className="flex min-w-0 flex-col gap-3 border-t border-indigo-200 pt-5"
              >
                <Icon size={22} strokeWidth={1.75} className="text-primary" />
                <h3 className={H3}>{item.title}</h3>
                <p className="leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </li>
            );
          })}
        </ul>
        <div data-reveal className="flex justify-center lg:justify-end">
          <ListPreview />
        </div>
      </div>
    </section>
  );
}
