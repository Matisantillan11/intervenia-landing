import { useRef, useState } from "react";
import { CheckIcon, CloudCheckIcon, TagIcon } from "~/components/icons";
import { PREVIEW } from "~/app/landing/_constants/landing-copy";
import { CARD, FOCUS_RING } from "~/app/landing/_constants/styles";
import { cn } from "~/utils/cn";
import { MOTION_OK, gsap, useGSAP } from "~/utils/motion";

// The markup is the finished state (what no-JS and reduced-motion visitors see).
// With motion, the carga plays on a loop: it holds the finished form, fades it
// out and types it again. "Pausar animación" stops it and every pulse line
// (WCAG 2.2.2, see MOTION.md).
export default function FormPreview() {
  const scope = useRef<HTMLElement>(null);
  const loop = useRef<ReturnType<typeof gsap.timeline> | null>(null);
  const [paused, setPaused] = useState(false);

  function togglePause() {
    const next = !paused;
    setPaused(next);
    loop.current?.paused(next);
    document.documentElement.toggleAttribute("data-motion-paused", next);
  }

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const q = gsap.utils.selector(scope);
        loop.current = gsap
          .timeline({
            delay: 0.9,
            repeat: -1,
            repeatDelay: 0.6,
            defaults: { ease: "expo.out" },
          })
          .from(q("[data-field]"), {
            autoAlpha: 0,
            y: 10,
            duration: 0.7,
            stagger: 0.12,
          })
          .from(
            q("[data-typed]"),
            {
              text: { value: "" },
              duration: 1.1,
              ease: "none",
            },
            "-=0.2",
          )
          .from(q("[data-match]"), {
            autoAlpha: 0,
            y: -6,
            duration: 0.6,
          })
          .from(
            q("[data-tag]"),
            { autoAlpha: 0, scale: 0.8, duration: 0.5 },
            "-=0.3",
          )
          .from(
            q("[data-progress-fill]"),
            { scaleX: 0.25, duration: 0.9, ease: "power2.inOut" },
            "-=0.2",
          )
          .from(
            q("[data-saved]"),
            { autoAlpha: 0, x: 8, duration: 0.5 },
            "-=0.4",
          )
          // Hold the finished form, then clear it so the next pass starts clean.
          .to(
            q("[data-field], [data-saved]"),
            { autoAlpha: 0, duration: 0.5, ease: "power2.in" },
            "+=3",
          )
          .to(
            q("[data-progress-fill]"),
            { scaleX: 0.25, duration: 0.5, ease: "power2.inOut" },
            "<",
          );
        return () => {
          loop.current = null;
        };
      });
    },
    { scope },
  );

  return (
    <figure ref={scope}>
      <figcaption className="sr-only">{PREVIEW.label}</figcaption>
      <div
        aria-hidden="true"
        className={cn(CARD, "relative overflow-hidden shadow-float")}
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <p className="font-semibold tracking-[-0.01em]">{PREVIEW.title}</p>
          <p
            data-saved
            className="flex items-center gap-1.5 text-xs font-medium text-success-700"
          >
            <CloudCheckIcon size={14} />
            {PREVIEW.saved}
          </p>
        </div>

        <div className="px-5 pt-4">
          {/* Phones say where the carga is; wider screens show every step. */}
          <p className="text-xs font-medium sm:hidden">
            {PREVIEW.stepOf} · {PREVIEW.steps[1]}
          </p>
          <ol className="hidden grid-cols-4 gap-2 text-xs font-medium sm:grid">
            {PREVIEW.steps.map((step, index) => (
              <li
                key={step}
                className={cn(
                  "truncate",
                  index <= 1 ? "text-foreground" : "text-muted-foreground",
                )}
              >
                {step}
              </li>
            ))}
          </ol>
          <div className="mt-2 h-1 overflow-hidden rounded-full bg-gray-100">
            <div
              data-progress-fill
              className="h-full w-full origin-left scale-x-50 rounded-full bg-primary"
            />
          </div>
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)] gap-3 p-5 sm:grid-cols-[1.4fr_1fr_1fr]">
          {PREVIEW.fields.map((field) => (
            <div
              key={field.label}
              data-field
              className="flex min-w-0 flex-col gap-1.5"
            >
              <span className="text-xs font-medium text-muted-foreground">
                {field.label}
              </span>
              <span className="block h-10 truncate rounded-md border border-input px-3 text-sm leading-[38px]">
                {field.value}
              </span>
            </div>
          ))}
          <div
            data-field
            className="flex min-w-0 flex-col gap-1.5 sm:col-span-3"
          >
            <span className="text-xs font-medium text-muted-foreground">
              {PREVIEW.procedure.label}
            </span>
            <span className="flex h-10 items-center rounded-md border border-primary px-3 text-sm ring-2 ring-indigo-100">
              <span data-typed>{PREVIEW.procedure.typed}</span>
              <span className="ml-px h-4 w-px bg-foreground" />
            </span>
            <span
              data-match
              className="flex items-center justify-between gap-3 rounded-md border border-border bg-subtle px-3 py-2.5 text-sm"
            >
              <span className="flex min-w-0 items-center gap-2">
                <CheckIcon size={14} className="shrink-0 text-primary" />
                <span className="min-w-0">{PREVIEW.procedure.match}</span>
              </span>
              <span
                data-tag
                className="flex shrink-0 items-center gap-1 rounded-md bg-accent px-2 py-0.5 text-xs font-medium text-accent-foreground"
              >
                <TagIcon size={12} />
                {PREVIEW.procedure.tag}
              </span>
            </span>
          </div>
        </div>

        <div className="flex justify-end border-t border-border bg-subtle px-5 py-3">
          <span className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
            {PREVIEW.submit}
          </span>
        </div>
      </div>
      {/* Only where the loop runs: with JS and without reduced motion. */}
      <button
        type="button"
        onClick={togglePause}
        className={cn(
          FOCUS_RING,
          "mt-3 ml-auto hidden w-fit min-h-11 items-center rounded-lg px-2 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline motion-safe:in-[.js]:flex",
        )}
      >
        {paused ? PREVIEW.play : PREVIEW.pause}
      </button>
    </figure>
  );
}
