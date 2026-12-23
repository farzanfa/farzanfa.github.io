import { faq, links, offers, roles, services, site, skills } from "@/lib/portfolio";

/* Structured data: tells search engines and AI assistants, in their own format, who this page is about. */
export function StructuredData() {
  const now = roles.find((r) => !r.end);
  const person = {
    "@type": "Person",
    "@id": `${site.url}/#person`,
    name: site.name,
    givenName: "Farzan",
    url: site.url,
    image: `${site.url}/farzanfa.jpeg`,
    email: `mailto:${links.email}`,
    jobTitle: now?.role ?? site.roles[0],
    description: site.summary,
    worksFor: now && { "@type": "Organization", name: now.company },
    address: { "@type": "PostalAddress", addressLocality: site.place.city, addressRegion: site.place.region, addressCountry: site.place.country },
    sameAs: [links.linkedin, links.github],
    knowsAbout: [...site.roles, "Site Reliability Engineering", "DevOps", "Platform Engineering", ...skills.flatMap((s) => s.tools)],
    hasOccupation: site.roles.map((name) => ({ "@type": "Occupation", name })),
    memberOf: { "@type": "Organization", name: "AWS User Group Trivandrum", url: links.userGroup },
    makesOffer: offers.map((o) => ({ "@type": "Offer", name: o.name, description: o.detail, itemOffered: { "@type": "Service", name: `${o.name}: SRE, DevOps and platform engineering`, description: services.map((s) => s.name).join(". ") } })),
  };
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      person,
      { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.name, inLanguage: "en", publisher: { "@id": person["@id"] } },
      { "@type": "ProfilePage", "@id": `${site.url}/#profile`, url: site.url, name: site.title, description: site.description, isPartOf: { "@id": `${site.url}/#website` }, about: { "@id": person["@id"] }, mainEntity: { "@id": person["@id"] } },
      { "@type": "FAQPage", "@id": `${site.url}/#faq`, mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }} />;
}
