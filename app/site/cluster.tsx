"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@astryxdesign/core/Button";
import { TextInput } from "@astryxdesign/core/TextInput";
import { supabase } from "@/lib/supabase";
import { Sky } from "./tool";

type Pod = { id: number; flower_type: number };
const KEY = "garden-planted"; // the garden's own flag: one entry per visitor, flower then or pod now
const SHOWN = 1000;
const PER_NODE = 50;
const NAME_KEY = "pod-name";
const ID_KEY = "pod-id";
const LETTERS = "bcdfghjklmnpqrstvwxz2456789"; // the letters Kubernetes itself uses: no vowels, so no accidental words
const code = () => Array.from({ length: 5 }, () => LETTERS[Math.floor(Math.random() * LETTERS.length)]).join("");
const NEAR = 350; // a visitor's own pod lands among the first 350 spots, which every screen size shows

/* A fixed scatter: each pod's spot comes from its id, so the cluster looks the same on every visit
   and a new pod lands somewhere in the middle of it, not in a corner. */
const spot = (id: number) => (Math.imul(id ^ (id >>> 15), 2654435761) >>> 0) / 4294967296;
const scatter = (pods: Pod[], mine: number | null) => {
  const rest = pods.filter((p) => p.id !== mine).sort((a, b) => spot(a.id) - spot(b.id));
  const own = pods.find((p) => p.id === mine);
  if (own) rest.splice(Math.floor(spot(own.id) * Math.min(rest.length, NEAR)), 0, own);
  return rest;
};

/* A visitor's name as a pod name: lower case letters, digits and dashes, 16 at most. Nothing else gets through. */
const slug = (name: string) =>
  name.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 16).replace(/-+$/, "");

/* The visitors' cluster. Every visitor deploys one pod, in the same Supabase table the flower garden used,
   so the count carries on from the flowers. The newest 1,000 are drawn, scattered, 50 to a node. */
export function Cluster() {
  const [pods, setPods] = useState<Pod[]>([]);
  const [total, setTotal] = useState(0);
  const [state, setState] = useState<"loading" | "ready" | "offline">("loading");
  const [deployed, setDeployed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [mine, setMine] = useState<number | null>(null);
  const [lines, setLines] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [saved, setSaved] = useState("");
  const [tail, setTail] = useState("");
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    setDeployed(localStorage.getItem(KEY) === "true");
    setTail(code());
    setSaved(localStorage.getItem(NAME_KEY) ?? "");
    const own = Number(localStorage.getItem(ID_KEY));
    if (own) setMine(own);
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
    const given = slug(name) && `${slug(name)}-${tail}`;
    const pod = given || `visitor-${total + 1}-${tail}`;
    setLines([`$ kubectl run ${pod} --image=hello`]);
    // The table has no name column, so the name rides in its unused text field. If the database
    // refuses a name there, the visitor is still counted, and the name stays on their own device.
    const row = (color: string) =>
      supabase
        .from("flowers")
        .insert({ x: 5 + Math.random() * 90, y: 8 + Math.random() * 84, flower_type: Math.floor(Math.random() * 6), color })
        .select("id, flower_type")
        .single();
    let { data, error } = await row(given || "#1e1e1e");
    if (error && given) ({ data, error } = await row("#1e1e1e"));
    setBusy(false);
    if (error || !data) {
      setLines((l) => [...l, "Error: the cluster did not answer. Try again in a minute."]);
      return;
    }
    localStorage.setItem(KEY, "true");
    localStorage.setItem(NAME_KEY, pod);
    localStorage.setItem(ID_KEY, String(data.id));
    setSaved(pod);
    const made = data;
    setPods((p) => [made, ...p].slice(0, SHOWN));
    setTotal((n) => n + 1);
    setMine(made.id);
    setDeployed(true);
    const say = (text: string, wait: number) => timers.current.push(setTimeout(() => setLines((l) => [...l, text]), wait));
    say(`pod/${pod} created`, 0);
    say(`$ kubectl get pod ${pod}`, 700);
    say(`${pod}   1/1   Running`, 1400);
  };

  const count = total.toLocaleString("en-IN");
  const status =
    state === "loading" ? "Connecting to the cluster…"
    : state === "offline" ? "The cluster is not reachable right now."
    : `${count} ${total === 1 ? "pod" : "pods"} deployed by visitors.`;
  const placed = scatter(pods, mine);
  const nodes = Array.from({ length: Math.ceil(placed.length / PER_NODE) }, (_, n) => placed.slice(n * PER_NODE, (n + 1) * PER_NODE));

  return (
    <section id="playground" className="container garden" aria-labelledby="cluster-title">
      <Sky names={["Kubernetes", "Docker", "Helm", "ArgoCD", "Istio", "Prometheus", "Grafana", "Linux", "AWS", "Terraform"]} />
      <header>
        <h2 id="cluster-title">Deploy a pod before you go</h2>
        <p className="lead">This cluster belongs to my visitors. Everyone gets one pod. Name yours and deploy it.</p>
        {!deployed && (
          <TextInput label="Name your pod" placeholder="your name" isOptional value={name} onChange={setName} onEnter={deploy} size="lg" autoComplete="given-name" autoCapitalize="off" hasSpellCheck={false} isDisabled={state !== "ready" || busy} containerClassName="pod-name" />
        )}
        <Button label={deployed ? (saved ? `${saved} is running` : "Your pod is running") : slug(name) ? `Deploy ${slug(name)}-${tail}` : "Deploy my pod"} variant={deployed ? undefined : "primary"} size="lg" isDisabled={deployed || state !== "ready"} isLoading={busy} onClick={deploy} />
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
