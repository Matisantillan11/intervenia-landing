import { HistoryIcon, LockIcon } from "~/components/icons";
import { AUDIT_PREVIEW } from "~/app/landing/_constants/landing-copy";
import { CARD } from "~/app/landing/_constants/styles";
import { cn } from "~/utils/cn";

// The second product shot: a sent intervention's history, in the app's own
// wording, with roles instead of names (never real people).
export default function AuditPreview() {
  return (
    <figure className="max-w-md">
      <figcaption className="sr-only">{AUDIT_PREVIEW.label}</figcaption>
      <div aria-hidden="true" className={cn(CARD, "overflow-hidden")}>
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <p className="flex items-center gap-2 text-sm font-semibold">
            <HistoryIcon size={16} className="text-primary" />
            {AUDIT_PREVIEW.title}
          </p>
          <p className="flex items-center gap-1 rounded-md bg-accent px-2 py-0.5 text-xs font-medium text-accent-foreground">
            <LockIcon size={12} />
            {AUDIT_PREVIEW.status}
          </p>
        </div>
        <ol className="px-4 py-2">
          {AUDIT_PREVIEW.entries.map((entry) => (
            <li
              key={entry.what}
              className="flex items-baseline justify-between gap-3 border-b border-border py-2.5 text-sm last:border-b-0"
            >
              <span className="min-w-0">
                <span className="text-muted-foreground">{entry.who} · </span>
                {entry.what}
              </span>
              <span className="shrink-0 text-xs text-muted-foreground tabular-nums">
                {entry.when}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </figure>
  );
}
