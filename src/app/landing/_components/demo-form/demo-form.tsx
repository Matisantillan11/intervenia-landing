import { useState, type FormEvent } from "react";
import {
  APP_URL,
  CONTACT_EMAIL,
  CONTACT_FORM_URL,
} from "~/app/_constants/site";
import { ArrowRightIcon, CheckIcon } from "~/components/icons";
import { DEMO } from "~/app/landing/_constants/landing-copy";
import {
  ACCENT,
  BUTTON_PRIMARY,
  CARD,
  CONTAINER,
  FOCUS_RING,
  H2,
} from "~/app/landing/_constants/styles";
import { cn } from "~/utils/cn";
import PulseLine from "../pulse-line";
import { FIELD, LABEL } from "./constants";

type Status = "idle" | "sending" | "success" | "failed";

// Without JavaScript this is a plain POST to the form backend; with it, we
// submit in the background so the visitor stays on the page.
export default function DemoForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [sentTo, setSentTo] = useState("");
  // Once sent, a reopened form is a correction of the same request.
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  /** Spanish, per-field messages instead of the browser's bubbles; false if any field fails. */
  function validate(form: HTMLFormElement) {
    const found: Record<string, string> = {};
    for (const element of form.querySelectorAll<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >("[name]")) {
      if (element.validity.valid) continue;
      found[element.name] = element.validity.valueMissing
        ? element.name === "role"
          ? DEMO.errors.role
          : DEMO.errors.required
        : DEMO.errors.email;
    }
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    return !first;
  }

  // Props tying a field to its error message (and to any hint it already has).
  const describe = (name: string, hint?: string) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby":
      [hint, errors[name] && `demo-${name}-error`].filter(Boolean).join(" ") ||
      undefined,
  });
  const errorFor = (name: string) =>
    errors[name] && (
      <p
        id={`demo-${name}-error`}
        className="text-sm font-medium text-destructive"
      >
        {errors[name]}
      </p>
    );

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!validate(form)) return;
    setStatus("sending");
    try {
      const response = await fetch(CONTACT_FORM_URL, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error(String(response.status));
      setSentTo(String(new FormData(form).get("email")));
      setSent(true);
      setStatus("success");
    } catch {
      setStatus("failed");
    }
  }

  const field = cn(FOCUS_RING, FIELD);

  return (
    // The page ends here: the dark band carries the closing line and the ask together.
    // Full-bleed (not a rounded card) so the white form card isn't a card in a card.
    <section
      id="demo"
      aria-labelledby="demo-title"
      className="relative isolate overflow-hidden bg-inverse pt-20 pb-52 text-inverse-foreground md:pt-28 md:pb-56"
    >
      <div className={CONTAINER}>
        {/* The beat is 175px tall: the bottom padding keeps it clear of the content. */}
        <PulseLine className="absolute inset-x-0 bottom-0 -z-10 h-[200px] w-full text-indigo-300" />
        <div
          data-reveal
          className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center"
        >
          <h2 id="demo-title" className={H2}>
            {DEMO.title}{" "}
            <span className={cn(ACCENT, "text-indigo-200")}>
              {DEMO.titleAccent}
            </span>
          </h2>
          <p className="text-lg leading-relaxed text-pretty text-inverse-muted">
            {DEMO.lead}
          </p>
        </div>
        <div className="mt-10 md:mt-12">
          {status === "success" && (
            // The form is done: a confirmation takes its place and receives focus,
            // so screen readers announce it and nobody resubmits by accident. The
            // form stays mounted (hidden) with its values, so a typo can be fixed.
            <div
              ref={(node) => node?.focus()}
              tabIndex={-1}
              className={cn(
                CARD,
                "text-foreground",
                "mx-auto flex max-w-2xl flex-col items-center gap-3 p-10 text-center outline-none sm:p-14",
              )}
            >
              <span className="flex size-12 items-center justify-center rounded-full bg-accent text-primary">
                <CheckIcon size={24} strokeWidth={2} />
              </span>
              <h3 className="text-xl font-semibold tracking-[-0.01em]">
                {DEMO.successTitle}
              </h3>
              <p className="max-w-md text-muted-foreground">
                {DEMO.success.replace("{email}", sentTo)}
              </p>
              <button
                type="button"
                onClick={() => {
                  setStatus("idle");
                  setTimeout(() =>
                    document.getElementById("demo-email")?.focus(),
                  );
                }}
                className={cn(
                  FOCUS_RING,
                  "inline-flex min-h-11 items-center rounded-lg px-2 text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground",
                )}
              >
                {DEMO.edit}
              </button>
            </div>
          )}
          <form
            hidden={status === "success"}
            data-reveal
            action={CONTACT_FORM_URL || undefined}
            method="post"
            onSubmit={submit}
            // Native validation stays for no-JS visitors; with JS, ours speaks Spanish.
            ref={(node) => {
              if (node) node.noValidate = true;
            }}
            onInput={(event) => {
              const target = event.target as HTMLInputElement;
              if (errors[target.name] && target.validity.valid)
                setErrors((current) => {
                  const rest = { ...current };
                  delete rest[target.name];
                  return rest;
                });
            }}
            className={cn(
              CARD,
              "text-foreground",
              "mx-auto grid max-w-2xl gap-5 p-6 sm:grid-cols-2 sm:p-10",
            )}
          >
            <div className="flex flex-col gap-2">
              <label htmlFor="demo-name" className={LABEL}>
                {DEMO.fields.name}
              </label>
              <input
                id="demo-name"
                name="name"
                autoComplete="name"
                required
                {...describe("name")}
                className={field}
              />
              {errorFor("name")}
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="demo-email" className={LABEL}>
                {DEMO.fields.email}
              </label>
              <input
                id="demo-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                {...describe("email", "demo-email-hint")}
                className={field}
              />
              <p id="demo-email-hint" className="text-xs text-muted-foreground">
                {DEMO.fields.emailHint}
              </p>
              {errorFor("email")}
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="demo-institution" className={LABEL}>
                {DEMO.fields.institution}
              </label>
              <input
                id="demo-institution"
                name="institution"
                autoComplete="organization"
                required
                {...describe("institution")}
                className={field}
              />
              {errorFor("institution")}
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="demo-role" className={LABEL}>
                {DEMO.fields.role}
              </label>
              <select
                id="demo-role"
                name="role"
                required
                defaultValue=""
                {...describe("role")}
                className={field}
              >
                <option value="" disabled>
                  {DEMO.rolePlaceholder}
                </option>
                {DEMO.roles.map((role) => (
                  <option key={role}>{role}</option>
                ))}
              </select>
              {errorFor("role")}
            </div>
            <div className="flex flex-col gap-2 sm:col-span-2">
              <label htmlFor="demo-message" className={LABEL}>
                {DEMO.fields.message}
              </label>
              <textarea
                id="demo-message"
                name="message"
                rows={4}
                maxLength={2000}
                className={cn(field, "h-auto py-2.5")}
              />
            </div>
            {/* Honeypot: people never see it, bots fill it, the form backend drops those posts. */}
            <div hidden>
              <input name="_gotcha" tabIndex={-1} autoComplete="off" />
            </div>
            <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              {/* The note sits in the live region so the result replaces it instead of adding a line. */}
              <output
                className={cn(
                  "block text-sm",
                  status === "failed"
                    ? "font-medium text-destructive"
                    : "text-muted-foreground",
                )}
              >
                {status === "failed" ? (
                  CONTACT_EMAIL ? (
                    <>
                      {DEMO.failedWithEmail}{" "}
                      <a
                        href={`mailto:${CONTACT_EMAIL}`}
                        className={cn(FOCUS_RING, "rounded-sm underline")}
                      >
                        {CONTACT_EMAIL}
                      </a>
                      .
                    </>
                  ) : (
                    DEMO.failed
                  )
                ) : sent ? (
                  DEMO.resendNote
                ) : (
                  DEMO.note
                )}
              </output>
              <button
                type="submit"
                disabled={status === "sending"}
                className={cn(
                  BUTTON_PRIMARY,
                  "h-12 min-w-48 shrink-0 px-6 disabled:opacity-60",
                )}
              >
                {status === "sending"
                  ? DEMO.sending
                  : sent
                    ? DEMO.resend
                    : DEMO.cta}
                <ArrowRightIcon />
              </button>
            </div>
          </form>
        </div>
        {APP_URL && (
          <p className="mt-8 text-center text-sm text-inverse-muted">
            {DEMO.loginPrompt}{" "}
            <a
              href={APP_URL}
              className={cn(
                FOCUS_RING,
                "inline-flex min-h-11 items-center rounded-sm font-medium text-inverse-foreground underline underline-offset-4 focus-visible:ring-surface focus-visible:ring-offset-inverse",
              )}
            >
              {DEMO.login}
            </a>
          </p>
        )}
      </div>
    </section>
  );
}
