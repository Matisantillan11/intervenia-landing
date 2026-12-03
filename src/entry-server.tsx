import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { APP_URL, CONTACT_FORM_URL, SITE_URL } from "~/app/_constants/site";
import LandingPage from "~/app/landing/page";

export { renderHead } from "~/app/landing/_utils/head";
export { renderLlmsTxt } from "~/app/landing/_utils/llms-txt";
export { APP_URL, CONTACT_FORM_URL, SITE_URL };

/**
 * Renders the landing to static HTML for the prerender step.
 *
 * @returns The app markup for `#root`.
 */
export function render() {
  return renderToString(
    <StrictMode>
      <LandingPage />
    </StrictMode>,
  );
}
