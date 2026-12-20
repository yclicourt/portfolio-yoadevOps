# 🛠️ YoaDevOps Consulting — Infrastructure. Automation. DevOps.

<p align="center">
  <strong>Linux infrastructure · Docker deployments · Monitoring · DevOps automation</strong>
</p>

<p align="center">
  Reliable systems, repeatable deployments and infrastructure you can actually observe.
</p>

<p align="center">
  <a href="https://yoadevops.vercel.app/">🌐 Website</a>
  •
  <a href="https://github.com/yclicourt">📂 GitHub</a>
  •
  <a href="https://www.linkedin.com/in/yoancarlos/">💼 LinkedIn</a>
</p>

---

## 👨‍💻 About

YoaDevOps Consulting is the consulting arm of Yoan Carlos Licourt Acosta, an
Infrastructure / DevOps Engineer focused on enterprise infrastructure and
automation.

I work with:

- 🐧 Linux server administration and hardening
- 🌐 Network administration, DNS, DHCP, firewalls and network automation with Python, Ansible and Nornir
- 🖥️ VMware ESXi / vCenter, Proxmox, TrueNAS and pfSense
- 🐳 Docker, private registries and application deployments
- 📊 OpenTelemetry, OpenObserve, Zabbix and Checkmk
- ⚙️ Terraform, Ansible, Kubernetes / K3s, Helm and ArgoCD
- 🔄 CI/CD with GitHub Actions and GitLab CI
- 🔐 Trivy, Sealed Secrets and Kyverno

Everything is scoped and priced in writing before work starts. Remote-first,
for LATAM and Europe.

---

## 🛠️ Services

1. **Linux & Infrastructure Administration** — servers, virtualization,
   networks, backups and incident response.
2. **Docker & Application Deployment** — images, registries, CI/CD and
   repeatable releases.
3. **Monitoring & Observability** — dashboards, logs, alerts and SLOs.
4. **DevOps & Automation** — IaC, GitOps and automated delivery pipelines.
5. **Networking & Network Automation** — administration, troubleshooting,
   DNS/DHCP/firewalls, documentation and automated config/validation with
   Python, Ansible and Nornir.

How we work: **Discovery → Proposal → Implementation → Delivery**.

---

## 🌟 Selected case studies

### Pipeline Doctor

CLI and GitHub Action that audits CI pipelines before they cost you a repo:
secrets, vulnerable dependencies, unpinned actions, missing timeouts and
post-deploy health checks. Six check families, SARIF/JUnit output, baselines
and 276 tests.

[View project →](https://github.com/yclicourt/pipeline-doctor)

### Tasks App Platform

End-to-end platform engineering demo: GitHub Actions → Harbor → ArgoCD
app-of-apps, Gateway API with automated TLS, Sealed Secrets, Kyverno,
OpenObserve and Velero.

[View project →](https://github.com/yclicourt/tasks-app-platform-devops)

### Terraform platforms

Modular Infrastructure as Code with Terraform for Docker and Kubernetes
environments, following reusable production-oriented modules.

[Docker platform →](https://github.com/yclicourt/terraform-modules-task-app-fullstack)
·
[Kubernetes platform →](https://github.com/yclicourt/terraform-modules-kubernetes-tasks-app-fullstack)

---

## 🌐 Website

The site is a single-page React + Vite + TypeScript app with Tailwind CSS,
deployed on Vercel. It keeps the original dark/cyan/violet design and the
eight sections: Home, About, Services, How we work, Projects & Case Studies,
Testimonials, FAQ and Contact.

### 📸 Preview
![Preview](/public/preview_portfolio.png)

### Getting Started

```bash
git clone https://github.com/yclicourt/portfolio-yoadevOps
pnpm install
pnpm run dev
```

Build for production:

```bash
pnpm run build
pnpm run preview
```
