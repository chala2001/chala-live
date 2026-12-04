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
export const chips = [
  { icon: 'dot', text: 'Now at Sysco LABS' },
  { icon: 'helm', text: 'Kubernetes contributor' },
  { icon: 'pen', text: 'Writes on Medium' },
]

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
// Each PR is drawn as a branch that merges back into upstream, oldest first.
// status: 'merged' (default) | 'review'
export const openSource = [
  {
    repo: 'kubernetes-client/python',
    stars: '7.7k',
    note: 'Leader election, OIDC, keepalive, typing and docs for the official Python client.',
    prs: [
      { n: 2687, title: 'Use an SPDX license identifier in package metadata', date: 'Aug 2026' },
      { n: 2688, title: 'Use setuptools license_expression for license metadata', date: 'Aug 2026' },
      { n: 2689, title: 'Fix the broken docs tox environment', date: 'Aug 2026' },
      { n: 2690, title: 'Add LeaseLock for leader election', date: 'Aug 2026' },
      { n: 2693, title: 'Add an opt-in TCP keepalive option to the sync client', date: 'Aug 2026' },
      { n: 2703, title: 'Support sendInitialEvents in the dynamic client watch', date: 'Sep 2026' },
      { n: 2770, title: 'Record leader transitions in leader election', date: 'Nov 2026' },
      { n: 2775, title: 'Switch the docs to MyST', date: 'Nov 2026' },
      { n: 2784, title: 'Add a pydantic Duration type', date: 'Nov 2026' },
      { n: 2800, title: 'Allow a partial-chain IdP CA in OIDC token refresh', date: 'Nov 2026' },
    ],
  },
  {
    repo: 'podman-container-tools/podman',
    stars: '33k',
    note: 'Container engine. Compat API and rootless fixes.',
    prs: [
      { n: 30305, title: 'Move the cgroup check to SetupRootless', date: 'Nov 2026' },
      { n: 30335, title: 'Support platform in compat image inspect', date: 'Nov 2026' },
    ],
  },
  {
    repo: 'kubernetes/kubernetes',
    stars: '129k',
    note: 'Declarative validation for Dynamic Resource Allocation.',
    prs: [
      { n: 142126, title: 'Migrate ResourceSlice immutable fields to declarative validation', date: 'Sep 2026', status: 'review' },
    ],
  },
  {
    repo: 'sktime/sktime',
    stars: '10k',
    note: 'Time-series ML toolkit. Extension template docs.',
    prs: [
      { n: 10908, title: 'Document the randomness and random_state tags in extension templates', date: 'Aug 2026' },
    ],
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
    size: 'lg',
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
    size: 'lg',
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

// ── Story statement (pinned scroll chapter) ───────────────────
export const statement =
  'I build the platforms software ships on. I contribute upstream to Kubernetes and Podman. And I write about how infrastructure really works, from the inside.'
