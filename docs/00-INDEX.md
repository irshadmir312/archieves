# docs/ — Claude Code context index

These files exist so a fresh Claude session gets full project context **without re-reading the entire codebase or past chat history**. Read in this order on session start:

1. [01-tech-stack.md](01-tech-stack.md) — every framework / service decision and why
2. [02-architecture.md](02-architecture.md) — the 4-layer system (Visitor → Frontend → CMS → Data)
3. [03-design-rules.md](03-design-rules.md) — colours, fonts, parallax, layout invariants (the non-negotiables)
4. [04-file-map.md](04-file-map.md) — annotated tree of every meaningful file in the repo
5. [05-pages-spec.md](05-pages-spec.md) — what each of the 11 pages does + current status
6. [06-cms-schema.md](06-cms-schema.md) — Directus collections, fields, and how the frontend fetches them
7. [07-implementation-plan.md](07-implementation-plan.md) — 4-phase delivery timeline + which phase we're in
8. [08-progress-log.md](08-progress-log.md) — running ledger of what is built, what is stubbed, what is next
9. [09-update-protocol.md](09-update-protocol.md) — **MUST READ** — rules for keeping these docs in sync

## The deal

- These docs replace the chat history. Trust them.
- After every meaningful change to the project, update the relevant doc(s) — see [09-update-protocol.md](09-update-protocol.md).
- If a doc contradicts the code, the code wins — fix the doc immediately.
- Keep entries terse. This is a working memory, not a brochure.
