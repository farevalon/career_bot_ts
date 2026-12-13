# Contributing

## Development setup

1. Install Node 24 (`fnm install` reads `.nvmrc`), pnpm 12 (`npm install -g pnpm@12`) and
   [uv](https://docs.astral.sh/uv/).
2. `pnpm install`
3. `uv tool install pre-commit && pre-commit install`
4. `cp .env.example .env.local` and fill in the keys you need.

## Checks

```bash
pre-commit run --all-files   # what CI runs (Biome, tsc, lockfile, file hygiene, tests)
pnpm test:coverage           # aim for ≥ 80% on src/lib
pnpm docs:build              # docs must build with --strict
```

Never skip hooks (`--no-verify`); fix the cause instead.

## Branches and commits

- Branch from `main`: `feature/…`, `fix/…`, `refactor/…`, `docs/…`. Do not commit to `main`.
- Commit subjects in the imperative, under ~72 characters; explain *why* in the body when it is not obvious.
- Use `git mv` to move files.
- Never commit secrets, `.env*` files (except `.env.example`), CVs or saved sessions.

## Pull requests

Fill in `.github/pull_request_template.md`. In the same PR, update `.gitignore`, `CLAUDE.md`, `README.md`,
`CHANGELOG.md` (with the LLM usage line and its source) and the docs site when behaviour changes. Rebase on the
latest `origin/main` before opening it.
