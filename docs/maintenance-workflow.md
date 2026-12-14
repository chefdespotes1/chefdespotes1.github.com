# Maintenance workflow

## Before a task

1. Determine whether the request needs project context. For isolated general questions, avoid loading irrelevant memory.
2. Read `.github/memory/project.md`.
3. Follow only the relevant topic pointers and one or more matching indexes.
4. Check the freshness and evidence status of any fact that affects the answer.
5. Search for a symbol or path before opening files. Read only the smallest useful source range.
6. If memory is missing, stale, or contradicted, verify from code or authoritative documentation and state uncertainty where evidence is incomplete.

## During implementation

- Let the task and source evidence define scope; memory does not authorize unrelated changes.
- Keep a short list of verified findings and their source locations instead of rereading files.
- Do not scan unrelated folders to gain general familiarity.
- Do not assume an index is complete or that an empty index proves absence.

## After a change

1. Identify which memory claims depend on the changed source.
2. Verify the new behavior/configuration in the code and relevant tests or authoritative docs.
3. Update only affected facts and index entries; remove broken pointers.
4. Add or update evidence and freshness status. Mark unresolved items stale/unknown.
5. Review the memory diff for source duplication and unsupported claims.

## Broad changes and initial adoption

A first-time bootstrap may need a broad discovery pass. Avoid pretending it is incremental: identify the areas inspected, prioritize frequently used modules, and leave the rest explicitly unindexed. Later updates should use changed files and known dependency boundaries as hints, then verify only affected facts. If dependencies are unknown, do not imply that a narrow update is complete.

## Completion note

Report code validation separately from memory maintenance. Mention any stale sections, missing evidence, or unverified broad areas that could affect the result.
