// Orden de las tarjetas: los casos de éxito abren con Pipeline Doctor y
// Tasks App Platform; el resto queda bajo "Other projects".
export interface Project {
  title: string;
  category: "case-study" | "other";
  icon: string;
  href: string;
  description: string;
  tools: string[];
}

export const projects: Project[] = [
  {
    title: "Pipeline Doctor",
    category: "case-study",
    icon: "/images/projects/pipeline-doctor.svg",
    href: "https://github.com/yclicourt/pipeline-doctor",
    description:
      "CLI and GitHub Action that audits CI pipelines: secrets, vulnerable dependencies, unpinned actions, missing timeouts and post-deploy health. Six check families, SARIF/JUnit output, baselines and 276 tests.",
    tools: [
      "TypeScript",
      "GitHub Actions",
      "GitLab CI",
      "OSV",
      "ArgoCD",
      "Kubernetes",
      "SARIF",
    ],
  },
  {
    title: "Tasks App Platform",
    category: "case-study",
    icon: "https://raw.githubusercontent.com/yclicourt/tasks-app-platform-devops/main/docs/architecture.svg",
    href: "https://github.com/yclicourt/tasks-app-platform-devops",
    description:
      "End-to-end platform engineering demo: GitHub Actions → Harbor → ArgoCD app-of-apps, Gateway API with automated TLS, Sealed Secrets, Kyverno, OpenObserve and Velero. Every layer declared in git.",
    tools: [
      "Kubernetes",
      "ArgoCD",
      "Gateway API",
      "GitHub Actions",
      "Terraform",
      "Helm",
      "Sealed Secrets",
      "cert-manager",
      "Kyverno",
      "OpenObserve",
      "Velero",
      "Harbor",
    ],
  },
  {
    title: "Terraform Docker Platform",
    category: "case-study",
    icon: "/images/projects/backend-1.png",
    href: "https://github.com/yclicourt/terraform-modules-task-app-fullstack",
    description:
      "Modular Infrastructure as Code with Terraform and the Docker provider for a three-tier app: PostgreSQL, Django REST API and React frontend.",
    tools: [
      "Terraform",
      "Docker Provider",
      "Docker",
      "PostgreSQL",
      "Django Rest Framework",
      "React + Vite + TailwindCSS",
    ],
  },
  {
    title: "Terraform Kubernetes Platform",
    category: "case-study",
    icon: "/images/projects/app-2.png",
    href: "https://github.com/yclicourt/terraform-modules-kubernetes-tasks-app-fullstack",
    description:
      "Kubernetes application provisioned with the Terraform Kubernetes Provider using reusable modules: PostgreSQL, Django REST Framework, React, ConfigMaps, Secrets, StatefulSets, Deployments, Services and Ingress.",
    tools: [
      "Terraform",
      "Kubernetes Provider",
      "Kubernetes",
      "PostgreSQL",
      "Django Rest Framework",
      "React + Vite + TailwindCSS",
      "NGINX Ingress",
    ],
  },
  {
    title: "TaskApp GitOps Kubernetes Platform",
    category: "other",
    icon: "/images/projects/architecture_proy_gitOps_platform.png",
    href: "https://github.com/yclicourt/deploy-gitOps-app",
    description:
      "Production-oriented GitOps workflow for deploying a full-stack application on Kubernetes: Helm packaging, a private registry and automated ArgoCD deployments.",
    tools: ["Kubernetes", "ArgoCD", "Gitlab CI/CD", "Harbor", "Docker"],
  },
  {
    title: "CajaYa — Mipyme Management SaaS",
    category: "other",
    icon: "/images/projects/cajaya.svg",
    href: "https://caja-ya-saas.vercel.app/",
    description:
      "Live SaaS product I founded and built end to end: invoicing, inventory and daily cash-register control in a multi-tenant PWA on Supabase, with offline reading and a full test suite.",
    tools: [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "TailwindCSS",
      "TanStack Query",
      "PWA",
      "Vercel",
    ],
  },
  {
    title: "Buildora — Full-Stack Scaffold Generator",
    category: "other",
    icon: "/images/projects/buildora.svg",
    href: "https://buildora-landing.vercel.app/",
    description:
      "Free open-source CLI that generates a complete full-stack project with auth, database, Docker and CI working from the first commit.",
    tools: [
      "Next.js",
      "NestJS",
      "Django",
      "Angular",
      "FastAPI",
      "TypeScript",
      "Docker",
      "PostgreSQL",
      "Redis",
    ],
  },
  {
    title: "Ecommerce Full-Stack Platform",
    category: "other",
    icon: "https://raw.githubusercontent.com/yclicourt/ecommerce-frontend/main/public/web_modo_light.png",
    href: "https://github.com/yclicourt/ecommerce-frontend",
    description:
      "Ecommerce platform with Angular 18 and NestJS on PostgreSQL + Prisma: JWT auth, PayPal payments, order emails and production deployment on Vercel.",
    tools: [
      "Angular 18",
      "NestJS",
      "PostgreSQL",
      "Prisma",
      "TailwindCSS",
      "PayPal API",
      "JWT",
      "Vercel",
    ],
  },
  {
    title: "REIKO'S LLC — Logistics Landing",
    category: "other",
    icon: "https://reikosllc.vercel.app/img1.webp",
    href: "https://reikosllc.vercel.app/",
    description:
      "Corporate site for a logistics company with Angular 18 and TailwindCSS: service pages, animated carousel, working Formspree form and optimised WebP imagery.",
    tools: ["Angular 18", "TailwindCSS", "Swiper", "Formspree", "Vercel"],
  },
  {
    title: "WelcomeHome — Real Estate Platform",
    category: "other",
    icon: "/images/projects/welcomehome.svg",
    href: "https://welcome-home-inmobiliary.vercel.app/",
    description:
      "Real estate platform for a Cuban agency: public listings, detail pages and an admin panel, with React + Vite + TypeScript and Supabase.",
    tools: ["React", "Vite", "TypeScript", "Supabase", "Vercel"],
  },
];
