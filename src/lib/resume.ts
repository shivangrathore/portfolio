/**
 * The resume, as data.
 *
 * Every line here is taken from the exports in ~/Development/resume/exported
 * (resume.md and resume-backend.md, both 2026-12-23). Where the two variants
 * carry different bullets, this file holds the union, ordered backend first.
 * One exception: Finalist's second bullet says the same thing two ways in the
 * two variants, so this file keeps only the full stack wording.
 *
 * The bullets are reworded into the first person ("I built…"), at Shivang's
 * request on 2026-12-23, so the site reads in Shivang's own voice. The facts,
 * numbers and titles must still match the resume exactly.
 *
 * The rule that overrides everything else: never write a number or a title
 * here that is not on the resume. Recruiters read the PDF, then this site,
 * then LinkedIn, and a mismatch costs more than a smaller number would.
 *
 * Official title at Hauldrive is "Full Stack Engineer (Contract)". "Leads
 * backend engineering" may appear in bullets and prose, never as the title.
 */

export type Role = {
  title: string;
  org: string;
  orgNote?: string;
  url?: string;
  /** One line on what the organisation is, for a reader who has never heard of it. */
  context?: string;
  start: string;
  end: string;
  location: string;
  /** One line for the homepage timeline. Facts from the bullets only. */
  summary?: string;
  bullets: string[];
  /** How many bullets the homepage shows before linking to /about/. */
  homeBullets?: number;
  stack?: string[];
  caseStudy?: string;
};

export const experience: Role[] = [
  {
    title: "Full Stack Engineer (Contract)",
    org: "Hauldrive",
    orgNote: "formerly Flightkite",
    url: "https://hauldrive.com",
    context: "Fleet-compliance SaaS for UK transport operators",
    start: "Jul 2025",
    end: "Present",
    location: "Remote",
    summary:
      "I lead backend engineering in a team of four: the Go services, billing, auth and the UK government integrations. I also built the fleet, admin and workshop apps.",
    bullets: [
      "I lead backend engineering for a 4-engineer team, including code review",
      "I built the Go monolith, then led its split into 5 gRPC microservices with a transactional outbox",
      "I ran the Oct 2026 production cutover; it now serves 4 UK fleet operators, 100 drivers and 120+ vehicles",
      "I made the RabbitMQ publishers and consumers self-healing, with reconnect and backoff",
      "I built the fleet, admin and workshop apps in Next.js and TanStack Query",
      "I shipped Stripe subscription billing and dunning",
      "I built multi-tenant RBAC with JWT, TOTP and WebAuthn passkeys",
      "I integrated the DVLA and MOT government APIs through a rate-limited async queue",
      "I implemented the EU driving-hours rules for the tachograph product",
      "I ship with unit tests and CI/CD",
    ],
    homeBullets: 5,
    stack: [
      "Go",
      "gRPC",
      "PostgreSQL",
      "RabbitMQ",
      "Redis",
      "Traefik",
      "Next.js",
      "TypeScript",
      "Stripe",
    ],
    caseStudy: "hauldrive",
  },
  {
    title: "Independent Developer",
    org: "Self-directed",
    start: "Aug 2024",
    end: "Jun 2025",
    location: "Remote",
    summary:
      "I created ChaiLang, a programming language with Hindi keywords, and built a code runner that sandboxes each job in Docker.",
    bullets: [
      "I created ChaiLang, a programming language with Hindi keywords: lexer, parser and interpreter in Go",
      "I built an online code runner that queues jobs in Redis and runs each in a Docker sandbox",
      "I built a multiplayer Monopoly prototype in Godot, with a FastAPI lobby that starts a game server per match",
    ],
    stack: ["Go", "TypeScript", "Express.js", "Redis", "Docker", "Godot"],
  },
];

export type Project = {
  name: string;
  role: string;
  url: string;
  urlLabel: string;
  period: string;
  summary: string;
  bullets: string[];
  stack: string[];
  caseStudy?: string;
};

export const projects: Project[] = [
  {
    // Co-founded, per Shivang (Dec 2026). Never "Founder".
    name: "Finalist",
    role: "Co-founder",
    url: "https://finalist.live",
    urlLabel: "finalist.live",
    period: "2025 – Present",
    summary: "Scrim and tournament platform for Indian esports communities",
    bullets: [
      "135 scrims and 40 tournaments have run on it, for 1,300+ teams",
      "I lead engineering with one other developer: a Go API, four Next.js apps and a Python Discord bot",
      "Its Discord bot is fed by server-sent events from a backend outbox",
    ],
    stack: ["Go", "PostgreSQL", "Redis", "Python", "Next.js", "TypeScript"],
    caseStudy: "finalist",
  },
  {
    name: "Pokémon Bot",
    role: "Co-creator, sole developer",
    url: "https://pokemonbot.com",
    urlLabel: "pokemonbot.com",
    period: "2020 – 2022",
    summary: "Pokémon collection game on Discord",
    bullets: [
      "I was its sole developer until the 2022 handover: game logic, sharding and a Rust image-processing module",
      "It now runs in 130K+ Discord servers under its current owner",
    ],
    stack: ["Python", "discord.py", "MongoDB", "Redis", "Rust"],
  },
];

/**
 * The production proof strip on the homepage. Figures match the resume and
 * carry the date they were counted, because they will drift.
 *
 * Finalist's numbers come from api.finalist.live/api/v1/public/stats; recheck
 * there before raising them. The Pokémon Bot figure is today's count under
 * its current owner, and has to say so: the growth since the 2022 handover is
 * not mine to claim.
 */
export const COUNTED = "Nov 2026";

export type Production = {
  name: string;
  url: string;
  host: string;
  what: string;
  /** Rendered large. Keep short. */
  figure: string;
  /** What the figure counts, and the rest of the numbers. */
  detail: string;
  role: string;
  href?: string;
};

export const production: Production[] = [
  {
    name: "Hauldrive",
    url: "https://hauldrive.com",
    host: "hauldrive.com",
    what: "Fleet-compliance SaaS, UK",
    figure: "4 operators",
    detail: "100 drivers and 120+ vehicles, on the five-service platform cut over in Oct 2026",
    role: "Full Stack Engineer (Contract), leading backend",
    href: "/work/hauldrive/",
  },
  {
    name: "Finalist",
    url: "https://finalist.live",
    host: "finalist.live",
    what: "Esports scrims and tournaments, India",
    figure: "1,300+ teams",
    detail: "135 scrims and 40 tournaments run, 3,400+ registrations",
    role: "Co-founder, engineering lead",
    href: "/work/finalist/",
  },
  {
    name: "Pokémon Bot",
    url: "https://pokemonbot.com",
    host: "pokemonbot.com",
    what: "Collection game on Discord",
    figure: "130K+ servers",
    detail: "Today's count, under its current owner. I was its sole developer until the 2022 handover",
    role: "Co-creator, sole developer 2020 – 2022",
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Languages",
    items: ["Go", "TypeScript", "JavaScript", "Python", "SQL"],
  },
  {
    group: "Backend",
    items: [
      "Gin",
      "gRPC",
      "REST APIs",
      "RabbitMQ",
      "WebSockets (Socket.IO)",
      "Node.js",
      "Express.js",
    ],
  },
  {
    group: "Databases",
    items: ["PostgreSQL", "Redis", "MongoDB", "Prisma"],
  },
  {
    group: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS"],
  },
  {
    group: "Infrastructure",
    items: ["Docker", "Linux", "Git", "GitHub Actions", "AWS S3"],
  },
];

export const education = {
  degree: "Bachelor of Computer Applications (BCA)",
  school: "LNCT University",
  place: "Bhopal, India",
  period: "2021 – 2024",
};
