# Feature memory

> This file records framework capabilities, not capabilities of a consuming repository.

| Capability | Summary | Evidence |
|---|---|---|
| Layered context | Read project summary, relevant topic notes, relevant indexes, then targeted source | [global rules](../.github/copilot-instructions.md), [schema](../docs/memory-schema.md) |
| Evidence-backed facts | Record source paths and locators; distinguish stale and unknown facts | [schema](../docs/memory-schema.md), [fact template](../templates/fact-record.md) |
| Agent workflows | Reusable role guides, focused skills, and task prompts | [agents index](cache/modules-index.md), [prompts index](cache/files-index.md) |
| Memory bootstrap prompt | `/create-memory` creates or refreshes `.memory/` from verified repository evidence | [prompt](../.github/prompts/create-memory.prompt.md) |
| Bilingual documentation reader | `site/` displays the existing English Markdown documentation and French translations, with navigation and search | [site guide](../site/README.md) |
| GitHub Pages compatibility | `site/` resolves standard `github.io` project paths and retrieves canonical Markdown/source links from GitHub | [Pages guide](../site/README.md#publish-on-github-pages), [site config](../site/site-config.js) |
| Incremental maintenance | Update only affected memory sections after verified changes | [workflow](../docs/maintenance-workflow.md) |
| Token evaluation | Compare baseline and memory-assisted token counts without claiming an unmeasured result | [evaluation protocol](../docs/evaluation.md) |

## Explicit non-features

- No executable CLI or automatic repository scanner.
- No automatic file watcher or guaranteed incremental indexing.
- No proven 80-95% token reduction benchmark.
- No guarantee of scan-free operation at any repository size.

Evidence: [README scope](../README.md), [scaling notes](../docs/scaling.md).
