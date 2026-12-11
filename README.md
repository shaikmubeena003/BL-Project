# WORKFORCE AI — Hybrid Workforce & Client Operations Platform

**One platform. Human employees. AI employees. One intelligent workforce.**

WORKFORCE AI is a prototype hybrid workforce and client operations platform built with **TanStack Start, React, TypeScript, and Tailwind CSS**. It brings human employees, permission-scoped AI assistants, clients, leads, projects, tasks, invoicing, support, and reporting into one shared workspace.

---

## Core Feature: Human–AI Workforce Orchestration

Instead of treating tasks and AI tools separately, WORKFORCE AI routes work across people and AI assistants using deterministic rules in `src/lib/orchestration.ts` (`assignTask`):

1. **Eligibility & permissions:** Checks worker availability (`Active` or `Busy` with spare capacity `load < capacity`), matching `skill`, and required `permission`.
2. **Human vs. AI routing:** Routine `automatable` tasks route to an eligible AI assistant first; complex or judgement-heavy work routes to a human employee.
3. **Workload balancing:** Selects the least-utilized qualified worker (`load / capacity`) and explains the routing reason in plain language.
4. **Human approval gate:** Sensitive work assigned to an AI assistant sets `requiresApproval` so a manager must approve or decline it in the Command Center before execution.

---

## Included Screens & Modules

- **Public Website (`/`, `/login`, `/signup`):** Product overview, orchestration preview, and browser-based demo authentication.
- **Command Center (`/dashboard`):** Summary KPIs, revenue and human-vs-AI workload charts, interactive **Orchestration Queue** (`Auto-assign`), **Pending Approvals** (`Approve` / `Decline`), client pipeline, and activity feed (`Simulate AI action`).
- **Tasks (`/tasks`) & Projects (`/projects`):** Task list with filtering (`Open`, `Unassigned`, `Overdue`, `All`), auto-assignment, and project tracking.
- **Workforce (`/workforce`) & AI Employees (`/ai-employees`):** Human team directory with skills and capacity bars alongside AI assistants with configured scopes and success rates.
- **Clients & Leads (`/clients`):** Unified account records tracking leads through conversion and active client management.
- **Workflow Automation (`/workflows`):** Repeatable multi-step triggers and actions across people and AI assistants.
- **Finance (`/finance`):** Itemized invoices, payment tracking, and overdue summaries.
- **Support (`/support`):** Client tickets with priority badges, assignees, and status tracking.
- **Analytics (`/analytics`) & Settings (`/settings`):** Business performance charts, workspace details, and orchestration rule toggles.

---

## Tech Stack

- **Framework:** TanStack Start, TanStack Router, TanStack Query
- **UI:** React 19, TypeScript, Tailwind CSS v4, Radix UI, Lucide Icons, Recharts, Sonner
- **Testing & Tooling:** Vitest, Testing Library, ESLint, Prettier, Vite

---

## Project Structure

```text
src/
├── components/
│   ├── app/          # App shell, navigation, shared page/UI/worker cues
│   └── ui/           # Reusable Radix-based UI primitives
├── data/             # Typed domain models (types.ts) & sample datasets
├── lib/
│   ├── orchestration.ts       # Deterministic human–AI task routing logic
│   ├── orchestration.test.ts  # Unit tests for routing rules
│   ├── selectors.ts           # Derived task, invoice, and ticket metrics
│   ├── workspace-store.tsx    # In-memory shared workspace state
│   └── demo-auth.ts           # Browser localStorage demo session
└── routes/           # File-based TanStack routes (__root, public, _authenticated)
```

---

## Prototype Scope Note

This repository is an interactive front-end/SSR prototype:
- Authentication (`src/lib/demo-auth.ts`) uses a browser-only demo session (`localStorage`).
- Workspace records and AI assistant actions (`src/lib/workspace-store.tsx`) run on in-memory sample data and simulated executions rather than a live database or external LLM API.

---

## Running Locally

### Prerequisites
- **Node.js** and **npm**

### Commands
```powershell
npm install
npm run dev
```
Open the local URL printed in the terminal (typically `http://localhost:5173/`).

### Additional Scripts
- `npm run build` — build production client and server bundles (`vite build`)
- `npm run preview` — preview the production build (`vite preview`)
- `npm test` — run unit and routing tests (`vitest run`)
- `npm run lint` — run ESLint (`eslint .`)
- `npx tsc --noEmit` — run TypeScript type checking
