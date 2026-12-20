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

* ## Delivery Evidence & Visibility (Use Case 01: LedgerFlow)

- **Confluence Hub (`LS`):** Use Case 01 — LedgerFlow (Overview + Image 01–04 child pages)
- **Governance & Portfolio Spaces:** `SDCL` (standards/DoR/DoD/GitFlow) and `CO` (gap tracker & analytics)
- **Jira Projects (`LF`, `CTP`, `CMD`):** Referenced by key (`LF-26`–`LF-31`, `LF-50`, `LF-57`, `LF-58`, `LF-74`, `LF-17`, `LF-18`). *Note: Jira boards and projects are currently private; sanitized screenshots and Confluence child pages provide external visibility.*
- **Clean-Room Rule:** Synthetic/sandbox data only; no PII, credentials, or proprietary employer records.

## Governance & Delivery Guardrails

* **Net Committable Capacity:** `Available Hours × 0.75`
* **Mandatory Rescue Trigger:** `SPI < 0.80` or two consecutive missed sprint goals
* **Clean-Room Policy:** Synthetic data only — zero real PII, production credentials, or confidential secrets in sandbox artifacts.
