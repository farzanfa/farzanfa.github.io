"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@astryxdesign/core/Button";
import { supabase } from "@/lib/supabase";
import { Sky } from "./tool";

type Pod = { id: number; flower_type: number };
const KEY = "garden-planted"; // the garden's own flag: one entry per visitor, flower then or pod now
const SHOWN = 1000;
const PER_NODE = 50;

/* The visitors' cluster. Every visitor deploys one pod, in the same Supabase table the flower garden used,
   so the count carries on from the flowers. The newest 1,000 are drawn, newest first, 50 to a node. */
export function Cluster() {
  const [pods, setPods] = useState<Pod[]>([]);
  const [total, setTotal] = useState(0);
  const [state, setState] = useState<"loading" | "ready" | "offline">("loading");
  const [deployed, setDeployed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [mine, setMine] = useState<number | null>(null);
  const [lines, setLines] = useState<string[]>([]);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    setDeployed(localStorage.getItem(KEY) === "true");
    supabase
      .from("flowers")
      .select("id, flower_type", { count: "exact" })
      .order("created_at", { ascending: false })
      .limit(SHOWN)
      .then(({ data, count, error }) => {
        if (data) setPods(data);
        setTotal(count ?? data?.length ?? 0);
        setState(error ? "offline" : "ready");
      });
    return () => timers.current.forEach(clearTimeout);
  }, []);

  const deploy = async () => {
    if (deployed || busy || state !== "ready") return;
    setBusy(true);
    const name = `visitor-${total + 1}`;
    setLines([`$ kubectl run ${name} --image=hello`]);
    const { data, error } = await supabase
      .from("flowers")
      .insert({ x: 5 + Math.random() * 90, y: 8 + Math.random() * 84, flower_type: Math.floor(Math.random() * 6), color: "#1e1e1e" })
      .select("id, flower_type")
      .single();
    setBusy(false);
    if (error || !data) {
      setLines((l) => [...l, "Error: the cluster did not answer. Try again in a minute."]);
      return;
    }
    localStorage.setItem(KEY, "true");
    setPods((p) => [data, ...p].slice(0, SHOWN));
    setTotal((n) => n + 1);
    setMine(data.id);
    setDeployed(true);
    const say = (text: string, wait: number) => timers.current.push(setTimeout(() => setLines((l) => [...l, text]), wait));
    say(`pod/${name} created`, 0);
    say(`$ kubectl get pod ${name}`, 700);
    say(`${name}   1/1   Running`, 1400);
  };

  const count = total.toLocaleString("en-IN");
  const status =
    state === "loading" ? "Connecting to the cluster…"
    : state === "offline" ? "The cluster is not reachable right now."
    : `${count} ${total === 1 ? "pod" : "pods"} deployed by visitors.`;
  const nodes = Array.from({ length: Math.ceil(pods.length / PER_NODE) }, (_, n) => pods.slice(n * PER_NODE, (n + 1) * PER_NODE));

  return (
    <section id="playground" className="container garden" aria-labelledby="cluster-title">
      <Sky names={["Kubernetes", "Docker", "Helm", "ArgoCD", "Istio", "Prometheus", "Grafana", "Linux", "AWS", "Terraform"]} />
      <header>
        <h2 id="cluster-title">Deploy a pod before you go</h2>
        <p className="lead">This cluster belongs to my visitors. Everyone gets one pod. Deploy yours.</p>
        <Button label={deployed ? "Your pod is running" : "Deploy my pod"} variant={deployed ? undefined : "primary"} size="lg" isDisabled={deployed || state !== "ready"} isLoading={busy} onClick={deploy} />
        <p className="garden-status" role="status">{status}</p>
        {lines.length > 0 && <pre className="term" aria-live="polite">{lines.join("\n")}</pre>}
      </header>
      <figure className="plot cluster" aria-label={`The visitors' cluster. ${status}`}>
        <ol className="nodes">
          {nodes.map((node, n) => (
            <li key={n}>
              {node.map((p) => <i key={p.id} data-kind={p.flower_type % 6} data-mine={p.id === mine || undefined} />)}
            </li>
          ))}
        </ol>
      </figure>
    </section>
  );
}
