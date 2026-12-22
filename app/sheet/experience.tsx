"use client";

import type { CSSProperties } from "react";
import { Collapsible, CollapsibleGroup } from "@astryxdesign/core/Collapsible";
import { roles } from "@/lib/portfolio";

const FIRST = 2021;
const LAST = 2027;
const at = (year: number, month: number) => (((year - FIRST) * 12 + month - 1) / ((LAST - FIRST) * 12)) * 100;
const years = Array.from({ length: LAST - FIRST }, (_, i) => FIRST + i);

/* Each row carries its own bar on a shared 2021 to 2026 scale. `now` comes from the server so both renders agree. */
export function Experience({ now }: { now: [number, number] }) {
  return (
    <section id="experience" className="container experience" aria-labelledby="experience-title">
      <h2 id="experience-title">Where I have worked since 2021</h2>
      <ol className="scale" aria-hidden="true">
        {years.map((y) => <li key={y} className="num">{y}</li>)}
      </ol>
      <CollapsibleGroup type="multiple" defaultValue={["0"]} hasDividers className="ledger">
        {roles.map((r, i) => {
          const from = at(...r.start);
          const [endYear, endMonth] = r.end ?? now;
          const to = Math.min(100, at(endYear, endMonth + 1));
          return (
            <Collapsible
              key={r.company + r.role}
              value={String(i)}
              trigger={
                <span className="role">
                  <span className="role-name">
                    <strong>{r.company}</strong>
                    <span>{r.role}</span>
                  </span>
                  <span className="role-track">
                    <span className="role-bar" data-open={!r.end || undefined} style={{ "--from": `${from}%`, "--to": `${100 - to}%` } as CSSProperties} />
                  </span>
                  <span className="role-period">{r.period}</span>
                </span>
              }
            >
              <section className="role-body" aria-label={`${r.role} at ${r.company}`}>
                <p className="role-place">{r.place}</p>
                <ul>{r.notes.map((n) => <li key={n}>{n}</li>)}</ul>
              </section>
            </Collapsible>
          );
        })}
      </CollapsibleGroup>
    </section>
  );
}
