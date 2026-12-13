# Development

## Workflow

- Work on a branch (`feature/…`, `fix/…`, `refactor/…`, `docs/…`); never commit to `main`.
- Commit subjects in the imperative, under ~72 characters.
- Before opening a pull request, run `pre-commit run --all-files` and follow the checklist in
  `.github/pull_request_template.md` (CHANGELOG with the LLM usage line, docs, `CLAUDE.md`, `README.md`).

## Tests

```bash
pnpm test                                   # all tests
pnpm test tests/unit/core/config.test.ts    # one file
pnpm test -t "caps max tokens"              # tests whose name matches
pnpm test:coverage                          # coverage for src/lib (target ≥ 80%)
```

Tests never call the network or need API keys: LLMs are replaced by LangChain fake models, and HTTP calls by
fixtures. Component tests opt into a browser-like DOM with `// @vitest-environment jsdom` at the top of the file.

## Pre-commit and CI

`.pre-commit-config.yaml` runs file checks, private-key detection, Biome (lint + format), `tsc --noEmit`, the
lockfile check and Vitest. GitHub Actions runs the same config:

| Job | What it runs |
|---|---|
| `lint` | `pre-commit run --all-files` with `SKIP=vitest` |
| `test` | `pnpm test:coverage` on Ubuntu and Windows |
| `build` | `pnpm build` |
| `docs` | `pnpm docs:build` (TypeDoc + `mkdocs build --strict`) |

## Documentation

The site uses MkDocs with the Read the Docs theme. The API reference is generated from TSDoc comments in
`src/lib/` by TypeDoc into `docs/api/` (gitignored) at build time. `pages.yml` deploys the site to GitHub Pages on
pushes to `main`.
