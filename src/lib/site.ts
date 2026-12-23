/**
 * Site-wide facts. Anything a recruiter could cross-check against the resume
 * or LinkedIn lives in this file or in resume.ts, never inline in a page, so
 * there is exactly one place to update when something changes.
 */

export const NAME = "Shivang Rathore";
export const BASE_URL = "https://shivangrathore.com";

/**
 * The role line. Matches the summary of the full stack resume, which is the
 * default one linked from this site: backend is the depth, the frontend is
 * range. Change both together.
 */
export const ROLE = "Backend-leaning full stack engineer";

/** <title> for the homepage. Under 60 characters or Google cuts it. */
export const HOME_TITLE = `${NAME} · Backend and Full Stack Engineer`;

/** Default meta description, roughly 155 characters. */
export const DESCRIPTION =
  "Backend-leaning full stack engineer in India. Go, PostgreSQL, gRPC and RabbitMQ behind TypeScript and Next.js. Open to full-time roles, remote or relocation.";

export const EMAIL = "hello@shivangrathore.com";
export const GITHUB_URL = "https://github.com/shivangrathore";
export const LINKEDIN_URL = "https://www.linkedin.com/in/shivangrathore";
export const X_URL = "https://x.com/wiper_dev";
export const X_HANDLE = "@wiper_dev";
export const SOURCE_URL = "https://github.com/shivangrathore/portfolio";

/**
 * Both PDFs are the no-phone-number exports from ~/Development/resume. The
 * first is the default (full stack, backend-leaning); the second is for
 * backend-only roles. Copy fresh exports over these after every resume change.
 */
export const RESUME_URL = "/resume.pdf";
export const RESUME_BACKEND_URL = "/resume-backend.pdf";

/**
 * Availability, as the resume and the application fact sheet state it. A
 * recruiter filters on location and notice period before anything else, so
 * both are answered wherever a call to action appears.
 */
export const LOCATION = "India";
export const WORK_MODE = "Open to relocation and remote";
/** How soon I can start. NOTICE is the phrase; NOTICE_PERIOD is the bare value for labelled fields. */
export const NOTICE_PERIOD = "15 days";
export const NOTICE = `${NOTICE_PERIOD}' notice`;
export const OPEN_TO = "Open to full-time roles";

export const GA_ID = "G-QJ71GZCPK6";

/** Search console ownership tokens. Empty renders nothing. */
export const GOOGLE_SITE_VERIFICATION = "";
export const BING_SITE_VERIFICATION = "";

export const NAV = [
  { name: "Work", href: "/work/" },
  { name: "Writing", href: "/blog/" },
  { name: "About", href: "/about/" },
] as const;
