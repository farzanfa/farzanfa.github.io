"use client";

import { useState } from "react";
import {
  Branches, Cabinet, Drawer, Hub, Phosphor, Plot, Relay, Riffle, Settle, Slow, Stack,
} from "@lucasmarkes/hairline/react";
import { builds, type FigureName } from "@/lib/portfolio";

const figures: Record<FigureName, typeof Cabinet> = {
  cabinet: Cabinet, relay: Relay, stack: Stack, branches: Branches, phosphor: Phosphor,
  riffle: Riffle, plot: Plot, slow: Slow, drawer: Drawer, hub: Hub, settle: Settle,
} as Record<FigureName, typeof Cabinet>;

export function Work() {
  const [active, setActive] = useState(0);
  const build = builds[active];
  const Figure = figures[build.figure];

  return (
    <section id="work" className="container work" aria-labelledby="work-title">
      <h2 id="work-title">Eleven systems I have built or run</h2>
      <figure className="fig work-fig">
        <Figure key={build.figure} play label={`Line drawing for ${build.title}`} />
      </figure>
      <ol className="work-list">
        {builds.map((b, i) => (
          <li key={b.title} data-active={i === active || undefined}>
            <h3>
              <button type="button" aria-expanded={i === active} aria-controls={`build-${i}`} onClick={() => setActive(i)}>
                {b.title}
                {b.year && <time className="num" dateTime={b.year}>{b.year}</time>}
              </button>
            </h3>
            <p id={`build-${i}`} className="work-detail" hidden={i !== active}>{b.detail}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
