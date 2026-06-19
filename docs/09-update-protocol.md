# 09 — Update protocol (READ THIS)

These docs only work if they stay current. Follow the rules below on **every** working session.

## When to update — decision table

| You did this in the project                                          | Update these docs                          |
|----------------------------------------------------------------------|--------------------------------------------|
| Added / removed / renamed a file                                     | `04-file-map.md`                           |
| Added / removed a page route                                         | `04-file-map.md`, `05-pages-spec.md`       |
| Changed a page's status (stub → partial → live)                      | `05-pages-spec.md`, `08-progress-log.md`   |
| Edited Directus types in `lib/directus.ts` (added/removed field)     | `06-cms-schema.md`                         |
| Swapped fallback data for a real Directus call                       | `05-pages-spec.md`, `06-cms-schema.md`, `08-progress-log.md` |
| Changed a colour token, font, parallax overlay, or layout invariant  | `03-design-rules.md`                       |
| Bumped a major dependency or changed `next.config.mjs`               | `01-tech-stack.md`                         |
| Changed where a layer is hosted (IONOS / Railway split)              | `01-tech-stack.md`, `02-architecture.md`   |
| Finished a phase or shifted scope between phases                     | `07-implementation-plan.md`, `08-progress-log.md` |
| Anything material at all                                             | Add a `08-progress-log.md` entry           |

## How to update — the discipline

1. **Edit the doc in the same change as the code.** No "I'll update the docs later." Later never comes.
2. **Always log to `08-progress-log.md`.** New entry at the top, dated, three lines max:
   ```
   ## 2026-MM-DD — short title
   - What changed (file paths)
   - Why (one line)
   - Optional: what's now unblocked
   ```
3. **Trim what's outdated, don't accumulate.** If a sentence no longer matches the code, delete it the moment you notice — don't add a "previously" footnote.
4. **If a doc and the code disagree, the code wins.** Fix the doc, then add a progress-log entry noting the drift you corrected.
5. **Cross-link with markdown** so paths stay clickable in the IDE: `[lib/directus.ts](../lib/directus.ts)`.

## What NOT to put in docs/

- Implementation snippets that the code itself already shows clearly.
- Long prose. These are working notes, not a manual. If a section grows past ~50 lines without good reason, it's probably saying too much.
- Anything secret. `NEXT_PUBLIC_*` is fine; real keys never go here.
- Per-task TODO lists — those belong in your live todo tool, not in version-controlled docs.

## Session-start checklist for Claude

When starting a fresh session on this repo:

1. Read `CLAUDE.md` (already auto-loaded).
2. Read `docs/00-INDEX.md`, then any of 01–08 that look relevant to the user's request.
3. **Do not re-derive context** by globbing the whole repo if a doc already answers it.
4. As soon as your changes land, return to this doc's table and update what shifted.
