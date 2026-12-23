import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";
import { TOPICS } from "./lib/topics";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    /** The <title> in search results, when the headline alone doesn't say what the post covers. */
    seoTitle: z.string().optional(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    topic: z.enum(TOPICS).optional(),
    /** Shown on the homepage. Keep it to the four or five strongest. */
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

/**
 * Long-form write-ups, served under /work/. The files stay in case-studies/
 * so their history follows them; the URL is what changed.
 */
const caseStudies = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/case-studies" }),
  schema: z.object({
    title: z.string(),
    /** Short name used in cards and breadcrumbs, e.g. "Hauldrive". */
    name: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    role: z.string(),
    /** Who else was involved. Credit is part of the record. */
    team: z.string().optional(),
    timeline: z.string(),
    stack: z.array(z.string()).default([]),
    /** The three or four decisions a skimming reader should leave with. */
    highlights: z.array(z.string()).default([]),
    github: z.string().url().optional(),
    demo: z.string().url().optional(),
    /** Blog post ids listed under "Related writing", in order. */
    related: z.array(z.string()).default([]),
    order: z.number().default(0),
    draft: z.boolean().default(false),
  }),
});

/** Smaller public builds, each with a repository a reader can open. */
const projects = defineCollection({
  loader: glob({ pattern: "**/*.yml", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    year: z.string(),
    language: z.string(),
    technologies: z.array(z.string()),
    highlights: z.array(z.string()).default([]),
    github: z.string().url(),
    order: z.number().default(0),
  }),
});

export const collections = { blog, caseStudies, projects };
