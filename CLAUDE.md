# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

TypeScript/React port of the Python/Streamlit career bot in `.temp/` (a separate, gitignored repo:
`farevalon/career_bot`). The port is built in a fixed sequence of PRs: scaffold → Supabase auth → core lib →
retrieval → pipeline → UI → chat → sessions → deploy → docs. `docs/requirements.md` tracks which Python features
are ported; update it in every PR.

Target stack: Next.js (App Router, Node runtime) on **Render free web service**; **Supabase free tier**
(Postgres + pgvector + Auth, invite-only, RLS on every table); LangChain.js via OpenRouter. Nothing may be
written to local disk at runtime (Render free has no persistent disk); scheduled jobs (Supabase keep-alive,
backups) are GitHub Actions workflows.

## Toolchain

Node 24 (`.nvmrc`) and pnpm 12. On this machine Node 24 comes from fnm (`FNM_DIR=D:\.fnm`); the system Node is
20.11 and too old for Vitest 5. In the Bash tool, put Node 24 first on PATH with a `/d/...` path (a `D:/...`
path breaks at the colon):

```sh
export PATH="/d/.fnm/node-versions/v24.24.0/installation:$PATH"
```

`fnm exec` cannot spawn `pnpm` on Windows; use the PATH export instead. TypeScript is pinned to `~6.0` because
TypeDoc does not support TypeScript 7.

Next.js 16 differs from older versions; its own docs ship with the package in `node_modules/next/dist/docs/`
(start at `index.md`). Check them before using Next APIs. `next.config.ts` sets `agentRules: false` so that
`next dev` does not write an `AGENTS.md` into the repo.

## Commands

```sh
pnpm install
pnpm dev                              # http://localhost:3000
pnpm build                            # production build (what Render runs)
pnpm test                             # Vitest, no network or keys
pnpm test tests/unit/core/config.test.ts      # one file
pnpm test -t "caps max tokens"        # by test name
pnpm test:coverage                    # coverage of src/lib (target ≥ 80%)
pnpm lint / pnpm lint:fix             # Biome (lint + format, line width 120)
pnpm typecheck                        # tsc --noEmit
pnpm docs:build                       # TypeDoc → docs/api, then mkdocs build --strict → site/
pre-commit run --all-files            # the exact checks CI runs
```

`pnpm docs` (without `:build`) is a built-in pnpm 12 command, not the project script.

## Conventions

- Layout: `src/app/` (pages, route handlers: the HTTP boundary, validate input with zod there),
  `src/components/<area>/`, `src/lib/{core,data,retrieval,pipeline,chat,supabase}/`. No `utils/` or `helpers/`.
- Tests live in `tests/` (`unit/` mirrors `src/lib`, `app/` for pages). Component tests start with
  `// @vitest-environment jsdom`. The `@/` alias maps to `src/` (tsconfig `paths` and `vitest.config.ts`).
- User settings are validated by `SettingsSchema` in `src/lib/core/config.ts`; its model enums are the
  server-side allow-list, so a user cannot pick arbitrary (expensive) models.
- Public functions in `src/lib` need TSDoc comments: TypeDoc turns them into the API reference
  (one page per module, `docs/api/` is generated and gitignored, listed under `not_in_nav` in `mkdocs.yml`).
- Docs site: MkDocs with the built-in `readthedocs` theme; Mermaid via `docs/js/mermaid-init.js`;
  `docs/changelog.md` includes `CHANGELOG.md` through `pymdownx.snippets`. Deployed by `.github/workflows/pages.yml`.
- Prompts will live in `prompts/*.md` (copied from `.temp/prompts`), with `---HUMAN---` splitting system and
  human parts.
- Each PR adds a `CHANGELOG.md` section with the OpenRouter usage line and its source.
- **Commit messages and PR titles use Conventional Commits** (`feat(auth): add login page`, `fix: …`,
  `docs: …`; allowed types are listed in `.pre-commit-config.yaml`). The commit-msg hook rejects other formats;
  write the commit body and the `Co-Authored-By` trailer as usual. This replaces the plain imperative style of the
  first commits.
- **REUSE:** `REUSE.toml` licenses every file as MIT. A file under another license (e.g. vendored code) needs its
  own annotation and its text in `LICENSES/`; the `reuse` hook fails otherwise.
- README badges must stay true: update `CITATION.cff` (version, date) on releases, and change the repostatus badge
  from WIP to active when the app is deployed.

## Reading the Python reference

`.temp/CLAUDE.md` explains the original architecture (pipeline dependency graph, RAG, usage tracking, session
format). Read `.temp/src/career_bot/modules/*.py` when porting a module. Never copy `.temp/.env` or
`.temp/docs/` (saved sessions with CV data).
