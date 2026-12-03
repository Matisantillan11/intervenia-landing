import { CONTACT_EMAIL, SITE_NAME } from "~/app/_constants/site";
import { FOOTER, NAV } from "~/app/landing/_constants/landing-copy";
import { CONTAINER, FOCUS_RING } from "~/app/landing/_constants/styles";
import { cn } from "~/utils/cn";
import BrandLogo from "../brand-logo";

const LINK = cn(
  FOCUS_RING,
  "inline-flex min-h-11 items-center rounded-md text-sm text-muted-foreground hover:text-foreground",
);

export default function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div
        className={cn(
          CONTAINER,
          "flex flex-col gap-8 py-12 md:flex-row md:items-start md:justify-between",
        )}
      >
        <div className="flex flex-col gap-3">
          <BrandLogo />
          <p className="text-sm text-muted-foreground">{FOOTER.tagline}</p>
        </div>
        <nav aria-label={FOOTER.navLabel}>
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            {NAV.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={LINK}>
                  {link.label}
                </a>
              </li>
            ))}
            {CONTACT_EMAIL && (
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`} className={LINK}>
                  {FOOTER.contact}
                </a>
              </li>
            )}
          </ul>
        </nav>
      </div>
      <div className={CONTAINER}>
        <p className="border-t border-border py-6 text-xs text-muted-foreground">
          © {__BUILD_YEAR__} {SITE_NAME}. {FOOTER.rights}
        </p>
      </div>
    </footer>
  );
}
