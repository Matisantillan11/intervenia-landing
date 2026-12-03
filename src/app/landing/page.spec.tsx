import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { DEMO, FAQ, NAV, PREVIEW } from "./_constants/landing-copy";
import { renderHead } from "./_utils/head";
import { renderLlmsTxt } from "./_utils/llms-txt";
import { getStructuredData, serializeJsonLd } from "./_utils/structured-data";
import LandingPage from "./page";

describe("Landing page", () => {
  it("has one h1, one main and a skip link to it as the first focusable element", async () => {
    render(<LandingPage />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("main")).toHaveAttribute("id", "main");
    await userEvent.tab();
    expect(screen.getByRole("link", { name: NAV.skipLink })).toHaveFocus();
  });

  it("never skips a heading level", () => {
    const { container } = render(<LandingPage />);
    const levels = [...container.querySelectorAll("h1,h2,h3,h4,h5,h6")].map(
      (h) => Number(h.tagName[1]),
    );
    levels.forEach((level, i) => {
      if (i > 0) expect(level - levels[i - 1]).toBeLessThanOrEqual(1);
    });
  });

  it("links every in-page anchor to a section that exists", () => {
    const { container } = render(<LandingPage />);
    for (const link of container.querySelectorAll<HTMLAnchorElement>(
      'a[href^="#"]',
    )) {
      expect(
        container.querySelector(link.getAttribute("href")!),
      ).not.toBeNull();
    }
    const nav = screen.getByRole("navigation", { name: NAV.label });
    expect(within(nav).getAllByRole("link")).toHaveLength(NAV.links.length);
  });

  it("has a demo form with labelled, required fields that posts", () => {
    render(<LandingPage />);
    const email = screen.getByLabelText(DEMO.fields.email);
    expect(email).toHaveAttribute("type", "email");
    for (const label of [
      DEMO.fields.name,
      DEMO.fields.email,
      DEMO.fields.institution,
      DEMO.fields.role,
    ])
      expect(screen.getByLabelText(label)).toBeRequired();
    expect(screen.getByLabelText(DEMO.fields.message)).not.toBeRequired();
    const form = email.closest("form")!;
    expect(form).toHaveAttribute("method", "post");
    expect(
      within(form).getByRole("button", { name: DEMO.cta }),
    ).toHaveAttribute("type", "submit");
  });

  it.each([
    [200, DEMO.successTitle],
    [500, DEMO.failed],
  ])(
    "requests a demo in place and announces a %s answer",
    async (status, message) => {
      const fetchMock = vi
        .fn()
        .mockResolvedValue(new Response("{}", { status }));
      vi.stubGlobal("fetch", fetchMock);
      const user = userEvent.setup();
      render(<LandingPage />);
      await user.type(screen.getByLabelText(DEMO.fields.name), "Ana García");
      await user.type(
        screen.getByLabelText(DEMO.fields.email),
        "ana@hospital.example",
      );
      await user.type(
        screen.getByLabelText(DEMO.fields.institution),
        "Hospital de ejemplo",
      );
      await user.selectOptions(
        screen.getByLabelText(DEMO.fields.role),
        DEMO.roles[0],
      );
      await user.click(screen.getByRole("button", { name: DEMO.cta }));
      const body = fetchMock.mock.calls[0][1].body as FormData;
      expect(body.get("email")).toBe("ana@hospital.example");
      expect(body.get("role")).toBe(DEMO.roles[0]);
      expect(await screen.findByText(message)).toBeInTheDocument();
      vi.unstubAllGlobals();
    },
  );

  it("replaces the sent form with a focused confirmation", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response("{}", { status: 200 })),
    );
    const user = userEvent.setup();
    render(<LandingPage />);
    await user.type(screen.getByLabelText(DEMO.fields.name), "Ana García");
    await user.type(
      screen.getByLabelText(DEMO.fields.email),
      "ana@hospital.example",
    );
    await user.type(
      screen.getByLabelText(DEMO.fields.institution),
      "Hospital de ejemplo",
    );
    await user.selectOptions(
      screen.getByLabelText(DEMO.fields.role),
      DEMO.roles[0],
    );
    await user.click(screen.getByRole("button", { name: DEMO.cta }));
    const confirmation = await screen.findByText(DEMO.successTitle);
    expect(confirmation.parentElement).toHaveFocus();
    expect(
      screen.getByText(DEMO.success.replace("{email}", "ana@hospital.example")),
    ).toBeInTheDocument();
    // The sent form is hidden, not discarded: "Corregir mis datos" brings it back filled in.
    await user.click(screen.getByRole("button", { name: DEMO.edit }));
    expect(screen.getByLabelText(DEMO.fields.email)).toHaveValue(
      "ana@hospital.example",
    );
    expect(screen.queryByText(DEMO.successTitle)).not.toBeInTheDocument();
    vi.unstubAllGlobals();
  });

  // Keyboard toggling is native to <summary> (jsdom lacks it); `pnpm audit:a11y` checks it in Chromium.
  it("explains missing fields in Spanish and focuses the first one", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const user = userEvent.setup();
    render(<LandingPage />);
    await user.type(screen.getByLabelText(DEMO.fields.email), "ana");
    await user.click(screen.getByRole("button", { name: DEMO.cta }));
    const name = screen.getByLabelText(DEMO.fields.name);
    expect(name).toHaveFocus();
    expect(name).toHaveAttribute("aria-invalid", "true");
    expect(name).toHaveAccessibleDescription(DEMO.errors.required);
    expect(screen.getByText(DEMO.errors.email)).toBeInTheDocument();
    expect(screen.getByText(DEMO.errors.role)).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
    vi.unstubAllGlobals();
  });

  it("pauses and resumes the looping animations", async () => {
    const user = userEvent.setup();
    render(<LandingPage />);
    await user.click(screen.getByRole("button", { name: PREVIEW.pause }));
    expect(document.documentElement).toHaveAttribute("data-motion-paused");
    await user.click(screen.getByRole("button", { name: PREVIEW.play }));
    expect(document.documentElement).not.toHaveAttribute("data-motion-paused");
  });

  it("closes the section menu with Escape and on an outside tap", async () => {
    const user = userEvent.setup();
    render(<LandingPage />);
    const menu = screen
      .getByRole("navigation", { name: NAV.menuLabel })
      .closest("details")!;
    menu.open = true;
    await user.keyboard("{Escape}");
    expect(menu.open).toBe(false);
    menu.open = true;
    await user.click(document.body);
    expect(menu.open).toBe(false);
  });

  it("opens an FAQ answer", async () => {
    const user = userEvent.setup();
    render(<LandingPage />);
    const summary = screen.getByText(FAQ.items[0].question);
    await user.click(summary);
    expect(summary.closest("details")).toHaveAttribute("open");
  });

  it("has no axe violations", async () => {
    const { container } = render(<LandingPage />);
    // jsdom can't compute colors; contrast is checked in a real browser by `pnpm audit:a11y`.
    const result = await axe.run(container, {
      rules: { "color-contrast": { enabled: false } },
    });
    expect(result.violations.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
  });
});

describe("SEO and LLM output", () => {
  it("renders title, description, canonical, OG and escaped JSON-LD", () => {
    const head = renderHead();
    expect(head).toMatch(/<title>Intervenia — .+<\/title>/);
    expect(head).toContain('rel="canonical"');
    expect(head).toContain('property="og:image"');
    expect(head).toContain('content="es_AR"');
    expect(head).toContain('type="application/ld+json"');
    expect(serializeJsonLd({ a: "</script>" })).not.toContain("</script>");
  });

  it("describes the product and every FAQ in structured data", () => {
    const graph = getStructuredData()["@graph"];
    expect(graph.map((node) => node["@type"])).toEqual([
      "WebSite",
      "SoftwareApplication",
      "FAQPage",
    ]);
    const faq = graph[2] as { mainEntity: unknown[] };
    expect(faq.mainEntity).toHaveLength(FAQ.items.length);
  });

  it("puts the whole pitch in llms.txt", () => {
    const text = renderLlmsTxt();
    expect(text.startsWith("# Intervenia\n\n> ")).toBe(true);
    for (const item of FAQ.items) expect(text).toContain(item.question);
    expect(text).toContain("/#demo");
  });
});
