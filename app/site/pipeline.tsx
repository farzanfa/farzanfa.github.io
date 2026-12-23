"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { stages } from "@/lib/portfolio";
import { Mark, Sky, Tools } from "./tool";

export function Pipeline() {
  const [on, setOn] = useState(3);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const pin = useRef<HTMLElement>(null);
  const stage = stages[on];

  // On a large screen the panel pins in place and scrolling walks through the stages.
  // The pin is CSS (position: sticky under [data-motion]); this only maps scroll distance to a stage.
  useEffect(() => {
    let last = -1;
    let queued = false;
    const read = () => {
      queued = false;
      const box = pin.current;
      const track = box?.parentElement;
      if (!box || !track) return;
      const style = getComputedStyle(box);
      if (style.position !== "sticky") { last = -1; return; }
      const range = track.offsetHeight - box.offsetHeight;
      if (range <= 0) return;
      const gone = (parseFloat(style.top) || 0) - track.getBoundingClientRect().top;
      const i = Math.max(0, Math.min(stages.length - 1, Math.floor((gone / range) * stages.length)));
      if (i !== last) { last = i; setOn(i); }
    };
    const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(read); } };
    const start = setTimeout(read, 0);
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => { clearTimeout(start); removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); };
  }, []);

  const onKey = (e: KeyboardEvent) => {
    const next = { ArrowRight: on + 1, ArrowLeft: on - 1, Home: 0, End: stages.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const i = (next + stages.length) % stages.length;
    setOn(i);
    tabs.current[i]?.focus();
  };

  return (
    <section id="pipeline" className="container pipeline" aria-labelledby="pipeline-title">
      <Sky flip names={["Git", "Jenkins", "GitHub Actions", "ArgoCD", "Docker", "GitLab", "Bitbucket Pipelines", "Flyway", "GitLab CI/CD", "Bash"]} />
      <article className="pin" ref={pin}>
      <h2 id="pipeline-title">From commit to production</h2>
      <article className="panel">
        <menu className="path" role="tablist" aria-label="Delivery stages" onKeyDown={onKey} style={{ "--done": on / (stages.length - 1) } as CSSProperties}>
          {stages.map((s, i) => (
            <li key={s.name} role="presentation">
              <button
                ref={(el) => { tabs.current[i] = el; }}
                type="button" role="tab" id={`stage-${i}`} aria-selected={i === on} aria-controls="stage-panel"
                tabIndex={i === on ? 0 : -1} data-done={i <= on || undefined} onClick={() => setOn(i)}
              >
                <i><Mark name={s.tools[0]} /></i>
                {s.name}
              </button>
            </li>
          ))}
        </menu>
        <section id="stage-panel" role="tabpanel" aria-labelledby={`stage-${on}`} className="stage" key={on}>
          <h3>{stage.title}</h3>
          <p>{stage.detail}</p>
          <Tools names={stage.tools} />
        </section>
      </article>
      </article>
    </section>
  );
}
