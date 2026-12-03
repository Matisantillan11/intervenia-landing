// Vite inlines these at build time, in both the client and the prerender (SSR) bundle.
const env = import.meta.env;

export const SITE_NAME = "Intervenia";

/** Production origin, no trailing slash. Canonical, OG, sitemap and llms.txt URLs are built from it. */
export const SITE_URL = (env.VITE_SITE_URL || "http://localhost:4173").replace(
  /\/$/,
  "",
);

/** The Intervenia web app's sign-in page ("Ingresar"); empty hides every "Ingresar" link. */
export const APP_URL = env.VITE_APP_URL || "";

/** Form backend that receives the demo request (a POST of FormData, answers JSON). */
export const CONTACT_FORM_URL = env.VITE_CONTACT_FORM_URL || "";

/** Public sales address, shown in the footer and when the demo form fails. */
export const CONTACT_EMAIL = env.VITE_CONTACT_EMAIL || "";
