import { SITE_NAME, SITE_URL } from "~/app/_constants/site";
import {
  DEMO,
  FAQ,
  FEATURES,
  HERO,
  META,
  PILLARS,
  PROBLEM,
  PROOF,
  SECURITY,
  STEPS,
} from "~/app/landing/_constants/landing-copy";
import type { LandingItem } from "~/app/landing/_types/landing-copy";

const bullets = (items: LandingItem[]) =>
  items.map((item) => `- **${item.title}**: ${item.body}`);

/**
 * Builds llms.txt (https://llmstxt.org): the whole landing as plain Markdown
 * for AI assistants, from the same copy the page renders so it never drifts.
 *
 * @returns The Markdown document.
 */
export function renderLlmsTxt() {
  return [
    `# ${SITE_NAME}`,
    "",
    `> ${META.description}`,
    "",
    `${HERO.title} ${HERO.titleAccent} ${HERO.lead}`,
    "",
    `- Sitio: ${SITE_URL}/`,
    `- ${DEMO.cta}: ${SITE_URL}/#demo`,
    "",
    `## ${PROOF.title}`,
    "",
    PROOF.lead,
    "",
    `> ${PROOF.quote} (${PROOF.quoteSource})`,
    "",
    ...PROOF.items.map((item) => `- ${item}`),
    "",
    `## ${PROBLEM.title}`,
    "",
    PROBLEM.lead,
    "",
    ...bullets(PROBLEM.items),
    "",
    `## ${FEATURES.title}`,
    "",
    FEATURES.lead,
    "",
    ...FEATURES.groups.flatMap((group) => [
      `### ${group.title}`,
      "",
      group.lead,
      "",
      ...bullets(group.items),
      "",
    ]),
    "",
    `## ${PILLARS.title}`,
    "",
    ...bullets(PILLARS.items),
    "",
    `## ${STEPS.title}`,
    "",
    ...STEPS.items.map(
      (step, index) => `${index + 1}. **${step.title}**: ${step.body}`,
    ),
    "",
    `## ${SECURITY.title}`,
    "",
    SECURITY.lead,
    "",
    ...bullets(SECURITY.items),
    "",
    `## ${FAQ.title}`,
    "",
    ...FAQ.items.flatMap((item) => [
      `### ${item.question}`,
      "",
      item.answer,
      "",
    ]),
  ].join("\n");
}
