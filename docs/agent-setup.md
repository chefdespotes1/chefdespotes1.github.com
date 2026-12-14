# Agent setup

## Adopt in an existing repository

1. Merge `.github/copilot-instructions.md` with existing repository instructions; retain local security, build, and style requirements.
2. Copy the memory structure and templates. Replace starter statements with facts verified from the target repository.
3. Keep empty or unknown areas explicitly labeled. Do not copy the example project's features or components into the target.
4. Adapt agent guides to the tools and review policies actually available in your environment.
5. Start with one task: follow the memory-first workflow, then update only facts affected by verified changes.
6. In Copilot Chat, run `/create-memory` to bootstrap or refresh the current repository's `.github/memory/` using the included prompt.

## Portability

Agent and skill discovery conventions vary between clients and versions. These files are portable Markdown specifications, not executable plugins. Check the target client's current documentation and adapt file suffixes, metadata, and tool declarations without changing the evidence rules.

The `.github/prompts/create-memory.prompt.md` file is a Copilot Chat prompt command when custom prompts are enabled and recognized by the client. If `/create-memory` is not listed, confirm that the repository is open as the workspace and that the client supports `.github/prompts/*.prompt.md`; the prompt file itself does not install or activate an extension.

## Safe adaptation

- Do not overwrite existing instruction files without merging.
- Do not claim that a prompt or agent can access tools it has not been given.
- Keep all generated project-specific claims source-backed.
- Preserve the explicit statement that this framework has no automatic indexer unless one is separately implemented and tested.
