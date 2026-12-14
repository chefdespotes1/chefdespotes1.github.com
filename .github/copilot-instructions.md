# Project context rules

The repository's code and authoritative existing documentation are the source of truth. `.github/memory/` is a compact, derived cache for navigation and stable facts; it is not a specification and may be stale.

## Read in this order

1. Read `.github/memory/project.md` when project context is needed.
2. Follow its pointers to `.github/memory/architecture.md`, `.github/memory/features.md`, and applicable decision or convention notes.
3. Check the relevant `.github/memory/cache/*-index.md` before opening a file or revisiting a directory.
4. Read the smallest necessary source range to verify behavior or resolve missing, stale, or conflicting evidence.

Do not scan the repository or read all memory files by default. If a memory file is absent or unhelpful, say so and use a narrow search. Avoid repeated searches for context already captured by a verified memory entry.

## Evidence and uncertainty

- Never invent features, routes, APIs, services, data stores, commands, or dependencies.
- Every factual memory entry must cite repository-relative source paths and useful locators. Record a commit or verification date when available.
- Treat entries marked `stale` or `unknown` as hints only; verify them before relying on them.
- When source and memory disagree, trust source, correct only the affected memory entries, and surface material conflicts.
- Distinguish observed facts from hypotheses and plans. Do not promote a hypothesis to fact without evidence.

## Change discipline

- Make the requested code change without unrelated edits.
- Do not create or modify files intended for download. Provide their contents in the conversation instead, unless the user explicitly requests file creation or modification.
- Update only the memory sections and indexes affected by verified changes. Do not regenerate the entire memory or rewrite unrelated documentation.
- Prefer short pointers and stable architectural facts over source excerpts, full signatures, or duplicated documentation.
- Do not remove uncertainty by guessing. State what could not be verified and what evidence would be required.
- If indexing is manual, say so. Do not imply that this framework automatically scans, watches, or validates a repository.

## Task completion

Before reporting completion, verify the changed code and any memory updates against their cited evidence. Mention relevant stale memory, missing evidence, and validation limits explicitly.
