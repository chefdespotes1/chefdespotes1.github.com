# Project Memory Framework

A compact, evidence-backed memory layer for coding agents working in large repositories.

The framework helps an agent answer a specific question by consulting a small project summary, then only the relevant topic notes and indexes, and finally the minimum necessary source files. Source code remains authoritative. Memory is a replaceable cache, not documentation to keep in sync for its own sake.

> **Scope:** This repository contains Markdown instructions, templates, and examples. It does not include a CLI, file watcher, parser, or automatic indexer. The stated 80-95% token reduction is a target to evaluate on your workload, not a measured result or guarantee. It does not guarantee efficient handling of 100,000 files without additional tooling.

## What is included

- `.memory/`: layered project memory and navigation indexes.
- `.github/copilot-instructions.md`: repository-wide operating rules.
- `.github/agents/`: six role guides.
- `.github/skills/`: focused, reusable workflows.
- `.github/prompts/`: eight task prompts, including the `/create-memory` command.
- `templates/`: reusable memory formats.
- `examples/`: a small source project and its evidence-backed memory.
- `docs/`: setup, update, scaling, and measurement guidance.
- `site/`: static bilingual documentation reader.
- `LICENSE`: MIT license.

## Quick start

1. Copy `.memory/`, `.github/`, `templates/`, and `docs/` into your repository. Merge with existing instructions rather than overwriting them.
2. Read [the global instructions](.github/copilot-instructions.md) and [the operating workflow](docs/maintenance-workflow.md).
3. Replace the starter memory with facts verified against your code or existing authoritative documentation. Begin with `.memory/project.md`; leave unknowns explicitly unknown.
4. Populate only indexes relevant to the project. Every factual entry must point to a source path and a symbol, section, or other useful locator.
5. In each task, identify the requested change, consult the memory entry points, and read source only where the memory is missing, stale, or insufficient.
6. When verified facts change, update only affected memory sections and indexes in the same change as the code where practical.

In Copilot Chat, run `/create-memory` to bootstrap or refresh `.memory/` in the current repository. The command performs a best-effort, evidence-backed discovery pass; it is not an automated file indexer and will report areas it could not verify. For a guided task-specific context brief, use [the rebuild-context prompt](.github/prompts/rebuild-context.prompt.md), then [the memory update prompt](.github/prompts/update-memory.prompt.md).

## Documentation website

Run a static server from the repository root, for example `python -m http.server 8000`, then open `http://localhost:8000/site/`. The reader provides English and French documentation, in-page navigation, and search. English Markdown remains canonical; the French translations are maintained alongside the site. See [the site guide](site/README.md).

To publish on GitHub Pages, select **Deploy from a branch**, the default branch, and the repository root in Pages settings. Then open `https://<owner>.github.io/<repository>/site/`. The reader detects this project-site base path and fetches canonical English Markdown from GitHub. See [the deployment guide](site/README.md#publish-on-github-pages).

## Context levels

| Level | Read when | Contents |
|---|---|---|
| 1 | Every task, unless the user asks an isolated question that needs no project context | `.memory/project.md` |
| 2 | The task touches a subsystem or product behavior | `.memory/architecture.md`, `.memory/features.md`, and relevant decision/convention notes |
| 3 | Locating a file, service, route, table, command, or module | Relevant `.memory/cache/*-index.md` only |
| 4 | Evidence is missing, stale, ambiguous, or implementation details matter | Narrow source files and authoritative docs identified by the index |

Do not read all four levels by default. Stop as soon as the evidence is sufficient.

## Memory quality rules

- **Code wins:** verify behavior against current source before making a change or asserting implementation details.
- **Evidence travels with facts:** record a repository-relative path and a locator (symbol, heading, or query); add a revision or verification date where available.
- **Freshness is explicit:** use `verified`, `stale`, or `unknown`. A stale note is a navigation hint, not proof.
- **Unknown is valid:** do not infer missing routes, APIs, services, data stores, or features.
- **Small diffs:** update only affected facts; remove obsolete facts and links.
- **No source duplication:** indexes point to code; they do not reproduce bodies, full signatures, or long file excerpts.
- **Bounded reads:** use search and index clues to inspect the smallest useful range of source.

See [the memory schema](docs/memory-schema.md) and [the maintenance workflow](docs/maintenance-workflow.md) for precise formats.

## Token reduction: target and evaluation

The 80-95% reduction is a hypothesis, not a claim about this repository. Measure it with representative tasks and the tokenizer used by the target model. Compare:

1. **Baseline:** tokens in the source/context material an agent actually reads when starting without project memory.
2. **Memory-assisted:** tokens in the memory and source material actually read for the same task.
3. **Formula:** `100 x (1 - memory-assisted tokens / baseline tokens)`.

Use the same tasks, model, tokenizer, and task-success criteria; report the sample size and both token counts. Do not count a smaller prompt as a win if the answer becomes less correct. The framework includes a [measurement protocol](docs/evaluation.md); no benchmark result is claimed here.

## Large repositories

The hierarchy is designed to avoid routine full-repository rereads. For repositories with 100, 1,000, 10,000, or 100,000 files:

- Keep the top-level summary small and route by subsystem.
- Make indexes sparse navigation aids, not exhaustive copies of the tree.
- Search using known paths, symbols, and task terms; inspect only relevant results.
- Refresh only touched areas when a change provides evidence.
- Periodically validate sampled entries against source; do not treat an old index as authoritative.

Without a machine-readable incremental indexer, creation and broad refreshes still require agent or human work and can require scans. See [scaling limits](docs/scaling.md).

## Repository map

See [the files index](.memory/cache/files-index.md) for a concise navigation map. More detail about roles and workflows is in [the documentation index](docs/README.md).

## Contributing

Keep changes focused. Verify each factual memory statement, preserve relative links, and avoid copying source code into memory. Keep canonical project docs in English; validate the site's French translations against them. For content-only changes, check required paths, links, and consistency between instructions, templates, and examples.

## License

This project is available under the [MIT License](LICENSE).
