// @ts-check
import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { remarkReadingTime } from "./plugins/remark-reading-time.mjs";
import { rehypeTableRowHeaders } from "./plugins/rehype-table-row-headers.mjs";
import { shikiContrast } from "./plugins/shiki-contrast.mjs";

// Last-modified dates for content pages, read from frontmatter, so the sitemap
// reports when a page changed rather than when the site was last built.
function contentLastmod() {
  const map = {};
  for (const [dir, base] of [
    ["src/content/blog", "/blog"],
    ["src/content/case-studies", "/work"],
  ]) {
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir)) {
      if (!/\.mdx?$/.test(file)) continue;
      const raw = fs.readFileSync(path.join(dir, file), "utf8");
      const date =
        raw.match(/^updatedDate:\s*["']?([\d-]+)/m)?.[1] ??
        raw.match(/^pubDate:\s*["']?([\d-]+)/m)?.[1];
      if (date) map[`${base}/${file.replace(/\.mdx?$/, "")}/`] = date;
    }
  }
  return map;
}

const LASTMOD = contentLastmod();

const PRIORITY = [
  [/^\/$/, 1.0, "weekly"],
  [/^\/(work|blog)\/$/, 0.9, "weekly"],
  [/^\/work\/.+/, 0.9, "monthly"],
  [/^\/about\/$/, 0.8, "monthly"],
  [/^\/blog\/.+/, 0.7, "monthly"],
];

/*
  v6 removed the freelance pages (/services, /hire/*, /contact), moved case
  studies from /case-studies/* to /work/*, and dropped the posts written for
  founders buying freelance work. Every old URL that was ever public lands
  somewhere useful instead of on a 404.
*/
const HIRE_SLUGS = [
  "ai-engineer",
  "backend-optimization",
  "go-developer",
  "python-developer",
  "mvp-developer",
  "nextjs-developer",
];

const redirects = {
  "/resume/": "/resume.pdf",
  "/services/": "/",
  "/hire/": "/",
  ...Object.fromEntries(HIRE_SLUGS.map((s) => [`/hire/${s}/`, "/"])),
  "/contact/": "/#contact",
  "/case-studies/": "/work/",
  "/case-studies/hauldrive/": "/work/hauldrive/",
  "/case-studies/finalist/": "/work/finalist/",
  "/blog/infinite-scroll-react-js/": "/blog/",
  "/blog/freelancer-agency-or-first-hire/": "/blog/",
  "/blog/judging-a-developer-when-youre-not-technical/": "/blog/",
  "/blog/what-an-mvp-costs-in-india/": "/blog/",
};

// https://astro.build/config
export default defineConfig({
  site: "https://shivangrathore.com",
  trailingSlash: "always",
  redirects,
  devToolbar: { enabled: false },
  build: {
    // One small stylesheet, needed before anything paints: inline it and save
    // the round trip on the first view.
    inlineStylesheets: "always",
  },
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !Object.keys(redirects).some((from) => page.endsWith(from)),
      serialize(item) {
        const pathname = new URL(item.url).pathname;
        const rule = PRIORITY.find(([re]) => re.test(pathname));
        if (rule) {
          item.priority = rule[1];
          item.changefreq = rule[2];
        }
        const lastmod = LASTMOD[pathname];
        if (lastmod) item.lastmod = new Date(lastmod).toISOString();
        return item;
      },
    }),
  ],
  markdown: {
    remarkPlugins: [remarkReadingTime],
    rehypePlugins: [rehypeTableRowHeaders],
    shikiConfig: {
      // Both themes are emitted as CSS variables and global.css picks one,
      // so code follows the page between light and dark.
      themes: { light: "vitesse-light", dark: "vitesse-dark" },
      defaultColor: false,
      wrap: false,
      // Raise token colours to 4.5:1 on --code-bg (light and dark) without
      // changing their hue.
      transformers: [shikiContrast({ light: "#fafafa", dark: "#0e0e11" })],
    },
  },
});
