# Scaling and operating limits

This framework avoids routine full-context rereads by routing tasks through small summaries and sparse indexes. It does not contain a file crawler, parser, watcher, or incremental dependency graph. Its ability to limit scans depends on the agent following the workflow and on useful memory being maintained.

## Practical guidance by repository size

| Approximate file count | Recommended approach | Important limitation |
|---:|---|---|
| 100 | Maintain a compact project page and a few topic indexes. | A one-time review may be reasonable; do not duplicate every file into memory. |
| 1,000 | Group indexes by subsystem and keep only recurring navigation pointers. | Initial inventory and updates may still require targeted searches. |
| 10,000 | Prioritize high-change/high-traffic areas; use repository search and explicit ownership boundaries. | This framework cannot detect all dependencies or invalidate memory automatically. |
| 100,000 | Pair the framework with repository-native search or a separately selected incremental indexer if needed. | No performance, completeness, or scan-free guarantee is provided by this Markdown-only project. |

These are qualitative operating suggestions, not benchmark results or tested thresholds.

## Keep maintenance bounded

- Avoid exhaustive file indexes; use semantic entry points and stable symbols.
- Bootstrap important areas first and label unreviewed areas.
- Let changes guide refreshes, but verify indirect dependencies when they matter.
- Do not claim an index is current without checking relevant source.
- If the task requires broad assurance (for example security, migration, or full API inventory), perform the necessary broad review rather than relying on compressed memory.

Automation may be added by a consuming repository, but it should preserve provenance, invalidation, and source precedence. That implementation is outside this project's scope.
