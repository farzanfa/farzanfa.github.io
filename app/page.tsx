import { community, learning, links, skills } from "@/lib/portfolio";
import { Hero } from "./sheet/hero";
import { Work } from "./sheet/work";
import { Experience } from "./sheet/experience";
import { GardenPlot } from "./sheet/garden-plot";
import { Contact } from "./sheet/contact";
import { MenuLinks } from "./sheet/menu";

export default function Home() {
  const today = new Date();
  const now: [number, number] = [today.getUTCFullYear(), today.getUTCMonth() + 1];

  return (
    <>
      <header className="container bar" id="top">
        <a href="/" className="wordmark" aria-label="Farzan F A, home">Farzan F A</a>
        <MenuLinks />
      </header>

      <main>
        <Hero />

        <section id="about" className="container about" aria-labelledby="about-title">
          <figure className="fig portrait" data-slot="portrait">
            <img src="/farzanfa.jpeg" alt="Farzan, smiling, seated in a wood-panelled room" width={1500} height={1125} />
          </figure>
          <article>
            <h2 id="about-title">I turn brittle deploys into reliable, observable systems</h2>
            <p className="lead">I think, then I build. That means automating everything, prototyping pipelines, and growing the AWS community in Trivandrum.</p>
            <ul className="facts">
              <li><strong>2+</strong><p>years of DevOps, across cloud, containers and CI/CD</p></li>
              <li><strong>21</strong><p>Google Cloud skill badges</p></li>
            </ul>
          </article>
        </section>

        <Work />
        <Experience now={now} />

        <section id="community" className="band" aria-labelledby="community-title">
          <article className="container community">
            <header>
              <img src="/aws-user-group-leader-700.png" alt="AWS User Group Leader badge" width={606} height={700} />
              <h2 id="community-title">I lead the AWS user group in Trivandrum</h2>
              <p className="lead">Meetups, talks and hands-on workshops, as an AWS Community Builder. If you build with AWS in Kerala, come say hi.</p>
              <a href={links.userGroup} target="_blank" rel="noopener noreferrer">awsugtrivandrum.in</a>
            </header>
            <ul className="before">
              {community.map((c) => (
                <li key={c.name}>
                  <h3>{c.name}</h3>
                  <p>{c.role}</p>
                  <p className="num">{c.years}</p>
                </li>
              ))}
            </ul>
          </article>
        </section>

        <section id="skills" className="container skills" aria-labelledby="skills-title">
          <h2 id="skills-title">What I reach for, layer by layer</h2>
          <table>
            <thead><tr><th scope="col">Layer</th><th scope="col">Tools</th></tr></thead>
            <tbody>
              {skills.map((s) => (
                <tr key={s.group}><th scope="row">{s.group}</th><td>{s.tools.join(", ")}</td></tr>
              ))}
            </tbody>
          </table>
          <h3>Studied</h3>
          <ul className="learning">{learning.map((l) => <li key={l}>{l}</li>)}</ul>
        </section>

        <GardenPlot />
        <Contact />
      </main>

      <footer className="container close">
        <p className="signoff">Made in Trivandrum, Kerala, with chai and curiosity.</p>
        <p>
          © 2026 Farzan F A, <a href="https://farzanfa.com">farzanfa.com</a>. Built with{" "}
          <a href="https://www.anthropic.com/claude-code" target="_blank" rel="noopener noreferrer">Claude Code</a>, shipped on{" "}
          <a href="https://vercel.com" target="_blank" rel="noopener noreferrer">Vercel</a>. Line drawings by{" "}
          <a href="https://hairline.lucasmarkes.com" target="_blank" rel="noopener noreferrer">Hairline</a>. The first version was inspired by{" "}
          <a href="https://yanliuportfolio.vercel.app" target="_blank" rel="noopener noreferrer">Yan Liu’s portfolio</a>.
        </p>
        <a href="#top">Back to top</a>
      </footer>
    </>
  );
}
