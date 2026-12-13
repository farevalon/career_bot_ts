# Contributing

## Development setup

1. Install Node 24 (`fnm install` reads `.nvmrc`), pnpm 12 (`npm install -g pnpm@12`) and
   [uv](https://docs.astral.sh/uv/).
2. `pnpm install`
3. `uv tool install pre-commit && pre-commit install` (installs the pre-commit and commit-msg hooks)
4. `cp .env.example .env.local` and fill in the keys you need.

## Checks

```bash
pre-commit run --all-files   # what CI runs (Biome, tsc, lockfile, REUSE, CITATION.cff, file hygiene, tests)
pnpm test:coverage           # aim for ≥ 80% on src/lib
pnpm docs:build              # docs must build with --strict
```

Never skip hooks (`--no-verify`); fix the cause instead.

## Branches and commits

- Branch from `main`: `feature/…`, `fix/…`, `refactor/…`, `docs/…`. Do not commit to `main`.
- Commit messages follow [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/):
  `<type>(<optional scope>): <imperative summary>`, under ~72 characters, e.g. `feat(auth): add login page`,
  `fix(rag): deduplicate fused passages`, `docs: describe local testing`. Types: `feat`, `fix`, `docs`, `refactor`,
  `test`, `build`, `ci`, `chore`, `perf`, `style`, `revert`. Mark breaking changes with `!` (`feat!: …`) or a
  `BREAKING CHANGE:` footer. Explain *why* in the body when it is not obvious. The commit-msg hook checks this.
- Pull request titles use the same format, because squash merges use the title as the commit message.
- Use `git mv` to move files.
- Never commit secrets, `.env*` files (except `.env.example`), CVs or saved sessions.

## Licensing and citation

- The project is MIT-licensed and [REUSE](https://reuse.software)-compliant: `REUSE.toml` assigns the
  MIT license identifier to every file, and the full text is in `LICENSES/MIT.txt` (and `LICENSE` for
  GitHub). Files under another license need their own annotation in `REUSE.toml` and their license text in
  `LICENSES/`. Check with `uvx --from "reuse[charset-normalizer]" reuse lint`.
- Keep `CITATION.cff` in step with releases (version, date).

## Pull requests

Fill in `.github/pull_request_template.md`. In the same PR, update `.gitignore`, `CLAUDE.md`, `README.md`,
`CHANGELOG.md` (with the LLM usage line and its source) and the docs site when behaviour changes. Rebase on the
latest `origin/main` before opening it.
