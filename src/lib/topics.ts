/**
 * Topics the writing index groups by. A post declares one in its frontmatter;
 * the order here is the order the sections appear on /blog/.
 */
export const TOPICS = [
  "Architecture",
  "Auth and multi-tenancy",
  "Data modelling",
  "Billing",
  "Algorithms",
] as const;

export type Topic = (typeof TOPICS)[number];
