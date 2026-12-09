# Decision memory

| ID | Decision | Rationale | Status | Evidence |
|---|---|---|---|---|
| D-001 | Keep this deliverable Markdown-only; do not ship a CLI or indexer. | The framework is portable and has no runtime dependency; documentation must state that indexing is not automatic. | Accepted | [README scope](../README.md), [scaling notes](../docs/scaling.md) |
| D-002 | Treat 80-95% token reduction as an evaluation target, not a promise. | Results depend on repository, task, model, tokenizer, and correctness criteria. | Accepted | [evaluation protocol](../docs/evaluation.md) |
| D-003 | Source code and authoritative project documentation outrank memory. | Memory is a derived cache that can become stale. | Accepted | [global instructions](../.github/copilot-instructions.md) |

Use [the decision template](../templates/decision.md) for future project-specific decisions. Do not record a proposal as accepted without evidence of approval.
