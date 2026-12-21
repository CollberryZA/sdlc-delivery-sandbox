# LedgerFlow | Agile Delivery Simulation Sandbox

End-to-end Scrum Master and Technical Project Management simulation sandbox demonstrating delivery governance, sprint cadence, engineering workflow controls, and release verification across a multi-sprint, AI-native expense and tax-deduction platform (**LedgerFlow**).

## Linked Workspaces & Artifacts

* **Jira Project:** `LedgerFlow - Project Sandbox` (`LF`) — Backlog, Sprints 1–4, Epics (`LF-2`–`LF-5`, `LF-19`–`LF-25`), and child stories/tasks.
* **Confluence Space:** `LedgerFlow - Sandbox` (`LS`) — Project documentation aligned to the DigiBerry Master SDLC & Portfolio Hub (`00`–`20`):
  1. [LF-01: Start-Up & Governance](https://dbagiletrainingworkshop.atlassian.net/wiki/x/HgC_Ag) — Charter, isolation boundary, RACI, working agreements, DoR/DoD, and RAID log.
  2. [LF-02: System Architecture & Technical Docs](https://dbagiletrainingworkshop.atlassian.net/wiki/x/BgC8Ag) — System architecture, persistence/queries, API/security/events, UI/sidecar scope, and CI/CD delivery stages.
  3. [LF-03: UI Wireframes & Prototypes](https://dbagiletrainingworkshop.atlassian.net/wiki/x/BwDGAg) — User journeys, screen flows, prototype decisions, validation states, and accessibility checks.
  4. [LF-04: Sprints & Ceremonies](https://dbagiletrainingworkshop.atlassian.net/wiki/x/NQC_Ag) — Sprint goals, capacity calculations, committed scope, and Planning, Refinement, Review/Demo, and Retrospective records.
  5. [LF-05: Scrum Master & Team Metrics](https://dbagiletrainingworkshop.atlassian.net/wiki/x/CYC8Ag) — Velocity, cycle time, Schedule Performance Index (SPI), capacity, and rescue trigger tracking.
  6. [LF-06: Status Updates & Evidence](https://dbagiletrainingworkshop.atlassian.net/wiki/x/LIC7Ag) — RAG status reporting, blockers/rescue watch, release readiness, and verification proof.

## Repository Structure & Workflow Conventions

* `.github/workflows/` — GitHub Actions CI workflow automation (including unit test checks).
* `.github/pull_request_template.md` — Pull request template structured around Jira issue tracking.
* `src/` — Application and test code (including health payload generator unit tests).
* `package.json` — Project start and test scripts.

### Jira & Git Traceability
* Reference Jira issue keys in the `[LF-XX]` format (for example, `[LF-02]` or `[LF-20]`) across branches, commits, and pull requests so code changes map cleanly back to sprint backlog items and Confluence evidence.

## Delivery Evidence & Visibility (Use Cases 01–03)

- **Portfolio:** [colleen-thomas.digiberry.io](https://colleen-thomas.digiberry.io/)
- **Confluence Evidence Hub (`LS`):** Three parent Use Case pages nested under `LF-01: Start-Up & Governance`, each paired with four child evidence pages (`Image 01`–`04`).
- **Governance & Analytics Spaces:** `SDCL` (delivery standards, DoR/DoD, GitFlow, code review) and `CO` (gap & visibility tracker, flow analytics).
- **Jira Projects (`LF`, `CTP`, `CMD`):** Referenced at the epic/anchor-ticket layer (`LF-11`, `LF-15`, `LF-17`, `LF-18`, `LF-19`, `LF-26`–`LF-31`, `LF-50`, `LF-74`). *Note: Jira boards and projects are private; Confluence child pages and sanitized repo assets provide external visibility.*
- **Clean-Room Rule:** Synthetic/sanitized sandbox data only—no PII, credentials, or proprietary employer/client records.

---

### Use Case 01: LedgerFlow — Clean-Room Financial Ledger & Agile Delivery Sandbox

End-to-end Agile delivery simulation demonstrating full SDLC governance from Gate 1 BRS sign-off through Jira–GitHub Smart Commits, relational schema design, QA regression, and controlled release.

- **Confluence (`LS`):** `Use Case 01 — LedgerFlow` (Overview + `UC01 — Image 01` to `04` child pages)
- **Traceability:** Feature branches (`feature/LF-XX-*`), PRs, and commits linked to Jira keys (`[LF-XX]`) transitioning across `To Do → In Progress → Code Review → QA → UAT → Done`.
- **Key Artifacts:** `docs/BRS.md`, `docs/ERD.md`, `docs/RELEASE_RUNBOOK.md`, unit/E2E suites, and `.github/workflows/ci-cd.yml`.

---

### Use Case 02: Distributed Squad Velocity & Flow Optimization Playbook

Redesigned Jira workflows, WIP limits, Definition of Ready (DoR) gates, async standup handoffs, and shift-left QA pairing for distributed engineering squads operating across time zones (built on clean-room `LedgerFlow` sandbox telemetry).

- **Confluence (`LS`):** `Use Case 02 — Distributed Squad Velocity & Flow Optimization Playbook` (Overview + `UC02 — Image 01` to `04` child pages)
- **Visual Assets (`assets/media/`):**
  - `assets/media/uc02_01_squad_wip_board.png` — **Image 01:** Distributed Squads WIP & Blocker Board (`LF-74`, `LF-50` escalations, WIP caps)
  - `assets/media/uc02_02_cfd_cycle_time.png` — **Image 02:** Cumulative Flow & Cycle-Time Analytics (throughput vs. scope, stage aging, cycle-time deltas)
  - `assets/media/uc02_03_governance_playbook.png` — **Image 03:** DoR Gates, Async Handoffs & QA Playbook (`LF-28`, `LF-11`, `LF-15`, `LF-29`–`LF-31`)
  - `assets/media/uc02_04_retro_flow_scorecard.png` — **Image 04:** Executive Retrospective & Flow Scorecard (carryover reduction, lead-time stability, morale, Amber gate rationale)

---

### Use Case 03: AI-Powered Sprint Summary & Release Note Generator

Human-in-the-loop workflow converting clean-room sprint telemetry, Git PR/commit metadata, and ceremony notes into auditable sprint recaps and release-note drafts—enforcing PII/credential redaction and explicit reviewer sign-off before publication.

- **Confluence (`LS`):** `Use Case 03 — AI-Powered Sprint Summary & Release Note Generator` (Overview + `UC03 — Image 01` to `04` child pages)
- **Visual Assets (`assets/media/`):**
  - `assets/media/uc03_01_ingestion_pipeline.png` — **Image 01:** Sprint Telemetry & Commit Ingestion Pipeline (Jira + PRs → Redaction Gate → Summary Builder)
  - `assets/media/uc03_02_sprint_summary_ui.png` — **Image 02:** AI Sprint Summary & Risk Digest View (sprint goal, carryover, open blockers, demo readiness)
  - `assets/media/uc03_03_release_notes_diff.png` — **Image 03:** Release Note Draft & Jira/PR Traceability (features, fixes, ops/config, rollback notes)
  - `assets/media/uc03_04_approval_scorecard.png` — **Image 04:** Human-in-the-Loop Sign-Off & Audit Scorecard (citation coverage, edit delta, Amber → Provisional Green gate)
## Governance & Delivery Guardrails

* **Net Committable Capacity:** `Available Hours × 0.75`
* **Mandatory Rescue Trigger:** `SPI < 0.80` or two consecutive missed sprint goals
* **Clean-Room Policy:** Synthetic data only — zero real PII, production credentials, or confidential secrets in sandbox artifacts.
