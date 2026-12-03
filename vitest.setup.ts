import "@testing-library/jest-dom/vitest";

// jsdom has no matchMedia. Answer as a reduced-motion visitor, so GSAP stays off
// and specs see the static page (motion is checked in Chromium by `pnpm audit:a11y`).
window.matchMedia = (query: string) =>
  ({
    matches: query.endsWith(": reduce)"),
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }) as MediaQueryList;
