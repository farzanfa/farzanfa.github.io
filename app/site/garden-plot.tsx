"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { Button } from "@astryxdesign/core/Button";
import { supabase } from "@/lib/supabase";
import { Sky } from "./tool";

type Flower = { id: number; x: number; y: number; flower_type: number };
const KEY = "garden-planted";

/* Shows the latest 1,000. Same Supabase table and one-flower-per-visitor rule as the original garden. */
export function GardenPlot() {
  const [flowers, setFlowers] = useState<Flower[]>([]);
  const [total, setTotal] = useState(0);
  const [state, setState] = useState<"loading" | "ready" | "offline">("loading");
  const [planted, setPlanted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");

  useEffect(() => {
    setPlanted(localStorage.getItem(KEY) === "true");
    supabase
      .from("flowers")
      .select("id, x, y, flower_type", { count: "exact" })
      .order("created_at", { ascending: false })
      .limit(1000)
      .then(({ data, count, error }) => {
        if (data) setFlowers(data);
        setTotal(count ?? data?.length ?? 0);
        setState(error ? "offline" : "ready");
      });
  }, []);

  const plant = async (x: number, y: number) => {
    if (planted || busy || state !== "ready") return;
    setBusy(true);
    const { data, error } = await supabase
      .from("flowers")
      .insert({ x, y, flower_type: Math.floor(Math.random() * 6), color: "#1e1e1e" })
      .select("id, x, y, flower_type")
      .single();
    setBusy(false);
    if (error || !data) {
      setNote("That did not go through. Try again in a minute.");
      return;
    }
    localStorage.setItem(KEY, "true");
    setFlowers((f) => [...f, data]);
    setTotal((n) => n + 1);
    setPlanted(true);
    setNote("Thanks for planting.");
  };

  const onPlot = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    plant(((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100);
  };

  const status =
    state === "loading" ? "Loading the garden…"
    : state === "offline" ? "The garden is not reachable right now."
    : `${total.toLocaleString("en-IN")} ${total === 1 ? "flower" : "flowers"} planted by visitors.`;

  return (
    <section id="playground" className="container garden" aria-labelledby="garden-title">
      <Sky names={["Go", "Linux", "Git", "Terraform", "Helm", "Grafana", "Istio", "MySQL", "GitLab", "Prometheus"]} />
      <header>
        <h2 id="garden-title">Plant a flower before you go</h2>
        <p className="lead">Click anywhere in the garden. One flower per visitor.</p>
        <Button
          label={planted ? "You planted one" : "Plant one for me"}
          size="lg"
          isDisabled={planted || state !== "ready"}
          isLoading={busy}
          onClick={() => plant(5 + Math.random() * 90, 8 + Math.random() * 84)}
        />
        <p className="garden-status" role="status">{status} {note}</p>
      </header>
      <figure className="plot" data-open={(!planted && state === "ready") || undefined} onClick={onPlot} aria-label={`Community garden. ${status}`}>
        {flowers.map((f) => (
          <img key={f.id} src="/pixel-flower.svg" alt="" width={281} height={380} style={{ left: `${f.x}%`, top: `${f.y}%` }} />
        ))}
      </figure>
    </section>
  );
}
