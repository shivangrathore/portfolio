/**
 * Things that broke in production, and what fixed them.
 *
 * A hiring manager learns more from one honest bug story than from a skills
 * list, because it shows the work rather than describing it. Each entry here
 * is either on the resume or written up in a published post; nothing is
 * reconstructed from memory. If a story is not on one of those two, it does
 * not go here.
 */
export type Incident = {
  title: string;
  /** One sentence for the homepage card: what changed. */
  short: string;
  /** What happened, and why. */
  cause: string;
  /** What changed afterwards. */
  fix: string;
  where: string;
  /** The full write-up, when there is one. */
  href?: string;
};

export const incidents: Incident[] = [
  {
    title: "A RabbitMQ channel died and nothing complained",
    short:
      "Publishers and consumers now reconnect, watch for close events and re-consume under a supervisor with backoff.",
    cause:
      "A dropped channel stopped DVLA checks going through the queue, and they quietly fell back onto the synchronous request path.",
    fix: "Publishers and consumers now reconnect on their own. They watch for close events and re-consume under a supervisor with backoff.",
    where: "Hauldrive",
  },
  {
    title: "Drivers received data meant for managers",
    short:
      "The role check ran after c.Next(), when the handler had already responded. Authorization now aborts the chain first.",
    cause:
      "A Gin middleware ran its role check after calling c.Next(), so by the time the check failed, the handler had already written the response.",
    fix: "In Gin, everything after c.Next() runs after the handler. Authorization has to finish, and abort the chain, before it.",
    where: "Hauldrive",
  },
  {
    title: "A clock change moved a month of invoices",
    short:
      "Billing now compares calendar dates, not instants, and the regression test mixes timezones the way production does.",
    cause:
      "When British Summer Time started, devices on accounts that began on the 1st were billed a month late. The period start was built in Europe/London; the device start date came out of Postgres at UTC midnight, an hour later.",
    fix: "Billing now compares calendar dates, not instants, and the regression test mixes timezones the way production does. The old tests built both sides with one helper, which is why they stayed green.",
    where: "Hauldrive",
    href: "/blog/timezone-bug-that-skipped-invoices/",
  },
  {
    title: "Three endpoints ignored the tenant",
    short:
      "The fix took an afternoon. An audit of every route and one isolation test keep a fourth from appearing.",
    cause:
      "Code written before the product was multi-tenant resolved records by id alone, so any signed-in user could read, rename or delete another company's configuration by guessing ids.",
    fix: "The fix took an afternoon. Keeping a fourth from appearing took an audit of every route and one isolation test that runs against all of them.",
    where: "Multi-tenant SaaS",
    href: "/blog/tenant-isolation-is-an-audit/",
  },
  {
    title: "Renaming a column silenced a live scrim",
    short:
      "The bot lost its database connection. It reads the outbox through an API now, and anything unacknowledged is replayed.",
    cause:
      "The Discord bot read Postgres directly, which made every table it touched a public API with no versioning. A routine migration took down announcements mid-event.",
    fix: "The bot lost its database connection. It reads the transactional outbox through three API routes (snapshot, server-sent event stream, ack), and anything unacknowledged is replayed.",
    where: "Finalist",
    href: "/blog/bot-should-not-share-your-database/",
  },
];
