import { builds, community, faq, links, offers, roles, services, site, skills } from "@/lib/portfolio";

export const dynamic = "force-static";

/* A plain-text summary of the site for AI assistants, built from the same data as the page. */
export function GET() {
  const text = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `- Roles: ${site.roles.join(", ")}`,
    "- Location: Trivandrum (Thiruvananthapuram), Kerala, India. Indian Standard Time, UTC+05:30",
    `- Email: ${links.email}`,
    `- Website: ${site.url}`,
    `- LinkedIn: ${links.linkedin}`,
    `- GitHub: ${links.github}`,
    "",
    "## Available for",
    ...offers.map((o) => `- ${o.name}: ${o.detail}`),
    "",
    "## What I take on",
    ...services.map((s) => `- ${s}`),
    "",
    "## Experience",
    ...roles.flatMap((r) => [`### ${r.role}, ${r.company} (${r.place}), ${r.period}`, ...r.notes.map((n) => `- ${n}`), ""]),
    "## Things I have built and run",
    ...builds.map((b) => `- ${b.title}${b.year ? ` (${b.year})` : ""}: ${b.detail} Tools: ${b.tools.join(", ")}.`),
    "",
    "## Toolkit",
    ...skills.map((s) => `- ${s.group}: ${s.tools.join(", ")}`),
    "",
    "## Community",
    `- AWS User Group Leader, Trivandrum (${links.userGroup}), and AWS Community Builder`,
    ...community.map((c) => `- ${c.name}: ${c.role}, ${c.years}`),
    "",
    "## Questions and answers",
    ...faq.flatMap((f) => [`### ${f.q}`, f.a, ""]),
  ].join("\n");
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
