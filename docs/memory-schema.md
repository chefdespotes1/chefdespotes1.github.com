# Memory schema

## Purpose and precedence

Memory is a compact, disposable cache that saves repeated discovery. Current source and authoritative documentation remain the source of truth. When they conflict with memory, source wins and the affected memory entry is corrected.

## Four context levels

1. **Project:** `.github/memory/project.md` is the short router. Keep it to identity, boundaries, source hierarchy, and pointers.
2. **Topics:** architecture and features explain stable structure and behavior. Decisions, conventions, dependencies, roadmap, and changelog provide focused supporting context.
3. **Indexes:** cache files map a concept to source paths and locators. Read only the index relevant to the task.
4. **Source:** inspect implementation only when necessary to verify behavior, resolve uncertainty, or make a change.

The levels are progressive, not a mandatory checklist. Stop when enough evidence is available.

## Fact record

Each factual entry should be independently useful and contain:

- **Claim:** a short statement, not copied implementation.
- **Status:** `verified`, `stale`, or `unknown`.
- **Evidence:** repository-relative path plus a symbol, heading, or other locator.
- **Freshness:** commit/revision or verification date when available.

If evidence is absent, mark the fact unknown. If cited source changed or cannot be checked, mark it stale. Do not silently convert assumptions or plans into facts.

## Index format

Indexes are sparse navigation aids, not exhaustive file listings. Add an entry when it helps answer recurring queries or navigate a subsystem. Prefer stable paths and symbols; avoid line numbers that drift unless the repository has a reliable generation mechanism.

Keep empty inventories honest: "none verified" is safer than an invented entry. An index is never proof that no additional implementation exists unless the relevant source was actually checked.

## Freshness and invalidation

- A code change invalidates only claims that depend on the changed behavior or structure.
- When unsure which facts depend on a change, mark the smallest relevant area stale and verify it.
- Removed or moved source invalidates its pointers.
- A periodic sample check can uncover drift; it does not certify every entry.
- Memory can be rebuilt from source; never preserve an incorrect fact merely because it is old.

## Size budget

There is no universal token budget. Keep the first-level page especially small, and split topic detail rather than inflating the entry point. Remove facts that are duplicated, low-value, or already easy to discover. Judge memory quality by useful task context and correctness, not by file count.
