import { useRef } from "react";
import { ArrowRightIcon } from "~/components/icons";
import { HERO } from "~/app/landing/_constants/landing-copy";
import {
  ACCENT,
  BUTTON_PRIMARY,
  BUTTON_SECONDARY,
  CONTAINER,
  LEAD,
} from "~/app/landing/_constants/styles";
import { cn } from "~/utils/cn";
import { EASE, MOTION_OK, SplitText, gsap, useGSAP } from "~/utils/motion";
import FormPreview from "../form-preview";
import PulseLine from "../pulse-line";

export default function Hero() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const q = gsap.utils.selector(scope);
        // Words rise from behind a mask; SplitText labels the h1 for screen readers.
        const title = SplitText.create(q("h1"), {
          type: "words",
          mask: "words",
        });
        gsap
          .timeline({ defaults: { ease: EASE } })
          .set(q("[data-intro]"), { visibility: "visible" })
          .from(
            q("[data-intro-item]"),
            {
              autoAlpha: 0,
              y: 16,
              duration: 1,
              stagger: 0.08,
            },
            0.35,
          )
          .from(
            title.words,
            { yPercent: 110, duration: 1.2, stagger: 0.045 },
            0.1,
          )
          .from(
            q("[data-intro-preview]"),
            { autoAlpha: 0, y: 48, duration: 1.4 },
            0.35,
          );
      });
    },
    { scope },
  );

  return (
    <section
      ref={scope}
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden pt-28 pb-52 sm:pt-36 md:pb-48"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_75%_20%,var(--color-indigo-100),transparent_70%),radial-gradient(40%_40%_at_10%_0%,var(--color-gray-100),transparent_70%)]"
      />
      {/* The beat is 175px tall: the bottom padding keeps it clear of the content. */}
      <PulseLine className="absolute inset-x-0 bottom-0 -z-10 h-[200px] w-full text-primary" />
      <div
        data-intro
        className={cn(
          CONTAINER,
          "grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-14",
        )}
      >
        <div className="flex min-w-0 flex-col items-start gap-6">
          <h1
            id="hero-title"
            className="text-[clamp(2.5rem,5.2vw,3.75rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-balance"
          >
            {HERO.title}{" "}
            <span className={cn(ACCENT, "text-primary")}>
              {HERO.titleAccent}
            </span>
          </h1>
          <p data-intro-item className={cn(LEAD, "max-w-xl")}>
            {HERO.lead}
          </p>
          <div
            data-intro-item
            className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
          >
            <a href="#demo" className={cn(BUTTON_PRIMARY, "h-12 px-6")}>
              {HERO.primary}
              <ArrowRightIcon />
            </a>
            <a href="#producto" className={cn(BUTTON_SECONDARY, "h-12 px-6")}>
              {HERO.secondary}
            </a>
          </div>
          <p data-intro-item className="max-w-lg text-sm text-muted-foreground">
            {HERO.note}
          </p>
        </div>
        <div
          data-intro-preview
          className="w-full max-w-xl min-w-0 lg:justify-self-end"
        >
          <FormPreview />
        </div>
      </div>
    </section>
  );
}
