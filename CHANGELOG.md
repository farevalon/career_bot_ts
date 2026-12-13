# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/); there is one section per pull request, newest first.

## [Unreleased]

### TypeScript scaffold (PR pending)

**OpenRouter usage:** 0 calls, 0 tokens, $0.00 (source: no LLM calls in this PR; tests use no models).
Coding-assistant (Claude Code) tokens are not included.

#### Added

- Next.js 16 app (App Router, React 19, Tailwind 4) with a placeholder home page.
- `src/lib/core/config.ts`: settings schema (zod) with the Python app's defaults, model allow-lists and bounds.
- Tooling: pnpm 12, Node 24 (`.nvmrc`), TypeScript 6, Biome, Vitest with coverage, pre-commit hooks.
- CI (`lint`, `test` on Ubuntu and Windows, `build`, `docs`) running the same pre-commit config.
- Documentation site: MkDocs with the Read the Docs theme, TypeDoc API reference, GitHub Pages workflow.
- `README.md`, `CONTRIBUTING.md`, MIT `LICENSE`, `.env.example`, pull request template.
- README badges: license, REUSE, project status, CI, docs, Node.js, pnpm, Biome, pre-commit, Conventional Commits,
  citation.
- REUSE compliance (`REUSE.toml`, `LICENSES/MIT.txt`), `CITATION.cff`, and pre-commit hooks for both.
- Conventional Commits for commit messages and PR titles, checked by a commit-msg hook.

#### Removed

- Python/uv scaffold (`pyproject.toml`, `uv.lock`, `.python-version`, `src/career_bot_ts/`) and the Streamlit
  agent-skill links.
- `.temp/` (the Python reference app, a separate repository) is no longer tracked.

#### Changed

- `setup_project.py` moved to `scripts/`.
