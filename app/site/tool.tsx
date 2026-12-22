/* Marks live in public/logos.svg. Tools without one are shown as text only. */
const marks = new Set(["AWS", "Google Cloud", "Azure", "EC2", "S3", "EKS", "ECS", "Kubernetes", "Docker", "Helm", "Istio", "ArgoCD", "Rancher", "Jenkins", "GitHub Actions", "GitLab CI/CD", "GitLab", "Bitbucket Pipelines", "Terraform", "Ansible", "Flyway", "Grafana", "Prometheus", "Linux", "Bash", "Git", "GitHub", "MySQL", "Go", "Gmail"]);
const slug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export function Mark({ name, className }: { name: string; className?: string }) {
  if (!marks.has(name)) return null;
  return <svg className={className ?? "mark"} viewBox="0 0 24 24" aria-hidden="true"><use href={`/logos.svg#${slug(name)}`} /></svg>;
}

export function Tools({ names }: { names: string[] }) {
  return (
    <ul className="tools">
      {names.map((n) => <li key={n}><Mark name={n} />{n}</li>)}
    </ul>
  );
}
