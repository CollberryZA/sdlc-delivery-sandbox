# LedgerFlow | Agile Delivery Simulation Sandbox

**Simulation Sandbox** repository demonstrating end-to-end Scrum Master & Technical Project Management governance across a multi-sprint, AI-native expense and tax-deduction platform (**LedgerFlow**).

> **Note:** This is a sanitized **Simulation Sandbox** used for portfolio evidence—demonstrating Jira backlog architecture, Confluence governance, GitFlow, and workflow automation.

## Delivery Governance & Tooling
- **Jira Space (`SBX`):** 7 Epics, 50 Stories/Tasks across Sprints 0–4 (`To Do → In Progress → In Review → QA/UAT → Done`)
- **Confluence Space:** Root Governance (*BRS, Visibility, Scorecards/KPIs, Architecture, Team Norms*) + Sprint Ceremony records (*Planning, Refinement, Review Outcomes, Retrospectives*)
- **Automation:** GitHub PR merge → auto-transition Jira ticket to `Done` + 48h stale-blocker alerts

## Sprint Roadmap
- **Sprint 0 (Governance):** Team Norms, Working Agreement, Definition of Ready, Definition of Done, GitFlow, Code Review Standards
- **Sprint 1 (Backend & Events):** PostgreSQL persistence, JPA, Redis/Mongo caching, REST + GraphQL APIs, Kafka events, OpenTelemetry
- **Sprint 2 (Frontend Workspace):** React + Vite + TypeScript dashboard, Expenses CRUD, Mileage log, Receipt OCR UI, Deductions view
- **Sprint 3 (DevOps & Cloud):** Distroless Docker, Kubernetes, Lambda + Textract OCR, GitHub Actions OIDC, CloudFormation, cost guardrails
- **Sprint 4 (AI & RAG):** Python sidecar, pgvector embeddings, RAG deduction suggestions, MCP server, multi-agent classification

## Branching Convention (GitFlow)
- `main` (protected) ← `develop` ← `feature/SBX-<ticket>-<short-description>`
- Every branch and Pull Request references its Jira issue key (e.g., `SBX-32`).
