<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Sample data lives in `src/data/` typed by `src/data/types.ts`; screens never hard-code records. Why: a backend can replace the data files without touching screens.
- Records link by id (`clientId`, `projectId`, `assigneeId`, `ownerId`); never store a copy of a name. A lead and its client are one `Client` record. Why: every module must show the same client, employee and project.
- Shared mutable state goes through `src/lib/workspace-store.tsx` (generic `add`/`update`/`remove`/`log`/`notify` plus task actions); module-specific actions are hooks in `src/lib/actions/<module>.ts` built on those. Why: one seam to swap for server calls later.
- Derived numbers (overdue, invoice totals and balances, SLA) come from `src/lib/selectors.ts`. Why: counts must agree across screens.
- Task routing logic lives only in `src/lib/orchestration.ts` and is covered by `orchestration.test.ts`. Why: the assignment rule is the product's core and must stay testable.
- Sign-in is a browser-only demo session in `src/lib/demo-auth.ts`; private screens live under `src/routes/_authenticated/` (client-rendered). Why: replace that one file and the gate when real accounts are added.
- Detail pages are sibling route files with a trailing underscore (`projects_.$projectId.tsx`). Why: list pages are full pages without an Outlet.
- Use `src/components/app/page.tsx`, `ui.tsx` and `worker.tsx` for headers, cards, status and priority labels, confirm dialogs, filters and human-vs-AI cues. Why: one consistent look and a single human-vs-AI visual cue.
- Permission checks call `can(module, action)` from the store, driven by Settings. Why: it demonstrates intended behaviour; it is not real access security.
