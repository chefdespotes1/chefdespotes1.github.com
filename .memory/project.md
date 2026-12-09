# Project memory

> Compact entry point. Source code and authoritative documentation outrank this cache.

## Identity

- Name: Project Memory Framework
- Purpose: provide a portable, Markdown-based workflow for agents to reconstruct software-project context using compact, evidence-backed memory.
- Runtime: the framework has no application backend; the repository also includes a static documentation reader in `site/`.

## Source-of-truth hierarchy

1. Current source code and executable configuration
2. Current authoritative project documentation
3. `.memory/architecture.md`, `.memory/features.md`, and verified decision/convention records
4. `.memory/cache/` indexes (navigation hints only)
5. Unverified notes or assumptions (never evidence)

## Task entry

1. Check this page for scope and relevant memory pointers.
2. Read only the topic notes and index needed for the task.
3. Verify implementation details in cited source; memory may be stale.
4. Update affected memory entries only after verifying changed facts.

## Key pointers

- Layering and data contract: [memory schema](../docs/memory-schema.md)
- Read/update procedure: [maintenance workflow](../docs/maintenance-workflow.md)
- Copilot rules: [global instructions](../.github/copilot-instructions.md)
- Contents: [file index](cache/files-index.md)
- Evaluation: [measurement protocol](../docs/evaluation.md)
- Scope and scaling limits: [scaling notes](../docs/scaling.md)
- Bilingual documentation reader: [site guide](../site/README.md)

## Evidence status

The statements above describe the shipped repository structure and intent. Verify paths against the current checkout when using this starter memory in another repository. For project-specific facts, replace this file using [the project template](../templates/project.md).
