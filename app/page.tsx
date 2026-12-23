import { Button } from "@astryxdesign/core/Button";
import { builds, community, faq, learning, links, offers, roles, services, skills } from "@/lib/portfolio";
import { Contact } from "./site/contact";
import { GardenPlot } from "./site/garden-plot";
import { MenuLinks } from "./site/menu";
import { Motion } from "./site/motion";
import { Pipeline } from "./site/pipeline";
import { StructuredData } from "./site/structured-data";
import { Mark, Sky, Tools } from "./site/tool";

export default function Home() {
  return (
    <>
      <StructuredData />
      <Motion />
      <header className="bar">
        <nav className="container" aria-label="Main">
          <a href="#home" className="wordmark"><img src="/logo.svg" alt="" width={40} height={40} />Farzan F A</a>
          <MenuLinks />
        </nav>
      </header>

      <main>
        <section id="about" className="container hero" aria-labelledby="hero-title">
          <ul className="sky" aria-hidden="true">
            {["Kubernetes", "Docker", "Terraform", "Grafana", "ArgoCD", "Helm", "GitHub Actions", "Prometheus"].map((n) => <li key={n}><Mark name={n} className="sky-mark" /></li>)}
          </ul>
          <Sky names={["AWS", "Claude", "EC2", "ChatGPT", "S3", "GitHub", "EKS", "Linux", "ECS", "Go"]} />
          <h1 id="hero-title">Ship fast. <br />Stay up. <br />Sleep well.</h1>
          <p className="lead">I’m Farzan, an <strong>SRE, DevOps and platform engineer</strong> keeping Kubernetes running in production.</p>
          <nav aria-label="Next steps">
            <Button label="Email me" variant="primary" size="lg" href={`mailto:${links.email}`} />
            <Button label="See my work" size="lg" href="#work" />
          </nav>
          <figure className="lid">
            <picture className="lid-photo">
              <img src="/farzanfa.jpeg" alt="Farzan, smiling, in a grey-green shirt" width={1500} height={1125} fetchPriority="high" />
            </picture>
            <ul className="stickers" role="list" aria-label="Credentials">
              <li className="sticker sticker-aws">
                <img src="/aws-user-group-leader-700.png" alt="AWS User Group Leader badge" width={606} height={700} />
              </li>
            </ul>
            <ul className="clouds" role="list" aria-label="Clouds I work on">
              <li className="cloud cloud-gcp"><Mark name="Google Cloud" className="cloud-mark" />Google Cloud</li>
              <li className="cloud cloud-aws"><Mark name="AWS" className="cloud-mark" />AWS</li>
              <li className="cloud cloud-azure"><Mark name="Azure" className="cloud-mark" />Azure</li>
            </ul>
          </figure>
        </section>

        <Pipeline />

        <section id="work" className="container work" aria-labelledby="work-title">
          <Sky names={["Kubernetes", "Terraform", "EKS", "Helm", "Istio", "Ansible", "Go", "Gmail", "Grafana", "Rancher"]} />
          <h2 id="work-title">Things I’ve built and run</h2>
          <ul className="cards">
            {builds.slice(0, 7).map((b) => (
              <li key={b.title}>
                <Mark name={b.tools[0]} className="art" />
                <h3>{b.title}</h3>
                <p>{b.detail}</p>
                <footer><Tools names={b.tools} />{b.year && <time>{b.year}</time>}</footer>
              </li>
            ))}
          </ul>
          <ul className="more">
            {builds.slice(7).map((b) => (
              <li key={b.title}><Mark name={b.tools[0]} /><h3>{b.title}</h3><p>{b.detail}</p></li>
            ))}
          </ul>
        </section>

        <section id="experience" className="container experience" aria-labelledby="experience-title">
          <Sky flip names={["Linux", "Bash", "Rancher", "Go", "MySQL", "Jenkins", "Docker", "Kubernetes", "AWS", "Git"]} />
          <h2 id="experience-title">Where I’ve worked</h2>
          <ol>
            {roles.map((r) => (
              <li key={r.company + r.role} data-now={!r.end || undefined}>
                <p className="period">{r.period}</p>
                <article>
                  <h3>{r.role}</h3>
                  <p className="company">{r.company}, {r.place}</p>
                  <p className="note">{r.notes[0]}</p>
                  {r.notes.length > 1 && (
                    <details>
                      <summary><b className="more-label">Show more</b><b className="less-label">Show less</b><small className="visually-hidden"> about {r.role} at {r.company}</small></summary>
                      <ul>{r.notes.slice(1).map((n) => <li key={n}>{n}</li>)}</ul>
                    </details>
                  )}
                </article>
              </li>
            ))}
          </ol>
        </section>

        <section id="community" className="container" aria-labelledby="community-title">
          <Sky names={["AWS", "EC2", "S3", "ECS", "EKS", "Docker", "Claude", "ChatGPT", "Google Cloud", "Azure"]} />
          <article className="community">
            <header>
              <h2 id="community-title">I lead the AWS User Group in Trivandrum</h2>
              <p className="lead">We restarted the group in 2026 and passed 500 members within two meetups. I run a meetup every month with AWS and industry speakers, and the latest drew 200+ registrations. I’m also an AWS Community Builder.</p>
              <a className="group-link" href={links.userGroup} target="_blank" rel="noopener noreferrer">Visit awsugtrivandrum.in</a>
            </header>
            <img src="/aws-user-group-leader-700.png" alt="AWS User Group Leader badge" width={606} height={700} />
            <ul>
              {community.map((c) => (
                <li key={c.name}><h3>{c.name}</h3><p>{c.role}</p><p>{c.years}</p></li>
              ))}
            </ul>
          </article>
        </section>

        <section id="skills" className="container skills" aria-labelledby="skills-title">
          <Sky flip names={["Prometheus", "Grafana", "Flyway", "GitHub", "Bitbucket Pipelines", "Kubernetes", "Claude", "ChatGPT", "Terraform", "Ansible"]} />
          <h2 id="skills-title">My toolkit</h2>
          <ul>
            {skills.map((s) => <li key={s.group}><h3>{s.group}</h3><Tools names={s.tools} /></li>)}
            <li>
              <h3>Education and courses</h3>
              <ul className="learning">{learning.map((l) => <li key={l}>{l}</li>)}</ul>
            </li>
          </ul>
        </section>

        <section id="hire" className="container hire" aria-labelledby="hire-title">
          <Sky names={["Kubernetes", "AWS", "Terraform", "EKS", "GitHub Actions", "Grafana", "Docker", "ArgoCD", "Prometheus", "Linux"]} />
          <h2 id="hire-title">Hire me for SRE, DevOps and platform engineering</h2>
          <p className="lead">I’m open to full-time roles, contract projects and consulting. Tell me what is slow, fragile or keeping you up at night.</p>
          <ul className="offers">
            {offers.map((o) => <li key={o.name}><h3>{o.name}</h3><p>{o.detail}</p></li>)}
          </ul>
          <article className="take">
            <h3>What I can take on</h3>
            <ul>{services.map((s) => <li key={s}>{s}</li>)}</ul>
            <Button label="Email me about your project" variant="primary" size="lg" href={`mailto:${links.email}`} />
          </article>
          <article className="faq">
            <h3>Ask me before you hire me</h3>
            {faq.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
          </article>
        </section>

        <GardenPlot />
        <Contact />
      </main>

      <footer className="container close">
        <p>© 2026 Farzan F A. Made in Trivandrum with chai and curiosity.</p>
        <p>
          Built with <a href="https://www.anthropic.com/claude-code" target="_blank" rel="noopener noreferrer">Claude Code</a> on{" "}
          <a href="https://vercel.com" target="_blank" rel="noopener noreferrer">Vercel</a>. First version inspired by{" "}
          <a href="https://yanliuportfolio.vercel.app" target="_blank" rel="noopener noreferrer">Yan Liu</a>.
        </p>
      </footer>
    </>
  );
}
