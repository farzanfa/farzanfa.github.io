"use client";

import { useState } from "react";
import { Button } from "@astryxdesign/core/Button";
import { links } from "@/lib/portfolio";
import { Sky } from "./tool";

export function Contact() {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setDone(true);
      setTimeout(() => setDone(false), 1500);
    } catch {
      /* clipboard blocked: the address is on screen to select */
    }
  };
  return (
    <section id="contact" className="container contact" aria-labelledby="contact-title">
      <Sky flip names={["Gmail", "GitHub", "Kubernetes", "AWS", "Docker", "Prometheus", "Claude", "Azure", "Google Cloud", "ChatGPT"]} />
      <h2 id="contact-title">Let’s talk</h2>
      <a className="mail" href={`mailto:${links.email}`}>{links.email}</a>
      <nav aria-label="Contact">
        <Button label={done ? "Copied" : "Copy email"} variant="primary" size="lg" onClick={copy} />
        <Button label="LinkedIn" size="lg" href={links.linkedin} />
        <Button label="GitHub" size="lg" href={links.github} />
      </nav>
      <p>Based in Trivandrum, Kerala, India (IST, UTC+05:30). I usually reply within 24 hours.</p>
    </section>
  );
}
