import { LIST_PREVIEW } from "~/app/landing/_constants/landing-copy";
import { CARD } from "~/app/landing/_constants/styles";
import { cn } from "~/utils/cn";

// The management view: the app's list, filtered by sector. Nomenclated
// procedures and no counts or totals (the app has no reports to show).
export default function ListPreview() {
  return (
    <figure className="w-full max-w-md">
      <figcaption className="sr-only">{LIST_PREVIEW.label}</figcaption>
      <div aria-hidden="true" className={cn(CARD, "overflow-hidden text-left")}>
        <div className="flex flex-col gap-3 border-b border-border px-4 py-3">
          <p className="text-sm font-semibold">{LIST_PREVIEW.title}</p>
          <span className="flex h-9 items-center rounded-md border border-input px-3 text-xs text-muted-foreground">
            {LIST_PREVIEW.search}
          </span>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-md bg-accent px-2 py-1 font-medium text-accent-foreground">
              {LIST_PREVIEW.filter}
            </span>
            <span className="ml-auto flex gap-3 text-muted-foreground">
              {LIST_PREVIEW.tabs.map((tab, index) => (
                <span
                  key={tab}
                  className={cn(index === 0 && "font-medium text-foreground")}
                >
                  {tab}
                </span>
              ))}
            </span>
          </div>
        </div>
        <ul className="px-4 py-1">
          {LIST_PREVIEW.rows.map((row) => (
            <li
              key={row.procedure}
              className="flex items-center justify-between gap-3 border-b border-border py-2.5 text-sm last:border-b-0"
            >
              <span className="min-w-0">
                {row.procedure}
                <span className="text-muted-foreground">
                  {" "}
                  · {row.anesthesia}
                </span>
              </span>
              <span
                className={cn(
                  "shrink-0 rounded-md px-2 py-0.5 text-xs font-medium",
                  row.status === "Enviada"
                    ? "bg-accent text-accent-foreground"
                    : "border border-border text-muted-foreground",
                )}
              >
                {row.status}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
}
