import { useEffect, useRef } from "react";
import { PlusIcon } from "~/components/icons";
import { APP_URL } from "~/app/_constants/site";
import { NAV } from "~/app/landing/_constants/landing-copy";
import {
  BUTTON_PRIMARY,
  CONTAINER,
  FOCUS_RING,
} from "~/app/landing/_constants/styles";
import { cn } from "~/utils/cn";
import { ScrollTrigger, useGSAP } from "~/utils/motion";
import BrandLogo from "../brand-logo";

export default function SiteHeader() {
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDetailsElement>(null);
  // Picking a section closes the menu (a <details> stays open otherwise).
  const closeMenu = () => menu.current?.removeAttribute("open");

  // Like any menu: Escape (back to its button), a tap outside or a scroll closes it.
  useEffect(() => {
    const dismiss = (event: KeyboardEvent | PointerEvent) => {
      const details = menu.current;
      if (!details?.open) return;
      if (event instanceof KeyboardEvent) {
        if (event.key !== "Escape") return;
        details.querySelector("summary")?.focus();
      } else if (details.contains(event.target as Node)) return;
      details.removeAttribute("open");
    };
    const onScroll = () => menu.current?.removeAttribute("open");
    document.addEventListener("keydown", dismiss);
    document.addEventListener("pointerdown", dismiss);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("keydown", dismiss);
      document.removeEventListener("pointerdown", dismiss);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Past the first few pixels the header gets its surface and hairline (a state, not an animation).
  useGSAP(() => {
    ScrollTrigger.create({
      start: 8,
      end: "max",
      onToggle: ({ isActive }) =>
        header.current?.toggleAttribute("data-scrolled", isActive),
    });
    // Over the demo band the form is the ask; the header stops repeating it.
    ScrollTrigger.create({
      trigger: "#demo",
      start: "top 60%",
      end: "max",
      onToggle: ({ isActive }) => {
        header.current?.toggleAttribute("data-at-demo", isActive);
        // Hidden means hidden for keyboards and screen readers too.
        const cta = header.current?.querySelector<HTMLElement>("[data-cta]");
        if (cta) cta.inert = isActive;
      },
    });
    // The nav marks the section in view, so a long page keeps its bearings.
    for (const link of header.current?.querySelectorAll<HTMLAnchorElement>(
      "nav a[href^='#']",
    ) ?? []) {
      const section = document.querySelector(link.hash);
      if (!section) continue;
      ScrollTrigger.create({
        trigger: section,
        start: "top center",
        end: "bottom center",
        onToggle: ({ isActive }) =>
          isActive
            ? link.setAttribute("aria-current", "location")
            : link.removeAttribute("aria-current"),
      });
    }
  });

  return (
    <header
      ref={header}
      className="group fixed inset-x-0 top-0 z-50 border-b border-transparent transition-[background-color,border-color,backdrop-filter] duration-300 data-scrolled:border-border data-scrolled:bg-background/85 data-scrolled:backdrop-blur-md motion-reduce:transition-none"
    >
      <a
        href="#main"
        className={cn(
          FOCUS_RING,
          "absolute top-3 left-4 -translate-y-24 inline-flex min-h-11 items-center rounded-lg bg-surface px-4 text-sm font-medium shadow-card focus-visible:translate-y-0",
        )}
      >
        {NAV.skipLink}
      </a>
      <div className={cn(CONTAINER, "flex h-16 items-center gap-2 sm:gap-6")}>
        <a
          href="#top"
          aria-label={NAV.home}
          className={cn(
            FOCUS_RING,
            "-mx-1 inline-flex min-h-11 items-center rounded-lg px-1",
          )}
        >
          {/* Phones keep the mark only, to fit the menu and the CTA; the link keeps its name. */}
          <BrandLogo className="[&>span]:max-sm:hidden" />
        </a>
        {/* Below lg the sections (and, on phones, "Ingresar") live in a native disclosure. */}
        <details ref={menu} className="group/menu relative lg:hidden">
          <summary
            className={cn(
              FOCUS_RING,
              "inline-flex min-h-11 cursor-pointer list-none items-center rounded-lg px-1.5 sm:px-2 text-sm font-medium [&::-webkit-details-marker]:hidden",
            )}
          >
            {NAV.menu}
            <PlusIcon
              size={14}
              className="ml-0.5 text-muted-foreground transition-transform duration-200 group-open/menu:rotate-45 motion-reduce:transition-none"
            />
          </summary>
          <nav
            aria-label={NAV.menuLabel}
            className="fixed inset-x-4 top-16 rounded-xl border border-border bg-surface p-2 shadow-float sm:absolute sm:inset-x-auto sm:top-full sm:left-0 sm:mt-2 sm:w-56"
          >
            <ul className="flex flex-col">
              {NAV.links.map((link) => (
                <li key={link.href}>
                  <a
                    onClick={closeMenu}
                    href={link.href}
                    className={cn(
                      FOCUS_RING,
                      "flex min-h-11 items-center rounded-lg px-3 text-sm text-muted-foreground hover:bg-subtle hover:text-foreground aria-[current]:text-primary",
                    )}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              {APP_URL && (
                <li className="mt-1 border-t border-border pt-1 sm:hidden">
                  <a
                    onClick={closeMenu}
                    href={APP_URL}
                    className={cn(
                      FOCUS_RING,
                      "flex min-h-11 items-center rounded-lg px-3 text-sm font-medium hover:bg-subtle",
                    )}
                  >
                    {NAV.login}
                  </a>
                </li>
              )}
            </ul>
          </nav>
        </details>
        <nav aria-label={NAV.label} className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={cn(
                    FOCUS_RING,
                    "inline-flex min-h-11 items-center rounded-lg px-3 text-sm text-muted-foreground transition-colors hover:text-foreground aria-[current]:text-primary",
                  )}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          {APP_URL && (
            <a
              href={APP_URL}
              className={cn(
                FOCUS_RING,
                "hidden min-h-11 items-center rounded-lg px-3 text-sm font-medium sm:inline-flex",
              )}
            >
              {NAV.login}
            </a>
          )}
          <a
            href="#demo"
            data-cta
            className={cn(
              BUTTON_PRIMARY,
              "px-3 whitespace-nowrap transition-[background-color,opacity,transform] group-data-at-demo:pointer-events-none group-data-at-demo:opacity-0 sm:px-5",
            )}
          >
            <span className="sm:hidden">{NAV.ctaShort}</span>
            <span className="hidden sm:inline">{NAV.cta}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
