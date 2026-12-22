/* Everything the page says, in one place. */

export const links = {
  email: "hello@farzanfa.com",
  phone: "+918714817223",
  phoneLabel: "+91 8714 817 223",
  linkedin: "https://www.linkedin.com/in/farzanfa",
  github: "https://github.com/farzanfa",
  userGroup: "https://awsugtrivandrum.in",
};

export type Build = { title: string; detail: string; year?: string; tools: string[] };

export const builds: Build[] = [
  { title: "EKS production upgrades", year: "2025", tools: ["EKS", "Kubernetes", "AWS"], detail: "Cluster upgrades on Amazon EKS, production included, with zero or minimal downtime through planning and backup strategies." },
  { title: "Istio service mesh", year: "2025", tools: ["Istio", "EKS"], detail: "Secure service-to-service traffic and traffic management across workloads on EKS." },
  { title: "Medical transcription in Go", year: "2025", tools: ["Go", "AWS", "Docker", "Terraform"], detail: "Real-time AWS Transcribe Medical over WebSockets, with storage on S3." },
  { title: "Mailweaver", year: "2025", tools: ["Gmail"], detail: "A bulk email web app: Gmail OAuth, CSV personalization, recipient management and real-time tracking." },
  { title: "GitHub Actions pipelines", year: "2025", tools: ["GitHub Actions", "Docker"], detail: "CI/CD for microservices, tuned for faster builds and more reliable deploys." },
  { title: "Grafana and Loki monitoring", year: "2024", tools: ["Grafana", "Loki"], detail: "Monitoring and logging at Feathersoft, for catching issues early and recovering faster." },
  { title: "Terraform modules", tools: ["Terraform", "AWS"], detail: "AWS infrastructure provisioned as code, with security practices enforced end to end." },
  { title: "Jenkins and Flyway releases", year: "2024", tools: ["Jenkins", "Flyway"], detail: "Version-controlled database migrations, automated inside the release pipeline." },
  { title: "Docker microservice templates", tools: ["Docker"], detail: "Containerized services, run across dev, staging and production." },
  { title: "Rancher cluster management", tools: ["Rancher"], detail: "Kubernetes clusters managed with Rancher and RKE." },
  { title: "ArgoCD GitOps workflow", tools: ["ArgoCD"], detail: "Clusters brought into line with what is in Git." },
];

export type Stage = { name: string; title: string; detail: string; tools: string[] };

/* The delivery path, told with work already listed on this page. */
export const stages: Stage[] = [
  { name: "Commit", title: "It starts in Git", detail: "Services, infrastructure and database migrations are all version-controlled, so every change can be reviewed.", tools: ["Git", "GitHub", "GitLab"] },
  { name: "Build", title: "Pipelines do the repetitive part", detail: "GitHub Actions for microservices at Nubinix. Jenkins with Flyway migrations at Feathersoft.", tools: ["GitHub Actions", "Jenkins", "Flyway", "Docker"] },
  { name: "Provision", title: "Infrastructure is code", detail: "AWS provisioned with Terraform, with security best practices enforced end to end.", tools: ["Terraform", "AWS", "Ansible"] },
  { name: "Run", title: "Kubernetes carries the load", detail: "Workloads on Amazon EKS behind an Istio mesh, upgraded in production with zero or minimal downtime.", tools: ["EKS", "Istio", "Helm", "ArgoCD"] },
  { name: "Observe", title: "Then I watch it", detail: "Grafana and Loki to catch issues early. SLOs, on-call and incident response at JIFFY.ai today.", tools: ["Grafana", "Prometheus", "Loki"] },
];

export type Role = {
  company: string;
  role: string;
  place: string;
  period: string;
  /* [year, month], inclusive. No end means the role is current. */
  start: [number, number];
  end?: [number, number];
  notes: string[];
};

export const roles: Role[] = [
  {
    company: "JIFFY.ai", role: "Site Reliability Engineer", place: "Trivandrum, India",
    period: "Mar 2026 to now", start: [2026, 3],
    notes: [
      "Owning reliability for production services: SLOs, on-call response and incident response.",
      "Tightening release safety with deeper CI/CD guards and progressive delivery.",
    ],
  },
  {
    company: "Nubinix Technologies", role: "DevOps Engineer", place: "Kochi, India",
    period: "May 2025 to Feb 2026", start: [2025, 5], end: [2026, 2],
    notes: [
      "Managed and optimized Kubernetes workloads on Amazon EKS, with an Istio service mesh for secure service-to-service traffic.",
      "Led EKS cluster upgrades, including production, with zero or minimal downtime through careful planning and backup strategies.",
      "Built an AWS Transcribe and Go integration for real-time speech-to-text in client applications.",
      "Provisioned AWS infrastructure with Terraform, enforcing security best practices end to end.",
      "Designed and tuned GitHub Actions pipelines for microservices: faster builds, more reliable deploys.",
    ],
  },
  {
    company: "Sport On Media", role: "Co-Founder", place: "Kochi, India",
    period: "Mar 2025 to Feb 2026", start: [2025, 3], end: [2026, 2],
    notes: ["Co-founded a media venture, and oversaw infra, automation and operations alongside engineering work."],
  },
  {
    company: "Feathersoft Info Solutions", role: "Linux DevOps Engineer", place: "Kochi, India",
    period: "May 2023 to Oct 2024", start: [2023, 5], end: [2024, 10],
    notes: [
      "Orchestrated containerized microservices with Docker and Kubernetes across dev, staging and production.",
      "Designed Jenkins pipelines with Flyway for automated, version-controlled database migrations.",
      "Stood up Grafana and Loki for monitoring and logging: proactive issue detection and faster MTTR.",
      "Resolved networking, container and orchestration issues across environments, and improved uptime.",
      "Linux administration: patching, upgrades, performance tuning and capacity monitoring.",
      "Led R&D on emerging DevOps tooling, feeding wins back into pipelines.",
    ],
  },
  {
    company: "Feathersoft Info Solutions", role: "Support Engineer Trainee", place: "Kochi, India",
    period: "Mar 2023 to May 2023", start: [2023, 3], end: [2023, 5],
    notes: ["Trained on Linux fundamentals, ticketing workflows and on-call practices."],
  },
  {
    company: "EA SPORTS", role: "Data Reviewer", place: "Remote",
    period: "Oct 2021 to Dec 2022", start: [2021, 10], end: [2022, 12],
    notes: ["Reviewed and validated game-data quality for live sports titles."],
  },
];

export const community = [
  { name: "EdgyHack", role: "Co-Founder", years: "2020 to 2024" },
  { name: "Hack Club Kochi", role: "Club Lead", years: "2020 to 2022" },
  { name: "AngelHack", role: "Ambassador, Kochi", years: "2019 to 2020" },
  { name: "Meta Developer Circle: Kochi", role: "Event coordinator", years: "From 2017, 5+ years" },
];

export const skills = [
  { group: "Cloud", tools: ["AWS", "EC2", "S3", "EKS", "ECS", "IAM", "VPC", "ELB, ALB and NLB", "Auto Scaling"] },
  { group: "Containers", tools: ["Kubernetes", "Docker", "Helm", "Istio", "ArgoCD", "Rancher", "RKE"] },
  { group: "CI/CD and IaC", tools: ["Jenkins", "GitHub Actions", "GitLab CI/CD", "Bitbucket Pipelines", "Terraform", "Ansible", "Flyway"] },
  { group: "Observability", tools: ["Grafana", "Loki", "Prometheus"] },
  { group: "Linux and scripting", tools: ["Linux", "Bash", "Shell scripting", "System tuning"] },
  { group: "Source and data", tools: ["Git", "GitHub", "GitLab", "MySQL"] },
  { group: "Practices", tools: ["Agile", "Microservices", "On-call and incident response", "SLOs and SLIs"] },
];

export const learning = [
  "BTech in Computer Science, Toc H Institute of Science & Technology, 2017 to 2022",
  "DevOps, Cloud, and Agile Foundations Specialization",
  "Kubernetes for the Absolute Beginners",
  "Technical Support Fundamentals",
];
