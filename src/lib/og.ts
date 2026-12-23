/**
 * Open Graph cards, one per page, rendered at build time.
 *
 * A link pasted into LinkedIn, Slack or WhatsApp is often the first thing a
 * recruiter sees of the site, so every page gets its own card with its own
 * title instead of one shared image. satori lays the card out as SVG and resvg
 * rasterises it; none of this ships to the browser.
 *
 * The colours are the dark theme's tokens. satori has no CSS variables, so
 * they are copied here and must move with global.css.
 */
import fs from "node:fs";
import path from "node:path";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";
import { getCollection } from "astro:content";
import { LOCATION, NOTICE, ROLE } from "./site";

const C = {
  bg: "#09090b",
  ink: "#fafafa",
  text: "#d4d4d8",
  muted: "#a1a1aa",
  faint: "#71717a",
  line: "#232328",
};

const FONT_DIR = path.join(process.cwd(), "src/assets/fonts/og");
const font = (file: string) => fs.readFileSync(path.join(FONT_DIR, file));
const fonts = [
  { name: "Geist", data: font("geist-latin-400-normal.woff"), weight: 400 as const, style: "normal" as const },
  { name: "Geist", data: font("geist-latin-600-normal.woff"), weight: 600 as const, style: "normal" as const },
  { name: "Geist Mono", data: font("geist-mono-latin-400-normal.woff"), weight: 400 as const, style: "normal" as const },
  { name: "Geist Mono", data: font("geist-mono-latin-500-normal.woff"), weight: 500 as const, style: "normal" as const },
];

export type OgCard = {
  /** Path without leading or trailing slashes, e.g. `blog/refresh-tokens`. */
  route: string;
  eyebrow: string;
  title: string;
  subtitle: string;
};

/** satori draws no ellipsis of its own, so long text is cut before layout. */
function clamp(text: string, max: number) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return clean.slice(0, clean.lastIndexOf(" ", max - 1)).trimEnd() + "…";
}

/** Plain objects in the shape satori expects, so this file needs no JSX. */
const el = (type: string, style: Record<string, unknown>, children?: unknown) => ({
  type,
  props: { style, children },
});

const layer = (style: Record<string, unknown>) =>
  el("div", { position: "absolute", top: 0, left: 0, width: 1200, height: 630, ...style });

function card(data: OgCard) {
  const title = clamp(data.title, 90);
  const size = title.length > 60 ? 60 : title.length > 36 ? 70 : 82;

  return el(
    "div",
    {
      position: "relative",
      display: "flex",
      width: "100%",
      height: "100%",
      backgroundColor: C.bg,
      fontFamily: "Geist",
      color: C.ink,
    },
    [
      // The site's blue, soft in the top corner.
      layer({
        backgroundImage:
          "radial-gradient(circle at 100% 0%, rgba(59,130,246,0.32) 0%, rgba(59,130,246,0) 45%)",
      }),
      el(
        "div",
        {
          position: "relative",
          display: "flex",
          flexDirection: "column",
          width: "100%",
          height: "100%",
          padding: "60px 72px 56px",
        },
        [
          el("div", { display: "flex", justifyContent: "space-between", alignItems: "center" }, [
            el("div", { fontSize: 32, fontWeight: 600, letterSpacing: -0.6 }, "Shivang Rathore"),
            el(
              "div",
              { fontFamily: "Geist Mono", fontSize: 21, color: C.faint, textTransform: "uppercase", letterSpacing: 1.5 },
              clamp(data.eyebrow, 40),
            ),
          ]),
          el(
            "div",
            { display: "flex", flexDirection: "column", flexGrow: 1, justifyContent: "center" },
            [
              el(
                "div",
                {
                  fontSize: size,
                  fontWeight: 600,
                  letterSpacing: -size * 0.04,
                  lineHeight: 1.05,
                  maxWidth: 1000,
                  textWrap: "balance",
                },
                title,
              ),
              el(
                "div",
                { marginTop: 28, fontSize: 28, lineHeight: 1.45, color: C.muted, maxWidth: 980 },
                clamp(data.subtitle, 170),
              ),
            ],
          ),
          el(
            "div",
            {
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              paddingTop: 26,
              borderTop: `1px solid ${C.line}`,
              fontFamily: "Geist Mono",
              fontSize: 21,
              color: C.text,
            },
            [
              el("div", {}, `${LOCATION} · remote or relocation · ${NOTICE}`),
              el("div", { color: C.ink, fontWeight: 500 }, "shivangrathore.com"),
            ],
          ),
        ],
      ),
    ],
  );
}

export async function renderOgCard(data: OgCard): Promise<Buffer> {
  const svg = await satori(card(data) as never, { width: 1200, height: 630, fonts });
  const png = new Resvg(svg, { fitTo: { mode: "width", value: 1200 }, background: C.bg })
    .render()
    .asPng();
  return Buffer.from(png);
}

const STATIC_CARDS: OgCard[] = [
  {
    route: "home",
    eyebrow: ROLE.toLowerCase(),
    title: "I lead backend engineering at Hauldrive and co-founded Finalist",
    subtitle:
      "Go and PostgreSQL services behind TypeScript and Next.js, for a UK fleet-compliance platform and an esports platform used by 1,300+ teams.",
  },
  {
    route: "work",
    eyebrow: "work",
    title: "Work I can take apart in an interview",
    subtitle:
      "A five-service fleet-compliance platform, an esports platform used by 1,300+ teams, and the smaller builds around them.",
  },
  {
    route: "blog",
    eyebrow: "writing",
    title: "Notes from building production backends",
    subtitle:
      "Architecture, auth, data modelling and billing, written from systems that shipped and the bugs they shipped with.",
  },
  {
    route: "about",
    eyebrow: "about",
    title: "Building software since 2019",
    subtitle:
      "From a Discord bot that now runs in 130K+ servers under its current owner, to leading backend engineering on a UK fleet-compliance platform.",
  },
];

let cached: OgCard[] | undefined;

export async function ogCards(): Promise<OgCard[]> {
  if (cached) return cached;
  const live = <T extends { data: { draft: boolean } }>(items: T[]) =>
    import.meta.env.DEV ? items : items.filter((i) => !i.data.draft);

  const posts = live(await getCollection("blog")).map((post) => ({
    route: `blog/${post.id}`,
    eyebrow: post.data.topic ? `writing · ${post.data.topic.toLowerCase()}` : "writing",
    title: post.data.title,
    subtitle: post.data.description,
  }));

  const studies = live(await getCollection("caseStudies")).map((study) => ({
    route: `work/${study.id}`,
    eyebrow: `case study · ${study.data.name.toLowerCase()}`,
    title: study.data.title,
    subtitle: study.data.description,
  }));

  cached = [...STATIC_CARDS, ...posts, ...studies];
  return cached;
}

/** The card for a page, falling back to the homepage card. */
export async function ogImageFor(pathname: string): Promise<string> {
  const route = pathname.replace(/^\/+|\/+$/g, "") || "home";
  const cards = await ogCards();
  return cards.some((c) => c.route === route) ? `/og/${route}.png` : "/og/home.png";
}
