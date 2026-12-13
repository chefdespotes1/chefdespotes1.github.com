# Architecture memory

> Navigation summary, not a substitute for implementation evidence.

## Context flow

`project summary -> topic memory -> targeted index -> minimal source read`

- Level 1 routes the task to relevant knowledge.
- Level 2 captures stable system structure and feature boundaries.
- Level 3 maps concepts to source locations.
- Level 4 is authoritative implementation evidence.

## Components in this repository

| Component | Responsibility | Evidence |
|---|---|---|
| `.memory/` | Compact project context and navigation indexes | [project entry](project.md), [file index](cache/files-index.md) |
| `.github/` | Copilot instructions, agent guides, skills, and prompts | [instructions](../.github/copilot-instructions.md), [modules index](cache/modules-index.md) |
| `site/` | Static bilingual documentation reader | [site guide](../site/README.md), [entry page](../site/index.html) |
| `templates/` | Reusable formats for maintaining a project's memory | [file index](cache/files-index.md) |
| `docs/` | Operating rules, limits, and evaluation method | [docs index](../docs/README.md) |
| `examples/` | Small sample source plus corresponding memory | [example index](../examples/README.md) |

## Boundaries

- There is no application backend, database, or automatic indexer in this repository. `site/` is a static client-side reader that fetches repository Markdown locally or from GitHub on `github.io`.
- Memory is derived and can be rebuilt; it must not be used as proof when source is available.
- A consumer repository may add automated indexing separately, but that is outside this framework's implementation.

## Evidence status

This page summarizes tracked Markdown structure. Recheck the cited paths after restructuring. Use the architecture template for a consuming project's verified components and boundaries.
