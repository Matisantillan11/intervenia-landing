import { SITE_NAME, SITE_URL } from "~/app/_constants/site";
import { FAQ, META } from "~/app/landing/_constants/landing-copy";

/**
 * Builds the page's schema.org graph: the website, the product as a
 * SoftwareApplication, and the FAQ, all from the same copy the page renders.
 *
 * @returns A JSON-LD object ready to serialize.
 */
export function getStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        description: META.description,
        inLanguage: "es-AR",
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#product`,
        name: SITE_NAME,
        description: META.description,
        url: `${SITE_URL}/`,
        image: `${SITE_URL}/og.png`,
        applicationCategory: "HealthApplication",
        operatingSystem: "Web",
        inLanguage: "es-AR",
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: FAQ.items.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };
}

/**
 * Serializes JSON-LD for an inline script, escaping `<` so no string can close the tag.
 *
 * @param data - The JSON-LD object.
 * @returns Script-safe JSON.
 */
export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
