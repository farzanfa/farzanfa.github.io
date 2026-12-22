"use client";

import { useState } from "react";
import { Button } from "@astryxdesign/core/Button";
import { links } from "@/lib/portfolio";

function Copy({ value, what }: { value: string; what: string }) {
  const [done, setDone] = useState(false);
  return (
    <Button
      label={done ? "Copied" : `Copy ${what}`}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setDone(true);
          setTimeout(() => setDone(false), 1500);
        } catch {
          /* clipboard blocked: the address is on screen to select */
        }
      }}
    />
  );
}

export function Contact() {
  return (
    <section id="contact" className="container contact" aria-labelledby="contact-title">
      <h2 id="contact-title">Tell me what keeps waking you up</h2>
      <ul className="title-block">
        <li className="c-mail">
          <h3>Email</h3>
          <a className="mail" href={`mailto:${links.email}`}>{links.email}</a>
          <p>Replies usually within 24 hours.</p>
          <Copy value={links.email} what="email" />
        </li>
        <li className="c-phone">
          <h3>Phone</h3>
          <a href={`tel:${links.phone}`} className="num">{links.phoneLabel}</a>
          <Copy value={links.phone} what="phone" />
        </li>
        <li><h3>LinkedIn</h3><a href={links.linkedin} target="_blank" rel="noopener noreferrer">in/farzanfa</a></li>
        <li><h3>GitHub</h3><a href={links.github} target="_blank" rel="noopener noreferrer">farzanfa</a></li>
        <li><h3>Based in</h3><p>Trivandrum, Kerala, India</p></li>
        <li><h3>Time zone</h3><p>IST, UTC+05:30</p></li>
      </ul>
    </section>
  );
}
