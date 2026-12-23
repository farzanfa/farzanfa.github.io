/* Everything the page says, in one place. */

export const links = {
  email: "hello@farzanfa.com",
  linkedin: "https://www.linkedin.com/in/farzanfa",
  github: "https://github.com/farzanfa",
  userGroup: "https://awsugtrivandrum.in",
};

export type Build = { title: string; detail: string; year?: string; tools: string[] };

export const builds: Build[] = [
  { title: "EKS production upgrades", year: "2025", tools: ["EKS", "Kubernetes", "AWS"], detail: "Amazon EKS upgrades, production included, with zero or minimal downtime." },
  { title: "Istio service mesh", year: "2025", tools: ["Istio", "EKS"], detail: "Secure service-to-service traffic across workloads on EKS." },
  { title: "Medical transcription in Go", year: "2025", tools: ["Go", "AWS", "Docker", "Terraform"], detail: "Real-time AWS Transcribe Medical over WebSockets, with storage on S3." },
  { title: "Mailweaver", year: "2025", tools: ["Gmail"], detail: "Bulk email with Gmail sign-in, CSV personalization and real-time tracking." },
  { title: "GitHub Actions pipelines", year: "2025", tools: ["GitHub Actions", "Docker"], detail: "Faster builds and more reliable deploys for microservices." },
  { title: "Grafana and Loki monitoring", year: "2024", tools: ["Grafana", "Loki"], detail: "Monitoring and logging that catches issues early." },
  { title: "Terraform modules", tools: ["Terraform", "AWS"], detail: "AWS infrastructure as code, with security enforced end to end." },
  { title: "Jenkins and Flyway releases", year: "2024", tools: ["Jenkins", "Flyway"], detail: "Database migrations automated in the release pipeline." },
  { title: "Docker microservice templates", tools: ["Docker"], detail: "Containers for dev, staging and production." },
  { title: "Rancher cluster management", tools: ["Rancher"], detail: "Kubernetes clusters on Rancher and RKE." },
  { title: "ArgoCD GitOps workflow", tools: ["ArgoCD"], detail: "Clusters kept in line with Git." },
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
      "Led EKS cluster upgrades, including production, with zero or minimal downtime through careful planning and backup strategies.",
      "Managed and optimized Kubernetes workloads on Amazon EKS, with an Istio service mesh for secure service-to-service traffic.",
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
  { group: "Cloud", tools: ["AWS", "Google Cloud", "Azure", "EC2", "S3", "EKS", "ECS", "IAM", "VPC", "ELB, ALB and NLB", "Auto Scaling"] },
  { group: "Containers", tools: ["Kubernetes", "Docker", "Helm", "Istio", "ArgoCD", "Rancher", "RKE"] },
  { group: "CI/CD and IaC", tools: ["Jenkins", "GitHub Actions", "GitLab CI/CD", "Bitbucket Pipelines", "Terraform", "Ansible", "Flyway"] },
  { group: "Observability", tools: ["Grafana", "Loki", "Prometheus"] },
  { group: "AI tools", tools: ["Claude", "ChatGPT", "Amazon Bedrock"] },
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

/* Search and sharing. One source for the page title, the meta tags, the structured data and /llms.txt. */
export const site = {
  url: "https://farzanfa.com",
  name: "Farzan F A",
  title: "Farzan F A | SRE, DevOps and Platform Engineer for hire",
  description:
    "Farzan F A is a Site Reliability, DevOps and platform engineer in Trivandrum, India, open to full-time roles, contract work and consulting. Kubernetes and Amazon EKS, AWS, Terraform, CI/CD and observability.",
  roles: ["Site Reliability Engineer", "DevOps Engineer", "Platform Engineer"],
  place: { city: "Thiruvananthapuram", region: "Kerala", country: "IN" },
  keywords: [
    "Farzan F A", "Site Reliability Engineer", "SRE", "DevOps Engineer", "Platform Engineer", "DevOps consultant", "SRE consultant",
    "Kubernetes consultant", "contract DevOps engineer", "freelance DevOps engineer", "Amazon EKS", "AWS", "Terraform", "CI/CD",
    "observability", "Trivandrum", "Kerala", "India",
  ],
};

/* How people can work with me. */
export const offers = [
  { name: "Full-time roles", detail: "SRE, DevOps and platform engineering roles where I own reliability and delivery for production systems." },
  { name: "Contract projects", detail: "A fixed piece of work with a clear finish: a cluster upgrade, a pipeline rebuild, a move to infrastructure as code." },
  { name: "Consulting", detail: "A review of how you ship and run software, with a short list of what to fix first and help fixing it." },
];

/* What I take on, each one something I have already done in the roles above. */
export const services = [
  "Kubernetes and Amazon EKS: cluster upgrades in production, workload tuning and Istio service mesh",
  "CI/CD pipelines with GitHub Actions, Jenkins, GitLab and Argo CD",
  "AWS infrastructure as code with Terraform, with security built in",
  "Monitoring and logging with Grafana, Prometheus and Loki",
  "SLOs, on-call and incident response",
  "Docker containers and Linux administration",
];

export const faq = [
  { q: "What does Farzan F A do?", a: "I am a Site Reliability Engineer at JIFFY.ai. I keep production systems reliable and make shipping software safer and faster, mostly on Kubernetes and AWS." },
  { q: "Are you available for contract or consulting work?", a: "Yes. I take on SRE, DevOps and platform engineering work as contract projects and consulting, and I am open to hearing about full-time roles. Email hello@farzanfa.com with what you need." },
  { q: "Which tools and clouds do you work with?", a: "AWS first, along with Google Cloud and Azure. Kubernetes, Amazon EKS, Docker, Helm, Istio, Argo CD, Terraform, Ansible, GitHub Actions, Jenkins, GitLab, Grafana, Prometheus and Loki. I also build with AI tools such as Claude, ChatGPT and Amazon Bedrock." },
  { q: "Where are you based?", a: "Trivandrum, Kerala, India, on Indian Standard Time (UTC+05:30). I lead the AWS User Group in Trivandrum and I am an AWS Community Builder." },
];
