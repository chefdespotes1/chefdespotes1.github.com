---
description: Bootstrap or refresh a compact, evidence-backed .github/memory/ for the current repository.
---

# Create project memory

Create or refresh the current workspace's `.github/memory/` as a compact navigation cache. Use current source code and authoritative project documentation as evidence; never treat old memory as proof.

## Procedure

1. Check whether `.github/memory/` already exists. Read `.github/memory/project.md` and the relevant indexes before exploring, if present. Preserve useful user-authored content and update only what is stale or missing.
2. Establish the repository root and inspect its top-level structure, existing instructions, authoritative docs, manifests, and available source entry points. Use targeted searches to identify major modules and their evidence.
3. Generate or update these files, using the matching `templates/` when available:
   - `.github/memory/project.md`
   - `.github/memory/architecture.md`
   - `.github/memory/features.md`
   - `.github/memory/decisions.md`
   - `.github/memory/conventions.md`
   - `.github/memory/dependencies.md`
   - `.github/memory/roadmap.md`
   - `.github/memory/changelog.md`
   - `.github/memory/cache/files-index.md`
   - `.github/memory/cache/services-index.md`
   - `.github/memory/cache/routes-index.md`
   - `.github/memory/cache/database-index.md`
   - `.github/memory/cache/commands-index.md`
   - `.github/memory/cache/modules-index.md`
4. Keep `.github/memory/project.md` as a brief router. Put only stable, task-relevant facts in topic files. Make indexes sparse pointers to paths and useful symbols/headings; do not copy source code or create a complete file-by-file inventory.
5. For each factual entry, cite repository-relative source paths and useful locators. Record a revision or verification date when available. Mark facts `verified`, `stale`, or `unknown`; distinguish current behavior from plans and proposals.
6. Never invent features, routes, APIs, services, databases, commands, dependencies, conventions, or decisions. Verify claimed absence before writing "none"; otherwise write "unknown" and state what evidence would resolve it.
7. If the repository is too large to inspect comprehensively, prioritize entry points and high-value modules, leave uninspected areas explicitly unknown, and state the coverage limits. Do not claim a complete scan or automatic incremental indexing.
8. Check that generated relative links resolve and that the memory does not contradict inspected source. Summarize created/updated files, evidence inspected, and known gaps.

## Safety and scope

- Do not modify application source code, project configuration, or existing documentation as part of this command.
- Do not overwrite existing memory wholesale. Preserve unrelated verified entries and make scoped edits.
- If an existing `.github/memory/` has a conflicting schema or unsupported user content, explain the conflict and avoid destructive rewrites.
- If the repository has no usable source or authoritative docs, create only a minimal project entry that states the evidence gap; do not fill other files with guesses.
