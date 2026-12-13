# Development

## Workflow

- Work on a branch (`feature/…`, `fix/…`, `refactor/…`, `docs/…`); never commit to `main`.
- Commit messages and PR titles follow [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/),
  e.g. `feat(chat): add follow-up questions`; a commit-msg hook checks them.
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

`.pre-commit-config.yaml` runs file checks, private-key detection, REUSE licensing lint, `CITATION.cff`
validation, Biome (lint + format), `tsc --noEmit`, the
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

## Licensing

The project is MIT-licensed and follows the [REUSE](https://reuse.software) specification: `REUSE.toml` licenses
every file, and the license text is in `LICENSES/MIT.txt`. `CITATION.cff` describes how to cite the software.
