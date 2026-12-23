"use client";

import { useEffect } from "react";

/* What animates in on scroll, and how. Order matters: the first match wins. */
const plan: [string, string][] = [
  ["main > section > h2, .pin > h2, .mail", "wipe"],
  [".cards > li", "tilt"],
  [".more li, .garden > header", "left"],
  [".experience > ol > li", "right"],
  [".community, .plot", "zoom"],
  [".path li, .skills .tools li", "pop"],
  [".offers > li", "tilt"],
  [".panel, .take, .faq details, .hire > .lead, .skills > ul:not(.sky) > li, .contact nav, .contact > p", "rise"],
];

/* Scroll motion for the whole page. Without scripting, or with reduced motion, nothing here runs
   and every block is simply visible. */
export function Motion() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    root.dataset.motion = "on";

    const seen = new Set<Element>();
    const waiting: HTMLElement[] = [];
    for (const [selector, kind] of plan) {
      document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        if (el.getBoundingClientRect().top < innerHeight * 0.9) return; // already on screen: leave it be
        const place = Array.prototype.indexOf.call(el.parentElement?.children ?? [], el);
        el.dataset.rv = kind;
        el.style.setProperty("--rv-wait", `${Math.min(place, 8) * (kind === "pop" ? 35 : 80)}ms`);
        waiting.push(el);
      });
    }
    const done = (el: HTMLElement) => { delete el.dataset.rv; delete el.dataset.in; el.style.removeProperty("--rv-wait"); };
    // A wiped block is clipped away to nothing, which an observer cannot see, so its parent is watched instead.
    const groups = new Map<Element, HTMLElement[]>();
    for (const el of waiting) {
      const key = el.dataset.rv === "wipe" && el.parentElement ? el.parentElement : el;
      groups.set(key, [...(groups.get(key) ?? []), el]);
    }
    const watch = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        watch.unobserve(e.target);
        for (const el of groups.get(e.target) ?? []) {
          el.dataset.in = "";
          setTimeout(() => done(el), 1800);
        }
      }
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0 });
    groups.forEach((_, key) => watch.observe(key));

    const skies = Array.from(document.querySelectorAll<HTMLElement>(".sky.far"));
    let queued = false;
    const paint = () => {
      queued = false;
      const tall = innerHeight;
      const reach = root.scrollHeight - tall;
      root.style.setProperty("--page", String(reach > 0 ? Math.min(1, scrollY / reach) : 0));
      root.style.setProperty("--hp", String(Math.min(1, scrollY / tall)));
      for (const sky of skies) {
        const box = sky.parentElement!.getBoundingClientRect();
        if (box.bottom < -200 || box.top > tall + 200) continue;
        const off = box.top + box.height / 2 - tall / 2;
        sky.style.setProperty("--shift", `${Math.max(-140, Math.min(140, off * -0.16)).toFixed(1)}px`);
      }
    };
    const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(paint); } };
    paint();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      watch.disconnect();
      waiting.forEach(done);
      delete root.dataset.motion;
    };
  }, []);
  return <i className="meter" aria-hidden="true" />;
}
