import { builds, community, faq, links, offers, roles, services, site, skills } from "@/lib/portfolio";

export const dynamic = "force-static";

/* A plain-text summary of the site for AI assistants, built from the same data as the page. */
export function GET() {
  const text = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    site.summary,
    "",
    `- Roles: ${site.roles.join(", ")}`,
    "- Location: Bangalore (Bengaluru), India. Indian Standard Time, UTC+05:30",
    `- Email: ${links.email}`,
    `- Website: ${site.url}`,
    `- LinkedIn: ${links.linkedin}`,
    `- GitHub: ${links.github}`,
    "",
    "## Available for",
    ...offers.map((o) => `- ${o.name}: ${o.detail}`),
    "",
    "## Problems I can take on",
    ...services.map((s) => `- ${s.name}: ${s.detail}`),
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
    `- Lead Organizer, AWS User Group Trivandrum (${links.userGroup}), 2026 to now: restarted the group, grew it past 500 members within two meetups, runs monthly meetups with 200+ registrations for the latest. AWS Community Builder.`,
    ...community.map((c) => `- ${c.name}: ${c.role}, ${c.years}`),
    "",
    "## Questions and answers",
    ...faq.flatMap((f) => [`### ${f.q}`, f.a, ""]),
  ].join("\n");
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
