import { FEATURES } from "~/app/landing/_constants/landing-copy";
import { H3 } from "~/app/landing/_constants/styles";
import { cn } from "~/utils/cn";
import { LANDING_ICONS } from "~/app/landing/_constants/icons";
import AuditPreview from "../audit-preview";
import Section from "../section";

// Grouped by the job each feature does (load, close, coordinate), as editorial
// rows rather than a wall of identical cards.
export default function Features() {
  return (
    <Section id="producto" title={FEATURES.title} lead={FEATURES.lead}>
      <div className="flex flex-col">
        {FEATURES.groups.map((group) => (
          <div
            key={group.title}
            className="grid gap-8 border-t border-border py-10 first:border-t-0 first:pt-0 last:pb-0 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:py-14"
          >
            <div data-reveal className="flex min-w-0 flex-col gap-2">
              <h3 className="text-2xl font-semibold tracking-[-0.02em]">
                {group.title}
              </h3>
              <p className="text-muted-foreground">{group.lead}</p>
            </div>
            <ul className="grid min-w-0 gap-x-10 gap-y-8 sm:grid-cols-2">
              {group.items.map((item) => {
                const Icon = LANDING_ICONS[item.icon];
                return (
                  <li
                    key={item.title}
                    data-reveal
                    className="flex min-w-0 flex-col gap-2"
                  >
                    <h4 className={cn(H3, "flex items-center gap-2.5")}>
                      <Icon
                        size={20}
                        strokeWidth={1.75}
                        className="shrink-0 text-primary"
                      />
                      {item.title}
                    </h4>
                    <p className="leading-relaxed text-muted-foreground">
                      {item.body}
                    </p>
                  </li>
                );
              })}
              {group.showsAudit && (
                <li data-reveal className="min-w-0 sm:col-span-2">
                  <AuditPreview />
                </li>
              )}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
