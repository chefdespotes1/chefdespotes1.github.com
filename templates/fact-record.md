# Fact record

Use one row per independently verifiable fact. Do not copy implementation bodies into memory.

| Fact | Status (`verified` / `stale` / `unknown`) | Source path | Locator | Verified at (revision/date) | Notes |
|---|---|---|---|---|---|
|  | unknown |  |  |  |  |

Rules:
- A `verified` fact needs a source path and useful locator.
- A missing citation downgrades the fact to `unknown`.
- A changed or unavailable source downgrades it to `stale` until rechecked.
- Hypotheses belong in a clearly labeled proposal/unknown section, never as verified facts.
