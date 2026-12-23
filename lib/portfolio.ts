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
  { title: "ArgoCD GitOps workflow", tools: ["ArgoCD"], detail: "Deployments across several environments, kept in line with Git." },
  { title: "Release approval gate", year: "2026", tools: ["Jenkins"], detail: "A Change Advisory Board check before anything moves from UAT to production." },
  { title: "Jenkins upgrade to Java 21", year: "2026", tools: ["Jenkins"], detail: "From 2.426.3 to 2.541.3, staged and rehearsed on a cloned environment first." },
  { title: "API origin lockdown", year: "2026", tools: ["AWS"], detail: "API Gateway behind CloudFront and AWS WAF, with secrets rotated automatically." },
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
    company: "JIFFY.ai", role: "Site Reliability Engineer", place: "Bangalore, India",
    period: "Mar 2026 to now", start: [2026, 3],
    notes: [
      "Own CI/CD and environment promotion for the multi-tenant Apex platform on Amazon EKS, with Istio, Helm and ArgoCD GitOps.",
      "Set up a Change Advisory Board approval gate for UAT to production releases, adding governance to enterprise customer deployments.",
      "Upgraded Jenkins from 2.426.3 to 2.541.3 on Java 21 through a staged rollout rehearsed on a cloned environment, including SSO recovery.",
      "Lead root-cause analysis of production incidents with OpenSearch logs and Temporal workflow history: worker OOM kills, retry amplification behind two-minute HTTP 500s, and silent bulk-load rejections.",
      "Resolved an HTTP 414 outage caused by large JSON payloads in URLs, with an Nginx fix and a follow-up architectural change.",
      "Secured API origins by putting CloudFront and an AWS WAF check in front of API Gateway, with Secrets Manager rotation.",
      "Ran a Datadog observability proof of concept and delivered the cost and feasibility report for the APM decision.",
      "Took over QA tooling and test automation, including a K6 API regression pipeline in Jenkins, and turned handover sessions into structured operational documentation.",
      "Proposed multipart S3 copy with Temporal background jobs to remove a 5 GiB file-copy bottleneck.",
    ],
  },
  {
    company: "Nubinix Technologies", role: "DevOps Engineer", place: "Kochi, India",
    period: "May 2025 to Feb 2026", start: [2025, 5], end: [2026, 2],
    notes: [
      "Upgraded EKS clusters, including production, with minimal downtime using canary rollouts and backup strategies.",
      "Managed production and staging workloads on Amazon EKS, with an Istio service mesh for secure service-to-service traffic.",
      "Managed cluster capacity with Karpenter and Cluster Autoscaler, for efficient resource use and stable workloads.",
      "Provisioned AWS infrastructure with Terraform, enforcing security best practices end to end.",
      "Ran ArgoCD GitOps deployments across several environments and built GitHub Actions pipelines for microservices: faster builds, more reliable deploys.",
      "Built an AWS Transcribe and Go integration for real-time speech-to-text in client applications.",
    ],
  },
  {
    company: "Sport On Media", role: "Co-Founder", place: "Kochi, India",
    period: "Mar 2025 to Feb 2026", start: [2025, 3], end: [2026, 2],
    notes: ["Co-founded a media venture, and oversaw infra, automation and operations alongside engineering work."],
  },
  {
    company: "Feathersoft Info Solutions", role: "Linux Support Engineer L1", place: "Kochi, India",
    period: "Mar 2023 to Oct 2024", start: [2023, 3], end: [2024, 10],
    notes: [
      "Designed Jenkins pipelines with Flyway for automated, version-controlled database schema migrations.",
      "Managed containerized microservices with Docker and Kubernetes across dev, staging and production.",
      "Deployed and maintained Grafana and Loki for monitoring and logging: proactive issue detection and system visibility.",
      "Troubleshot production and staging issues across networking, Docker and Kubernetes.",
      "Linux administration: patching, upgrades and performance tuning.",
      "Started as a trainee from March to May 2023, on Linux fundamentals, ticketing and on-call practices.",
    ],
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
  { group: "Cloud", tools: ["AWS", "Google Cloud", "Azure", "EKS", "ECR", "EC2", "ECS", "Lambda", "S3", "VPC", "IAM", "ALB and NLB", "Auto Scaling", "CloudFront", "API Gateway", "WAF", "Secrets Manager"] },
  { group: "Kubernetes and platform", tools: ["Kubernetes", "Docker", "Helm", "Istio", "Karpenter", "Cluster Autoscaler", "Rancher", "EKS cluster upgrades", "Multi-tenant platforms", "Capacity management"] },
  { group: "CI/CD and GitOps", tools: ["ArgoCD", "Jenkins", "GitHub Actions", "GitLab CI/CD", "Bitbucket Pipelines", "Flyway", "Git", "Canary rollouts", "Environment promotion", "Release management"] },
  { group: "Infrastructure as code", tools: ["Terraform", "Ansible", "Helm charts", "Bash", "Shell scripting", "Groovy"] },
  { group: "Observability and reliability", tools: ["Prometheus", "Grafana", "Loki", "OpenSearch", "CloudWatch", "Datadog", "Alerting", "Incident response", "Root-cause analysis", "Runbooks", "SLOs and SLIs"] },
  { group: "Security and governance", tools: ["AWS WAF", "Secret rotation", "SSO with Keycloak and Azure AD", "Access controls", "Change approval"] },
  { group: "Linux, networking and data", tools: ["Linux", "Nginx", "Load balancing", "PostgreSQL", "MySQL", "MongoDB Atlas", "Snowflake", "EdgeDB", "Temporal", "K6"] },
  { group: "AI tools", tools: ["Claude", "ChatGPT", "Amazon Bedrock"] },
  { group: "Source and practices", tools: ["GitHub", "GitLab", "Agile", "Microservices", "On-call"] },
];

export const learning = [
  "BTech in Computer Science and Engineering, Toc H Institute of Science and Technology, 2017 to 2022",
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
    "Farzan F A is a Site Reliability, DevOps and platform engineer in Bangalore, India, with 3+ years on AWS, Kubernetes and CI/CD. Open to full-time roles, contract work and consulting.",
  summary:
    "DevOps and platform engineer with 3+ years across AWS, Kubernetes, Linux and CI/CD. Runs production Amazon EKS clusters with 30+ nodes and 80+ services behind Istio, provisions infrastructure as code with Terraform, and builds the Jenkins, GitHub Actions and ArgoCD GitOps pipelines that engineering teams ship through. Takes incidents from troubleshooting through root-cause analysis to long-term fixes. Lead Organizer of AWS User Group Trivandrum.",
  roles: ["Site Reliability Engineer", "DevOps Engineer", "Platform Engineer"],
  place: { city: "Bengaluru", region: "Karnataka", country: "IN" },
  keywords: [
    "Farzan F A", "Site Reliability Engineer", "SRE", "DevOps Engineer", "Platform Engineer", "DevOps consultant", "SRE consultant",
    "Kubernetes consultant", "contract DevOps engineer", "freelance DevOps engineer", "Amazon EKS", "AWS", "Terraform", "ArgoCD", "CI/CD",
    "observability", "incident response", "Bangalore", "Bengaluru", "Kerala", "India",
  ],
};

/* How people can work with me. */
export const offers = [
  { name: "Full-time roles", detail: "SRE, DevOps and platform engineering roles where I own reliability and delivery for production systems." },
  { name: "Contract projects", detail: "A fixed piece of work with a clear finish: a cluster upgrade, a pipeline rebuild, a move to infrastructure as code." },
  { name: "Consulting", detail: "A review of how you ship and run software, with a short list of what to fix first and help fixing it." },
];

/* What I take on, written as the problems teams actually bring. Each rests on work in the roles above. */
export const services = [
  { name: "Design a production environment", detail: "Plan the AWS accounts, networking, Kubernetes clusters and security for a product going live, then build it in Terraform so it can be rebuilt on demand." },
  { name: "Bring the cloud bill down", detail: "Find what is idle or oversized, then right-size clusters with Karpenter and autoscaling, without trading away reliability." },
  { name: "Plan and build CI/CD end to end", detail: "Design the whole path from commit to production: pipelines, GitOps with ArgoCD, environment promotion and approval gates." },
  { name: "Upgrade Kubernetes without downtime", detail: "Take EKS clusters, production included, to a current version with canary rollouts, backups and a way back." },
  { name: "Stop the same incident twice", detail: "Trace an outage to its root cause, then fix the timeouts, retries and validation that let it happen." },
  { name: "See problems before customers do", detail: "Set up monitoring, logging and alerting with Prometheus, Grafana and Loki, tuned so an alert means something." },
  { name: "Make releases safe and boring", detail: "Add release governance, rollbacks and runbooks, so shipping on a Friday stops being a brave act." },
  { name: "Lock down what faces the internet", detail: "Put CloudFront and AWS WAF in front of your APIs, rotate secrets automatically and tighten access with SSO." },
];

/* Questions people ask before hiring, answered the way I would across a table. */
export const faq = [
  {
    q: "What do you actually do all day?",
    a: "I stand between a developer pressing merge and a customer noticing anything. At JIFFY.ai that means owning CI/CD and releases for a multi-tenant platform on Amazon EKS, and being the person who opens the logs when something goes sideways. Over 3+ years I have run production clusters with 30+ nodes and 80+ services behind Istio. If I do the job well, nobody notices I was there.",
  },
  {
    q: "What is the strangest outage you have fixed?",
    a: "An HTTP 414, which is a server politely saying the web address is too long. Someone was sending large JSON payloads inside the URL. An Nginx fix stopped the bleeding, and a follow-up architectural change made sure it could not come back. Another favourite: two-minute HTTP 500s that turned out to be retries piling onto retries. I traced it through OpenSearch logs and Temporal workflow history, then recommended timeout budgets, retry policies and fail-fast validation, so one slow call can no longer take the rest down with it.",
  },
  {
    q: "Can I hire you for a contract or a consulting job?",
    a: "Yes. The work that suits a contract best has a clear finish line: upgrade the EKS clusters without downtime, rebuild the pipeline that everyone is afraid to touch, move hand-built AWS into Terraform, put a proper approval gate in front of production. For consulting I look at how you ship and run software, then hand you a short list in the order I would fix it. I am also open to full-time SRE, DevOps and platform roles. Write to hello@farzanfa.com and tell me what hurts.",
  },
  {
    q: "What happens in the first two weeks if you join?",
    a: "I read before I touch. The pipelines, the last few incident reports and the dashboards tell me where the real risk lives. Then I pick one thing that pages people at night and make it boring. When I took over QA tooling and test automation at JIFFY.ai, I turned the handover calls into written documentation, so the next person would not need a call at all.",
  },
  {
    q: "Which tools and clouds are you fluent in?",
    a: "AWS is home: EKS, ECS, Lambda, S3, CloudFront, API Gateway, WAF and the rest of the alphabet. On top of that Kubernetes, Helm, Istio, Karpenter, Terraform, ArgoCD, Jenkins, GitHub Actions, Prometheus, Grafana, Loki and OpenSearch. I also work with Google Cloud and Azure, and I use Claude, ChatGPT and Amazon Bedrock to move faster. Tools change, so I care more about the habits underneath: everything in Git, nothing done by hand twice.",
  },
  {
    q: "Where are you, and who do you hang out with?",
    a: "Bangalore, India, on Indian Standard Time (UTC+05:30). My community is in Kerala, where I am Lead Organizer of AWS User Group Trivandrum. We restarted the group in 2026, passed 500 members within two meetups, and the latest meetup drew 200+ registrations. Before that I co-founded EdgyHack, a hackathon community for students.",
  },
  {
    q: "Why does your headline say sleep well?",
    a: "Because that is the real product. Fast shipping is easy if you do not mind being woken at 3 am, and staying up is easy if you never ship. Doing both, with alerts that mean something and releases that can be rolled back, is the job. A team that sleeps well is the proof it worked.",
  },
];
