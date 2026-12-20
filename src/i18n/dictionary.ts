// i18n de YoaDevOps Consulting: inglés (EN-USA, por defecto) y español
// (ES-Cuba). Las citas de clientes NO se traducen: son sus palabras.

export type Lang = "en" | "es";

export const LANGS: { code: Lang; label: string; flag: string; name: string }[] = [
  { code: "en", label: "EN", flag: "🇺🇸", name: "English (USA)" },
  { code: "es", label: "ES", flag: "🇨🇺", name: "Español (Cuba)" },
];

export interface ServiceContent {
  id: string;
  icon: string;
  title: string;
  tagline: string;
  badge: string;
  deliverables: string[];
}

export interface ProjectContent {
  title: string;
  description: string;
}

interface Dict {
  nav: { name: string; href: string }[];
  contactCta: string;
  toggleMenu: string;
  hero: {
    eyebrow: string;
    title: string;
    tagline: string;
    whatsappCta: string;
    viewServices: string;
    profileAlt: string;
  };
  about: { title: string; text: string };
  services: {
    title: string;
    subtitleBefore: string;
    subtitleAfter: string;
    items: ServiceContent[];
    cta: string;
    terms: string;
  };
  process: {
    title: string;
    subtitle: string;
    steps: { title: string; text: string }[];
  };
  projects: {
    title: string;
    caseStudiesTitle: string;
    caseStudiesSubtitle: string;
    otherTitle: string;
    otherSubtitle: string;
    viewProject: string;
    stackNote: string;
    items: Record<string, ProjectContent>;
  };
  testimonials: {
    title: string;
    subtitleBefore: string;
    subtitleAfter: string;
    note: string;
    contexts: Record<string, string>;
  };
  faq: {
    title: string;
    subtitle: string;
    items: { question: string; answer: string }[];
  };
  contact: {
    title: string;
    description: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    send: string;
    formNote: string;
    formStatus: string;
    emailSubject: string;
    whatsappText: string;
  };
  footer: {
    role: string;
    builtWith: string;
    copyright: string;
  };
}

const en: Dict = {
  nav: [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "How we work", href: "#how-we-work" },
    { name: "Projects", href: "#projects" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "FAQ", href: "#faq" },
    { name: "Contact", href: "#contact" },
  ],
  contactCta: "Let's talk infra 🚀",
  toggleMenu: "Toggle Menu",
  hero: {
    eyebrow: "YoaDevOps Consulting",
    title: "Infrastructure. Automation. DevOps.",
    tagline:
      "I'm Yoan, founder of YoaDevOps Consulting. I help teams keep their systems running, automated and observable: Linux servers, Docker deployments, monitoring and CI/CD. 100% remote for Latin America and Europe.",
    whatsappCta: "Talk on WhatsApp",
    viewServices: "See services",
    profileAlt: "Yoan — Infrastructure & DevOps Engineer",
  },
  about: {
    title: "About",
    text: "Infrastructure and DevOps engineer with experience in enterprise environments (100+ VMs) and in automating modern delivery platforms. I work with Linux, Docker, Terraform, Ansible, Kubernetes/K3s, Helm, ArgoCD, GitHub Actions and GitLab CI, plus monitoring with OpenTelemetry, OpenObserve, Zabbix and Checkmk. I've administered VMware ESXi/vCenter, Proxmox, TrueNAS and pfSense, built reproducible platforms with Infrastructure as Code, and automated network configuration with Python, Ansible and Nornir. Today, at YoaDevOps Consulting, I focus on what I know best: reliable infrastructure, repeatable deployments and systems you can actually observe.",
  },
  services: {
    title: "Services",
    subtitleBefore: "Infrastructure, automation and operations from",
    subtitleAfter: "— scope and price agreed in writing before we start.",
    items: [
      {
        id: "linux",
        icon: "server",
        title: "Linux & Infrastructure Administration",
        tagline:
          "Servers, virtualization, networks, backups and hardening so your systems stay up — and you know why.",
        badge: "Custom scope",
        deliverables: [
          "Linux server setup and hardening",
          "VMware / Proxmox virtualization and storage",
          "Backups, restores and disaster recovery",
          "Performance tuning and incident response",
        ],
      },
      {
        id: "docker",
        icon: "docker",
        title: "Docker & Application Deployment",
        tagline:
          "From Dockerfile to production: images, registries, CI/CD and repeatable releases without manual steps.",
        badge: "CI/CD",
        deliverables: [
          "Dockerfiles and optimized images",
          "Private registry and image scanning",
          "CI/CD pipelines (GitHub Actions / GitLab CI)",
          "Zero-downtime deployments and rollbacks",
        ],
      },
      {
        id: "monitoring",
        icon: "chart",
        title: "Monitoring & Observability",
        tagline:
          "Dashboards, logs, alerts and SLOs that tell you what is broken before your users do.",
        badge: "24/7 visibility",
        deliverables: [
          "OpenTelemetry, OpenObserve, Zabbix and Checkmk",
          "Dashboards, alerts and on-call escalation",
          "Logs, metrics and traces in one place",
          "Post-incident reviews and improvement plans",
        ],
      },
      {
        id: "automation",
        icon: "cogs",
        title: "DevOps & Automation",
        tagline:
          "Infrastructure as Code, GitOps and automation that remove repetitive work from your team.",
        badge: "IaC + GitOps",
        deliverables: [
          "Terraform and Ansible modules",
          "Kubernetes / K3s with Helm, Kustomize and ArgoCD",
          "Automated tests, security scans and releases",
          "Documentation and handover to your team",
        ],
      },
      {
        id: "networking",
        icon: "network",
        title: "Networking & Network Automation",
        tagline:
          "Stable, documented networks and automated device configuration — from DNS and firewalls to Python, Ansible and Nornir.",
        badge: "Python + Ansible",
        deliverables: [
          "Network administration and troubleshooting",
          "DNS, DHCP and firewall configuration",
          "Network infrastructure documentation",
          "Automated device configuration management",
          "Network automation with Python, Ansible and Nornir",
          "Automated configuration changes and validation",
        ],
      },
    ],
    cta: "Request a quote",
    terms:
      "Remote-first · LATAM / EU time zones · Scope and price in writing · Contract-based",
  },
  process: {
    title: "How we work",
    subtitle: "Discovery → Proposal → Implementation → Delivery. Four steps, no surprises.",
    steps: [
      {
        title: "Discovery",
        text: "We review your current infrastructure, access and pain points. A short call is enough to understand the scope.",
      },
      {
        title: "Proposal",
        text: "You get a written proposal with scope, timeline, price and what we need from your side. No commitment.",
      },
      {
        title: "Implementation",
        text: "We build, migrate or automate in stages, with visible progress and changes reviewed with your team.",
      },
      {
        title: "Delivery",
        text: "We hand over a working system, documentation and a walkthrough. Support and an SLA can be agreed separately.",
      },
    ],
  },
  projects: {
    title: "Projects & Case Studies",
    caseStudiesTitle: "Case studies",
    caseStudiesSubtitle:
      "Real infrastructure, automation and delivery work — from audit to what is actually running in the cluster.",
    otherTitle: "Other projects",
    otherSubtitle: "Additional platforms and products built along the way.",
    viewProject: "View project",
    stackNote:
      "Hands-on with Linux, networking, Terraform, Ansible, Nornir, Docker, Kubernetes/K3s, Helm, ArgoCD, GitHub Actions, GitLab CI, OpenTelemetry, OpenObserve, Zabbix, Checkmk and Trivy.",
    items: {
      "Pipeline Doctor": {
        title: "Pipeline Doctor",
        description:
          "CLI and GitHub Action that audits CI pipelines before they cost you a repo: secrets in workflows, vulnerable dependencies, unpinned actions, missing timeouts and post-deploy health (image digest, ArgoCD sync, rollout, HTTP/TLS, Postgres, pods). Six check families, six output formats including SARIF and JUnit, baselines for gradual adoption and 276 tests. Published on npm and dogfooded against real repos.",
      },
      "Tasks App Platform": {
        title: "Tasks App Platform",
        description:
          "End-to-end platform engineering demo: a git push triggers GitHub Actions (lint, tests, Trivy scan) → Harbor → ArgoCD app-of-apps deploys the platform from git. Traffic via Kubernetes Gateway API with automated TLS, secrets via Sealed Secrets, policies via Kyverno, observability via OpenObserve, backups via Velero. Every layer declared in git and reproducible on any k3s cluster.",
      },
      "Terraform Docker Platform": {
        title: "Terraform Docker Platform",
        description:
          "Modular Infrastructure as Code with Terraform and the Docker provider: a complete three-tier application (PostgreSQL, Django REST API and React frontend) deployed with reusable, production-oriented modules.",
      },
      "Terraform Kubernetes Platform": {
        title: "Terraform Kubernetes Platform",
        description:
          "Kubernetes application provisioned with the Terraform Kubernetes Provider: reusable modules deploy PostgreSQL, Django REST Framework, React, ConfigMaps, Secrets, StatefulSets, Deployments, Services and Ingress in a production-like environment.",
      },
      "TaskApp GitOps Kubernetes Platform": {
        title: "TaskApp GitOps Kubernetes Platform",
        description:
          "Production-oriented GitOps workflow for a full-stack app on Kubernetes: Helm packaging, a private Harbor registry, automated ArgoCD deployments and GitOps-managed application lifecycle.",
      },
      "CajaYa — Mipyme Management SaaS": {
        title: "CajaYa — Mipyme Management SaaS",
        description:
          "SaaS product I founded and built end to end: invoicing, inventory and daily cash-register control in a multi-tenant PWA on Supabase, with offline reading, transactional Postgres RPCs, PDF invoices shared via WhatsApp and a full Vitest + Playwright test suite.",
      },
      "Buildora — Full-Stack Scaffold Generator": {
        title: "Buildora — Full-Stack Scaffold Generator",
        description:
          "Free open-source CLI that generates a complete full-stack project with auth, database, Docker and CI working from the first commit. Three golden paths — Next.js + NestJS + Prisma, React + Vite + Django, and Angular + FastAPI — published on npm as buildora.",
      },
      "Ecommerce Full-Stack Platform": {
        title: "Ecommerce Full-Stack Platform",
        description:
          "Ecommerce platform with an Angular 18 frontend and a NestJS backend on PostgreSQL + Prisma: JWT auth, PayPal payments, order emails, light/dark UI and production deployment on Vercel.",
      },
      "REIKO'S LLC — Logistics Landing": {
        title: "REIKO'S LLC — Logistics Landing",
        description:
          "Corporate site for a logistics company built with Angular 18 and TailwindCSS: service pages, animated carousel, working Formspree quote form and WebP imagery optimised from 5.2 MB to 364 KB.",
      },
      "WelcomeHome — Real Estate Platform": {
        title: "WelcomeHome — Real Estate Platform",
        description:
          "Real estate platform for a Cuban agency: public property listings, detail pages and an admin panel, with React + Vite + TypeScript on the frontend and Supabase (PostgreSQL, Auth, Storage) on the backend.",
      },
    },
  },
  testimonials: {
    title: "Testimonials",
    subtitleBefore: "What real clients say about working with",
    subtitleAfter: ".",
    note: "These references are from previous client projects; my current focus is infrastructure and DevOps consulting.",
    contexts: {
      "welcome-home": "Real estate platform · Cuba",
      "reikos-llc": "Logistics company website · USA",
    },
  },
  faq: {
    title: "Frequently asked questions",
    subtitle: "Services, pricing, scope, support and hiring — the short answers.",
    items: [
      {
        question: "What exactly do you do?",
        answer:
          "I administer Linux infrastructure and networks, deploy applications with Docker, set up monitoring and observability, and automate delivery and network configuration with IaC, CI/CD, GitOps, Python, Ansible and Nornir. I no longer offer website development as a service.",
      },
      {
        question: "How do you price a project?",
        answer:
          "It depends on the scope. After discovery, I send a written proposal with the exact price and timeline. No hourly surprises and no work without an agreed scope.",
      },
      {
        question: "Do you work outside Cuba?",
        answer:
          "Yes. I work 100% remote for Latin America and Europe, including Cuba, in English or Spanish, overlapping with your team's time zone.",
      },
      {
        question: "What access do you need to start?",
        answer:
          "Read-only access first whenever possible: repository, CI, dashboards and a staging environment. Production credentials are granted only when needed and documented in the handover.",
      },
      {
        question: "How long does it take?",
        answer:
          "An audit can take days; a platform setup or migration is usually scoped in weeks. The exact timeline goes into the written proposal.",
      },
      {
        question: "Do you offer support after delivery?",
        answer:
          "Yes, by agreement: ad-hoc hours, a monthly retainer or an SLA with defined response times. If something fails because of my work, I fix it.",
      },
      {
        question: "Can you work with our current tools?",
        answer:
          "Yes. I work with GitHub Actions, GitLab CI, Terraform, Ansible, Kubernetes/K3s, ArgoCD, OpenTelemetry, OpenObserve, Zabbix, Checkmk and Docker. If you already have a stack, we adapt to it.",
      },
    ],
  },
  contact: {
    title: "Let's talk infrastructure",
    description:
      "Tell me what system you need to stabilise, automate or observe. I'll reply with the next steps.",
    nameLabel: "Name",
    namePlaceholder: "Your name",
    emailLabel: "Email",
    emailPlaceholder: "your@email.com",
    messageLabel: "Message",
    messagePlaceholder: "Tell me about your infrastructure, stack or current problem...",
    send: "SEND MESSAGE",
    formNote: "Opens your email app with the message already filled in.",
    formStatus: "Your email app is opening with the message ready. If it doesn't open, email me directly.",
    emailSubject: "Infrastructure enquiry",
    whatsappText: "Hi Yoan, I saw your YoaDevOps Consulting site and I'd like to talk about infrastructure/DevOps.",
  },
  footer: {
    role: "Infrastructure Engineer • Network Automation • DevOps Engineer • Platform Engineer",
    builtWith: "Built with",
    copyright: "All rights reserved.",
  },
};

const es: Dict = {
  nav: [
    { name: "Inicio", href: "#home" },
    { name: "Sobre mí", href: "#about" },
    { name: "Servicios", href: "#services" },
    { name: "Cómo trabajamos", href: "#how-we-work" },
    { name: "Proyectos", href: "#projects" },
    { name: "Testimonios", href: "#testimonials" },
    { name: "FAQ", href: "#faq" },
    { name: "Contacto", href: "#contact" },
  ],
  contactCta: "Hablemos de infra 🚀",
  toggleMenu: "Alternar menú",
  hero: {
    eyebrow: "YoaDevOps Consulting",
    title: "Infrastructure. Automation. DevOps.",
    tagline:
      "Soy Yoan, fundador de YoaDevOps Consulting. Ayudo a equipos a mantener sus sistemas funcionando, automatizados y observables: servidores Linux, despliegues con Docker, monitoreo y CI/CD. 100% remoto para Latinoamérica y Europa.",
    whatsappCta: "Hablemos por WhatsApp",
    viewServices: "Ver servicios",
    profileAlt: "Yoan — Ingeniero de Infraestructura y DevOps",
  },
  about: {
    title: "Sobre mí",
    text: "Ingeniero de Infraestructura y DevOps con experiencia en entornos empresariales (más de 100 VMs) y en la automatización de plataformas de entrega modernas. Trabajo con Linux, Docker, Terraform, Ansible, Kubernetes/K3s, Helm, ArgoCD, GitHub Actions y GitLab CI, además de monitoreo con OpenTelemetry, OpenObserve, Zabbix y Checkmk. He administrado VMware ESXi/vCenter, Proxmox, TrueNAS y pfSense, construido plataformas reproducibles con Infraestructura como Código y automatizado configuraciones de red con Python, Ansible y Nornir. Hoy, en YoaDevOps Consulting, me enfoco en lo que mejor conozco: infraestructura confiable, despliegues repetibles y sistemas que realmente puedes observar.",
  },
  services: {
    title: "Servicios",
    subtitleBefore: "Infraestructura, automatización y operaciones de",
    subtitleAfter: "— alcance y precio acordados por escrito antes de empezar.",
    items: [
      {
        id: "linux",
        icon: "server",
        title: "Administración de Linux e infraestructura",
        tagline:
          "Servidores, virtualización, redes, respaldos y hardening para que tus sistemas sigan arriba — y sepas por qué.",
        badge: "A medida",
        deliverables: [
          "Instalación y hardening de servidores Linux",
          "Virtualización con VMware / Proxmox y almacenamiento",
          "Respaldo, restauración y recuperación ante desastres",
          "Optimización de rendimiento y respuesta a incidentes",
        ],
      },
      {
        id: "docker",
        icon: "docker",
        title: "Docker y despliegue de aplicaciones",
        tagline:
          "Del Dockerfile a producción: imágenes, registros, CI/CD y despliegues repetibles sin pasos manuales.",
        badge: "CI/CD",
        deliverables: [
          "Dockerfiles e imágenes optimizadas",
          "Registro privado y escaneo de imágenes",
          "Pipelines CI/CD (GitHub Actions / GitLab CI)",
          "Despliegues sin downtime y rollback",
        ],
      },
      {
        id: "monitoring",
        icon: "chart",
        title: "Monitoreo y observabilidad",
        tagline:
          "Dashboards, logs, alertas y SLOs que te dicen qué se rompió antes de que lo digan tus usuarios.",
        badge: "Visibilidad 24/7",
        deliverables: [
          "OpenTelemetry, OpenObserve, Zabbix y Checkmk",
          "Dashboards, alertas y escalado de guardias",
          "Logs, métricas y trazas en un solo lugar",
          "Análisis post-incidente y planes de mejora",
        ],
      },
      {
        id: "automation",
        icon: "cogs",
        title: "DevOps y automatización",
        tagline:
          "Infraestructura como Código, GitOps y automatización que quitan trabajo repetitivo a tu equipo.",
        badge: "IaC + GitOps",
        deliverables: [
          "Módulos con Terraform y Ansible",
          "Kubernetes / K3s con Helm, Kustomize y ArgoCD",
          "Pruebas, escaneos de seguridad y despliegues automáticos",
          "Documentación y entrega al equipo",
        ],
      },
      {
        id: "redes",
        icon: "network",
        title: "Redes y automatización de redes",
        tagline:
          "Redes estables, documentadas y con configuración automatizada: desde DNS y firewalls hasta Python, Ansible y Nornir.",
        badge: "Python + Ansible",
        deliverables: [
          "Administración y troubleshooting de redes",
          "Configuración de DNS, DHCP y firewalls",
          "Documentación de infraestructura de red",
          "Gestión automatizada de configuraciones de dispositivos",
          "Network automation con Python, Ansible y Nornir",
          "Automatización de cambios y validaciones de red",
        ],
      },
    ],
    cta: "Solicitar cotización",
    terms:
      "Remoto primero · Zonas horarias LATAM / UE · Alcance y precio por escrito · Por contrato",
  },
  process: {
    title: "Cómo trabajamos",
    subtitle: "Descubrimiento → Propuesta → Implementación → Entrega. Cuatro pasos, sin sorpresas.",
    steps: [
      {
        title: "Descubrimiento",
        text: "Revisamos tu infraestructura actual, accesos y puntos de dolor. Una llamada corta basta para entender el alcance.",
      },
      {
        title: "Propuesta",
        text: "Recibes una propuesta escrita con alcance, plazo, precio y qué necesitamos de tu parte. Sin compromiso.",
      },
      {
        title: "Implementación",
        text: "Construimos, migramos o automatizamos por etapas, con avances visibles y cambios revisados con tu equipo.",
      },
      {
        title: "Entrega",
        text: "Entregamos el sistema funcionando, documentado y con un recorrido de uso. Soporte y SLA se acuerdan aparte.",
      },
    ],
  },
  projects: {
    title: "Proyectos y casos de éxito",
    caseStudiesTitle: "Casos de éxito",
    caseStudiesSubtitle:
      "Trabajos reales de infraestructura, automatización y entrega: desde la auditoría hasta lo que realmente corre en el clúster.",
    otherTitle: "Otros proyectos",
    otherSubtitle: "Otras plataformas y productos construidos en el camino.",
    viewProject: "Ver proyecto",
    stackNote:
      "Experiencia práctica con Linux, redes, Terraform, Ansible, Nornir, Docker, Kubernetes/K3s, Helm, ArgoCD, GitHub Actions, GitLab CI, OpenTelemetry, OpenObserve, Zabbix, Checkmk y Trivy.",
    items: {
      "Pipeline Doctor": {
        title: "Pipeline Doctor",
        description:
          "CLI y GitHub Action que audita pipelines de CI antes de que cuesten el repo: secretos en workflows, dependencias vulnerables, acciones sin fijar, timeouts ausentes y salud post-despliegue (digest de imagen, sync de ArgoCD, rollout, HTTP/TLS, Postgres, pods). Seis familias de checks, seis formatos de salida —incluidos SARIF y JUnit—, baselines para adopción gradual y 276 pruebas. Publicado en npm y probado en repos reales.",
      },
      "Tasks App Platform": {
        title: "Tasks App Platform",
        description:
          "Demo integral de ingeniería de plataforma: un git push dispara GitHub Actions (lint, pruebas, escaneo Trivy) → Harbor → ArgoCD app-of-apps despliega la plataforma desde git. Tráfico con Kubernetes Gateway API y TLS automatizado, secretos con Sealed Secrets, políticas con Kyverno, observabilidad con OpenObserve, respaldos con Velero. Cada capa declarada en git y reproducible en cualquier clúster k3s.",
      },
      "Terraform Docker Platform": {
        title: "Terraform Docker Platform",
        description:
          "Infraestructura como Código modular con Terraform y el proveedor Docker: una aplicación completa de tres capas (PostgreSQL, API REST Django y frontend React) desplegada con módulos reutilizables y orientados a producción.",
      },
      "Terraform Kubernetes Platform": {
        title: "Terraform Kubernetes Platform",
        description:
          "Aplicación en Kubernetes aprovisionada con el proveedor de Terraform: módulos reutilizables despliegan PostgreSQL, Django REST Framework, React, ConfigMaps, Secrets, StatefulSets, Deployments, Services e Ingress en un entorno de tipo productivo.",
      },
      "TaskApp GitOps Kubernetes Platform": {
        title: "TaskApp GitOps Kubernetes Platform",
        description:
          "Flujo GitOps orientado a producción para una aplicación full-stack en Kubernetes: empaquetado Helm, registro privado Harbor, despliegues automáticos con ArgoCD y ciclo de vida de la aplicación gestionado desde git.",
      },
      "CajaYa — Mipyme Management SaaS": {
        title: "CajaYa — Mipyme Management SaaS",
        description:
          "Producto SaaS que fundé y construí de principio a fin: facturación, inventario y control diario de caja en una PWA multi-tenant sobre Supabase, con lectura sin conexión, RPCs transaccionales de Postgres, facturas PDF por WhatsApp y suite completa de pruebas Vitest + Playwright.",
      },
      "Buildora — Full-Stack Scaffold Generator": {
        title: "Buildora — Full-Stack Scaffold Generator",
        description:
          "CLI open source y gratuita que genera un proyecto full-stack completo con auth, base de datos, Docker y CI funcionando desde el primer commit. Tres caminos — Next.js + NestJS + Prisma, React + Vite + Django y Angular + FastAPI — publicada en npm como buildora.",
      },
      "Ecommerce Full-Stack Platform": {
        title: "Ecommerce Full-Stack Platform",
        description:
          "Plataforma ecommerce con frontend Angular 18 y backend NestJS sobre PostgreSQL + Prisma: autenticación JWT, pagos PayPal, correos de pedido, interfaz claro/oscuro y despliegue en producción en Vercel.",
      },
      "REIKO'S LLC — Logistics Landing": {
        title: "REIKO'S LLC — Logistics Landing",
        description:
          "Sitio corporativo para una empresa de logística con Angular 18 y TailwindCSS: páginas de servicios, carrusel animado, formulario de cotización funcional con Formspree e imágenes WebP optimizadas de 5,2 MB a 364 KB.",
      },
      "WelcomeHome — Real Estate Platform": {
        title: "WelcomeHome — Real Estate Platform",
        description:
          "Plataforma inmobiliaria para una agencia cubana: listados públicos, páginas de detalle y panel de administración, con React + Vite + TypeScript en el frontend y Supabase (PostgreSQL, Auth, Storage) en el backend.",
      },
    },
  },
  testimonials: {
    title: "Testimonios",
    subtitleBefore: "Lo que dicen clientes reales de trabajar con",
    subtitleAfter: ".",
    note: "Estas referencias son de proyectos anteriores; mi foco actual es la consultoría de infraestructura y DevOps.",
    contexts: {
      "welcome-home": "Plataforma inmobiliaria · Cuba",
      "reikos-llc": "Sitio web de empresa logística · EE. UU.",
    },
  },
  faq: {
    title: "Preguntas frecuentes",
    subtitle: "Servicios, precios, alcance, soporte y contratación — las respuestas cortas.",
    items: [
      {
        question: "¿Qué hago exactamente?",
        answer:
          "Administro infraestructura Linux y redes, despliego aplicaciones con Docker, configuro monitoreo y observabilidad, y automatizo la entrega y la configuración de red con IaC, CI/CD, GitOps, Python, Ansible y Nornir. Ya no ofrezco desarrollo de páginas web como servicio.",
      },
      {
        question: "¿Cómo se cotiza un proyecto?",
        answer:
          "Depende del alcance. Después del descubrimiento te envío una propuesta escrita con precio y plazo exactos. Sin sorpresas por horas y sin trabajo sin alcance acordado.",
      },
      {
        question: "¿Trabajas fuera de Cuba?",
        answer:
          "Sí. Trabajo 100% remoto para Latinoamérica y Europa, incluida Cuba, en inglés o español, y me ajusto a la zona horaria de tu equipo.",
      },
      {
        question: "¿Qué accesos necesitas para empezar?",
        answer:
          "Primero accesos de solo lectura cuando sea posible: repositorio, CI, dashboards y un entorno de staging. Las credenciales de producción se entregan solo cuando hacen falta y quedan documentadas.",
      },
      {
        question: "¿En cuánto tiempo está listo?",
        answer:
          "Una auditoría puede llevar días; configurar una plataforma o migrar suele medirse en semanas. El plazo exacto va en la propuesta escrita.",
      },
      {
        question: "¿Ofreces soporte después de la entrega?",
        answer:
          "Sí, por acuerdo: horas sueltas, un plan mensual o un SLA con tiempos de respuesta definidos. Si algo falla por mi trabajo, lo corrijo.",
      },
      {
        question: "¿Puedes trabajar con mis herramientas actuales?",
        answer:
          "Sí. Trabajo con GitHub Actions, GitLab CI, Terraform, Ansible, Kubernetes/K3s, ArgoCD, OpenTelemetry, OpenObserve, Zabbix, Checkmk y Docker. Si ya tienes un stack, nos adaptamos a él.",
      },
    ],
  },
  contact: {
    title: "Hablemos de infraestructura",
    description:
      "Cuéntame qué sistema necesitas estabilizar, automatizar u observar. Te responderé con los siguientes pasos.",
    nameLabel: "Nombre",
    namePlaceholder: "Tu nombre",
    emailLabel: "Correo",
    emailPlaceholder: "tu@correo.com",
    messageLabel: "Mensaje",
    messagePlaceholder: "Cuéntame sobre tu infraestructura, stack o problema actual...",
    send: "ENVIAR MENSAJE",
    formNote: "Abre tu app de correo con el mensaje ya redactado.",
    formStatus: "Se está abriendo tu app de correo con el mensaje listo. Si no abre, escríbeme directamente.",
    emailSubject: "Consulta de infraestructura",
    whatsappText: "Hola Yoan, vi tu web de YoaDevOps Consulting y quiero hablar de infraestructura/DevOps.",
  },
  footer: {
    role: "Ingeniero de Infraestructura • Automatización de Redes • Ingeniero DevOps • Ingeniero de Plataforma",
    builtWith: "Hecho con",
    copyright: "Todos los derechos reservados.",
  },
};

export const dictionary: Record<Lang, Dict> = { en, es };
