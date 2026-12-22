"use client";

import { Terrain } from "@lucasmarkes/hairline/react";
import { Button } from "@astryxdesign/core/Button";
import { links } from "@/lib/portfolio";

export function Hero() {
  return (
    <section className="container hero" aria-labelledby="hero-title">
      <header>
        <h1 id="hero-title">Farzan F A keeps production calm at 3&nbsp;am</h1>
        <p className="lead">Site reliability engineer at JIFFY.ai, and AWS user group lead in Trivandrum.</p>
        <nav className="actions" aria-label="Start here">
          <Button label="Email me" variant="primary" size="lg" href={`mailto:${links.email}`} />
          <Button label="See the work" size="lg" href="#work" />
        </nav>
      </header>
      <figure className="fig hero-fig">
        <Terrain play intensity={0.7} label="Line drawing: a field of eighty-one pillars that rise around the pointer" />
      </figure>
    </section>
  );
}
