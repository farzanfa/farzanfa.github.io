"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@astryxdesign/core/Button";
import { links } from "@/lib/portfolio";
import { supabase } from "@/lib/supabase";
import { Mark, Sky } from "./tool";

const PODS = 24;
const SHIFT = 30; // seconds on call
const TICK = 100; // ms
const RESTART = 450; // ms a pod takes to come back

type Pod = "up" | "down" | "restarting";
type Phase = "idle" | "live" | "done";
const KEY = "garden-planted"; // the garden's own flag, so someone who planted a flower is not counted twice

const fresh = (): Pod[] => Array.from({ length: PODS }, () => "up");

const verdict = (score: number) =>
  score >= 99 ? "Two nines and counting. Are you hiring, or should I be?"
  : score >= 95 ? "A solid on-call shift. Nobody got paged twice."
  : score >= 85 ? "Production wobbled, but it lived."
  : "That was an outage. Everyone gets one.";

/* A 30-second on-call shift: pods crash, the visitor restarts them, uptime is the score. */
export function Uptime() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [pods, setPods] = useState<Pod[]>(fresh);
  const [left, setLeft] = useState(SHIFT);
  const [score, setScore] = useState(100);
  const game = useRef({ pods: fresh(), ticks: 0, healthy: 0 });
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    if (phase !== "live") return;
    const g = game.current;
    const beat = setInterval(() => {
      g.ticks += 1;
      const gone = (g.ticks * TICK) / 1000;
      // crashes come faster as the shift goes on
      if (Math.random() < 0.07 + 0.11 * (gone / SHIFT)) {
        const alive = g.pods.flatMap((p, i) => (p === "up" ? [i] : []));
        if (alive.length) g.pods[alive[Math.floor(Math.random() * alive.length)]] = "down";
      }
      g.healthy += g.pods.filter((p) => p === "up").length / PODS;
      setPods([...g.pods]);
      setScore((g.healthy / g.ticks) * 100);
      setLeft(Math.max(0, SHIFT - gone));
      if (gone >= SHIFT) setPhase("done");
    }, TICK);
    return () => clearInterval(beat);
  }, [phase]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // The shared visitor count. It lives in the same table the flower garden used, so the number carries on
  // from where the garden left it: one row per visitor, added when their first shift ends.
  const [total, setTotal] = useState<number | null>(null);
  const [mine, setMine] = useState<number | null>(null);
  useEffect(() => {
    supabase.from("flowers").select("id", { count: "exact", head: true }).then(({ count, error }) => { if (!error && count !== null) setTotal(count); });
  }, []);
  useEffect(() => {
    if (phase !== "done" || total === null || localStorage.getItem(KEY) === "true") return;
    localStorage.setItem(KEY, "true");
    supabase
      .from("flowers")
      .insert({ x: 5 + Math.random() * 90, y: 8 + Math.random() * 84, flower_type: Math.floor(Math.random() * 6), color: "#1e1e1e" })
      .then(({ error }) => {
        if (error) { localStorage.removeItem(KEY); return; }
        setTotal(total + 1);
        setMine(total + 1);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  const start = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    game.current = { pods: fresh(), ticks: 0, healthy: 0 };
    setPods(fresh());
    setLeft(SHIFT);
    setScore(100);
    setPhase("live");
  };

  const restart = (i: number) => {
    const g = game.current;
    if (phase !== "live" || g.pods[i] !== "down") return;
    g.pods[i] = "restarting";
    setPods([...g.pods]);
    timers.current.push(setTimeout(() => { if (g.pods[i] === "restarting") g.pods[i] = "up"; }, RESTART));
  };

  const shown = score.toFixed(1);
  return (
    <section id="playground" className="container garden" aria-labelledby="uptime-title">
      <Sky names={["Kubernetes", "Prometheus", "Grafana", "Docker", "Helm", "Linux", "Istio", "ArgoCD", "AWS", "Terraform"]} />
      <header>
        <h2 id="uptime-title">Keep production up</h2>
        <p className="lead">You’re on call for 30 seconds. Pods will crash. Click a red one to restart it.</p>
        <Button label={phase === "idle" ? "Start my shift" : phase === "live" ? "Shift in progress" : "Take another shift"} variant={phase === "done" ? undefined : "primary"} size="lg" isDisabled={phase === "live"} onClick={start} />
        <dl className="shift">
          <dt>Uptime</dt><dd>{shown}%</dd>
          <dt>Time left</dt><dd>{left.toFixed(1)}s</dd>
        </dl>
        <p className="garden-status" role="status">
          {total !== null && `${total.toLocaleString("en-IN")} ${total === 1 ? "visitor" : "visitors"} so far.`}
          {mine !== null && ` You are number ${mine.toLocaleString("en-IN")}.`}
        </p>
      </header>
      <figure className="plot cluster" data-phase={phase} aria-label="A cluster of 24 pods">
        <ol className="pods">
          {pods.map((p, i) => (
            <li key={i}>
              <button type="button" data-pod={p} aria-label={`Pod ${i + 1}, ${p === "up" ? "running" : p === "down" ? "crashed, restart it" : "restarting"}`} aria-disabled={phase !== "live" || p !== "down"} onClick={() => restart(i)}>
                {p === "up" ? <Mark name="Kubernetes" className="pod-mark" /> : p === "down" ? "!" : "…"}
              </button>
            </li>
          ))}
        </ol>
        {phase === "done" && (
          <figcaption role="status">
            <strong>{shown}% uptime</strong>
            <p>{verdict(score)} You kept production at {shown}%. I do this for a living.</p>
            <Button label="Email me" variant="primary" size="lg" href={`mailto:${links.email}`} />
          </figcaption>
        )}
      </figure>
    </section>
  );
}
