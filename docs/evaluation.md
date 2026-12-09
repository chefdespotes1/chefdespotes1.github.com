# Token-reduction evaluation

The framework aims to reduce repeated context-reconstruction tokens. The 80-95% range is an unverified target; this repository reports no measured result.

## Protocol

1. Select representative tasks from the repository, including common maintenance and a few unfamiliar-subsystem tasks.
2. Define task success before running: correctness, required evidence, and any tests or review criteria.
3. For each task, run a baseline without project memory and a memory-assisted run. Keep model, prompt, tools, tokenizer, and task wording as comparable as practical.
4. Count tokens for context material actually read or supplied for reconstruction. State whether tool outputs, system prompts, generated memory, and repeated turns are included; use the same boundary for both conditions.
5. Record correctness independently. A smaller context that misses required behavior is not a successful reduction.
6. Repeat enough tasks to expose variability; report sample size and per-task counts as well as an aggregate.

## Calculation

For each paired task:

`reduction_percent = 100 x (1 - memory_assisted_context_tokens / baseline_context_tokens)`

If the baseline is zero, do not calculate a percentage for that task. Report token counts and the chosen aggregation method; do not hide regressions behind a mean.

## Report template

| Task | Baseline tokens | Memory-assisted tokens | Reduction | Correctness passed? | Notes |
|---|---:|---:|---:|---|---|
|  |  |  |  |  |  |

Report model and version, tokenizer, context-counting boundary, task sample, run count, aggregation, and known limitations. Do not generalize a small sample to all repositories or file counts.
