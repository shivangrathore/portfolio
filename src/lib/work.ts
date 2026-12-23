/**
 * The homepage's work section and proof strip, as data.
 *
 * Same rule as resume.ts: every number and title here is on the resume. The
 * screenshots are public product pages, with demo or sample data:
 *
 * - Hauldrive: hauldrive.com/tour, the fleet app's office dashboard (one of
 *   the three Next.js apps on the resume). Not the driver app, which is not
 *   mine to claim.
 * - Finalist: finalist.live, the organizer's Today screen.
 */
import type { ImageMetadata } from "astro";
import hauldriveDashboard from "@/assets/work/hauldrive-dashboard.webp";
import finalistToday from "@/assets/work/finalist-today.webp";
import { COUNTED } from "@/lib/resume";

export type Feature = {
  name: string;
  url: string;
  host: string;
  role: string;
  period: string;
  /** What the product is, for someone who has never heard of it. */
  what: string;
  /** What I did, in two sentences. */
  summary: string;
  /** The rest of what I built there, written as prose: this is a record, not a feature list. */
  built: string;
  stack: string[];
  image: ImageMetadata;
  alt: string;
  caption: string;
  /** Background behind the screenshot. */
  tone: "blue" | "lime";
  caseStudy?: string;
};

export const features: Feature[] = [
  {
    name: "Hauldrive",
    url: "https://hauldrive.com",
    host: "hauldrive.com",
    role: "Full Stack Engineer (Contract)",
    period: "Jul 2025 – Present",
    what: "Fleet and tachograph compliance for UK transport operators.",
    summary:
      "I lead backend engineering in a team of four. I built the original Go monolith, split it into five gRPC services with a transactional outbox over RabbitMQ, and ran the production cutover in Oct 2026.",
    built:
      "I also built the Stripe billing and dunning, multi-tenant RBAC with JWT, TOTP and WebAuthn passkeys, and the DVLA and MOT checks behind a rate-limited async queue. On the frontend, the fleet, admin and workshop apps are mine, in Next.js.",
    stack: ["Go", "gRPC", "PostgreSQL", "RabbitMQ", "Redis", "Next.js", "Stripe"],
    image: hauldriveDashboard,
    alt: "Hauldrive's fleet dashboard showing vehicles active, drivers on shift, open faults, today's activity and compliance alerts, with demo data",
    caption: "The fleet app's office dashboard, demo data",
    tone: "blue",
    caseStudy: "/work/hauldrive/",
  },
  {
    name: "Finalist",
    url: "https://finalist.live",
    host: "finalist.live",
    role: "Co-founder",
    period: "2025 – Present",
    what: "Scrims and tournaments for esports communities in India.",
    summary:
      "I co-founded it and lead its engineering with one other developer. 135 scrims and 40 tournaments have run on it, for 1,300+ teams.",
    built:
      "The backend is a Go API on Gin, sqlc, Redis and WebSockets, with a Discord bot fed by server-sent events from an outbox. Four Next.js apps share one set of UI, API and i18n packages, and it all runs self-hosted on Docker Compose and Coolify.",
    stack: ["Go", "PostgreSQL", "Redis", "Python", "Next.js", "TypeScript"],
    image: finalistToday,
    alt: "Finalist Manage's Today screen showing events today, teams this week, fill rate, a live scrim, missing results and what is up next, with sample data",
    caption: "Finalist Manage, the organizer's Today screen, sample data",
    tone: "lime",
    caseStudy: "/work/finalist/",
  },
];

export type Stat = {
  figure: string;
  label: string;
  detail: string;
};

/**
 * The proof strip under the hero: one number per product, counted on the
 * date in COUNTED. Hauldrive leads with drivers because its other counts
 * (4 operators, 5 services) look small set as big figures.
 */
export const stats: Stat[] = [
  {
    figure: "100",
    label: "drivers on Hauldrive",
    detail: "at 4 UK fleet operators running 120+ vehicles",
  },
  {
    figure: "1,300+",
    label: "teams on Finalist",
    detail: "135 scrims and 40 tournaments run",
  },
  {
    figure: "130K+",
    label: "Discord servers",
    detail: "run Pokémon Bot today, under its current owner",
  },
];

export { COUNTED };
