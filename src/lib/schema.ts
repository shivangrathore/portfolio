import {
  BASE_URL,
  NAME,
  DESCRIPTION,
  EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  X_URL,
} from "./site";

/** Absolute URL with a trailing slash, matching the canonical tag and sitemap. */
export const abs = (path: string) => {
  const url = new URL(path, BASE_URL);
  if (!url.pathname.endsWith("/") && !url.pathname.includes(".")) url.pathname += "/";
  return url.href;
};

const PERSON_ID = `${BASE_URL}/#person`;
const SITE_ID = `${BASE_URL}/#website`;

export const person = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: NAME,
  url: `${BASE_URL}/`,
  image: `${BASE_URL}/og/home.png`,
  jobTitle: "Software Engineer",
  description: DESCRIPTION,
  email: `mailto:${EMAIL}`,
  address: { "@type": "PostalAddress", addressCountry: "IN" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "LNCT University" },
  sameAs: [GITHUB_URL, LINKEDIN_URL, X_URL],
  knowsAbout: [
    "Go",
    "PostgreSQL",
    "gRPC",
    "RabbitMQ",
    "Redis",
    "TypeScript",
    "React",
    "Next.js",
    "Microservices",
    "Event-driven architecture",
    "Multi-tenant SaaS",
    "Billing systems",
  ],
};

export const website = {
  "@type": "WebSite",
  "@id": SITE_ID,
  url: `${BASE_URL}/`,
  name: NAME,
  description: DESCRIPTION,
  inLanguage: "en",
  publisher: { "@id": PERSON_ID },
};

/** The trail excludes the home crumb; it is prepended here. */
export function breadcrumbs(trail: { name: string; path: string }[]) {
  const items = [{ name: "Home", path: "/" }, ...trail];
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}

export function article(opts: {
  type: "BlogPosting" | "Article";
  path: string;
  title: string;
  description: string;
  pubDate: Date;
  updatedDate?: Date;
  tags?: string[];
  image?: string;
}) {
  return {
    "@type": opts.type,
    "@id": `${abs(opts.path)}#article`,
    headline: opts.title,
    description: opts.description,
    url: abs(opts.path),
    datePublished: opts.pubDate.toISOString(),
    dateModified: (opts.updatedDate ?? opts.pubDate).toISOString(),
    author: { "@id": PERSON_ID },
    publisher: { "@id": PERSON_ID },
    isPartOf: { "@id": SITE_ID },
    mainEntityOfPage: abs(opts.path),
    inLanguage: "en",
    ...(opts.tags?.length ? { keywords: opts.tags.join(", ") } : {}),
    ...(opts.image ? { image: abs(opts.image) } : {}),
  };
}

/**
 * One @graph per page, with Person and WebSite always present so @id refs
 * resolve. `image` is the URL of the built portrait; without one, Person keeps
 * the preview card.
 */
export function graph(nodes: object[], opts: { image?: string } = {}) {
  return {
    "@context": "https://schema.org",
    "@graph": [opts.image ? { ...person, image: opts.image } : person, website, ...nodes],
  };
}
