// ─────────────────────────────────────────────────────────────
//  Single source of truth for all portfolio content.
//  Edit here, and every section picks it up.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Chalaka Perera',
  initials: 'CP',
  title: 'DevOps Engineer',
  company: 'Sysco LABS',
  intro:
    'I build and run the platforms software ships on, contribute upstream to Kubernetes and Podman, and write about how infrastructure works from the inside.',
  location: 'Colombo, Sri Lanka',
  timeZone: 'Asia/Colombo',
  email: 'chalakasamith@gmail.com',
  resume: '/Chalaka_Perera_CV.pdf',
  photo: 'https://avatars.githubusercontent.com/u/150885184?v=4',

  socials: {
    github: 'https://github.com/chala2001',
    linkedin: 'https://www.linkedin.com/in/chalaka-perera-a280b9324',
    medium: 'https://medium.com/@chalakasamith',
  },
  certificationsUrl:
    'https://www.linkedin.com/in/chalaka-perera-a280b9324/details/certifications/',
}

// ── The "now" card in the hero ───────────────────────────────
export const now = [
  { k: 'Role', v: 'DevOps Engineer, Sysco LABS' },
  { k: 'Upstream', v: 'Kubernetes · Podman' },
  { k: 'Writing', v: 'Infrastructure, from the inside' },
  { k: 'Degree', v: 'BSc Eng, First Class' },
]

// ── Experience ────────────────────────────────────────────────
export const experience = [
  {
    role: 'DevOps Engineer',
    company: 'Sysco LABS',
    period: 'Nov 2026 — Present',
    location: 'Colombo',
    current: true,
  },
  {
    role: 'Site Reliability Engineering Intern',
    company: 'Choreo Labs',
    formerly: 'WSO2',
    period: 'Apr — Oct 2026',
    location: 'Colombo',
    points: [
      'Took the Compliance Evidence Portal from prototype to production and open source: threat model, security review, release pipeline and one-command install.',
      'Built a runbook assistant for on-call engineers that cites its source for every answer.',
    ],
  },
  {
    role: 'Teaching Assistant',
    company: 'University of Peradeniya',
    period: 'Sep 2023 — Mar 2026',
    location: 'Peradeniya',
    points: ['Labs and mentoring for data structures, algorithms and software construction.'],
  },
]

// ── Open source (upstream) ────────────────────────────────────
// status: 'merged' | 'review'
export const openSource = [
  {
    repo: 'kubernetes-client/python',
    project: 'Kubernetes',
    stars: '7.7k',
    note: 'Leader election (Lease lock, transition records), OIDC partial-chain CAs, TCP keepalive, a Duration type, and the docs build.',
    prs: [2690, 2770, 2800, 2693, 2703, 2784, 2775, 2689, 2688, 2687],
    status: 'merged',
  },
  {
    repo: 'podman-container-tools/podman',
    project: 'Podman',
    stars: '33k',
    note: 'Platform-aware image inspect in the Docker-compatible API, and a rootless cgroup check moved to where it belongs.',
    prs: [30335, 30305],
    status: 'merged',
  },
  {
    repo: 'kubernetes/kubernetes',
    project: 'Kubernetes',
    stars: '129k',
    note: 'Declarative validation for ResourceSlice immutable fields (DRA).',
    prs: [142126],
    status: 'review',
  },
  {
    repo: 'sktime/sktime',
    project: 'sktime',
    stars: '10k',
    note: 'Extension template documentation.',
    prs: [10908],
    status: 'merged',
  },
]

// ── Writing (Medium) ──────────────────────────────────────────
export const writing = [
  {
    title: 'Linux Services from the Inside: What Really Happens When You Run systemctl start',
    date: 'Dec 2026',
    url: 'https://medium.com/@chalakasamith/linux-services-from-the-inside-what-really-happens-when-you-run-systemctl-start-e8cb1099fa2e',
  },
  {
    title: 'Building an End-to-End CI/CD Pipeline with Jenkins on AWS',
    date: 'Nov 2026',
    url: 'https://medium.com/@chalakasamith/building-an-end-to-end-ci-cd-pipeline-with-jenkins-on-aws-from-apache-to-containers-with-a2f5b48be746',
  },
  {
    title: 'Docker vs Podman, from the Inside',
    date: 'Nov 2026',
    url: 'https://medium.com/@chalakasamith/docker-vs-podman-from-the-inside-d618a2e6d4ea',
  },
  {
    title: 'How a Request Reaches Your Container on AWS ECS',
    date: 'Nov 2026',
    url: 'https://medium.com/@chalakasamith/ecs-from-the-inside-follow-one-request-from-the-internet-to-your-container-e1eb9d0e0f28',
  },
  {
    title: 'The Life of a Packet in Kubernetes',
    date: 'Nov 2026',
    url: 'https://medium.com/@chalakasamith/the-life-of-a-packet-in-kubernetes-56839d59fe6c',
  },
  {
    title: 'Terraform from the Inside: How It Really Works',
    date: 'Nov 2026',
    url: 'https://medium.com/@chalakasamith/terraform-from-the-inside-how-it-really-works-2987e462a9f9',
  },
]

// ── Projects (curated) ────────────────────────────────────────
export const projects = [
  {
    name: 'Compliance Evidence Portal',
    kind: 'Choreo Labs · Open source',
    description: 'Collects audit evidence from cloud consoles automatically. Running in production.',
    tags: ['Python', 'FastAPI', 'React', 'OAuth 2.0'],
    repo: 'https://github.com/wso2-open-operations/grc-tools',
  },
  {
    name: 'CloudCare on AWS',
    kind: 'Infrastructure as code',
    description: 'Nine Terraform stacks, a multi-AZ private database, deployed on short-lived OIDC credentials.',
    tags: ['Terraform', 'AWS', 'GitHub Actions'],
    repo: 'https://github.com/chala2001/cloud-care',
  },
  {
    name: 'CloudCare on EKS',
    kind: 'Kubernetes',
    description: 'Four Helm-packaged services with Prometheus, Grafana and Loki. Scale-up from five minutes to thirty seconds.',
    tags: ['EKS', 'Helm', 'Prometheus'],
    repo: 'https://github.com/chala2001/cloud-care-k8s',
  },
  {
    name: 'Jenkins CI/CD on AWS',
    kind: 'Delivery pipeline',
    description: 'Build, containerise and deploy on every push, from a single Apache host to containers.',
    tags: ['Jenkins', 'Docker', 'Kubernetes'],
    repo: 'https://github.com/chala2001/cicd-project',
  },
  {
    name: 'Zero-Trust Anomaly Detection',
    kind: 'Research · iPURSE 2026',
    description: 'Detects attacks in encrypted traffic without decrypting it, and explains every flag.',
    tags: ['Python', 'Explainable ML'],
    repo: 'https://github.com/cepdnaclk/e20-4yp-Explainable-AI-Driven-Zero-Trust-Anomaly-Detection-for-Encrypted-Traffic',
  },
  {
    name: 'LMS University',
    kind: 'Full stack',
    description: 'One Spring Boot API behind a React site and a React Native app.',
    tags: ['Spring Boot', 'React', 'Kubernetes'],
    repo: 'https://github.com/chala2001/LMS_University',
  },
]

// ── Toolkit ───────────────────────────────────────────────────
export const toolkit = [
  { group: 'Cloud', items: ['AWS', 'Azure', 'Choreo', 'Terraform', 'Ansible'] },
  { group: 'Containers', items: ['Kubernetes', 'Helm', 'Docker', 'Podman', 'NGINX'] },
  { group: 'Delivery', items: ['GitHub Actions', 'Jenkins', 'OIDC', 'Prometheus', 'Grafana', 'Loki'] },
  { group: 'Code', items: ['Python', 'Go', 'Java', 'TypeScript', 'Bash', 'SQL'] },
]

// ── Education & certifications ────────────────────────────────
export const education = {
  degree: 'BSc Eng (Hons) Computer Engineering',
  school: 'University of Peradeniya',
  period: '2022 — 2026',
  detail: 'First Class · GPA 3.97',
}

export const certifications = [
  { name: 'Terraform', issuer: 'TestDome · top 10%' },
  { name: 'Introduction to Kubernetes', issuer: 'The Linux Foundation' },
  { name: 'AWS Cloud Practitioner Essentials', issuer: 'Amazon Web Services' },
  { name: 'GitHub Actions for CI/CD', issuer: 'LinkedIn' },
  { name: 'Learning Ansible', issuer: 'LinkedIn' },
  { name: 'Getting Started with Jenkins', issuer: 'Simplilearn' },
]

// ── Nav ───────────────────────────────────────────────────────
export const navLinks = [
  { id: 'work', label: 'Work' },
  { id: 'opensource', label: 'Open source' },
  { id: 'writing', label: 'Writing' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]
