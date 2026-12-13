# Setup

## Requirements

- **Node.js 24** (the version in `.nvmrc`). With [fnm](https://github.com/Schniz/fnm): `fnm install` then
  `fnm use` in the project folder.
- **pnpm 12**: `npm install -g pnpm@12`.
- **uv**, for the docs build and pre-commit: <https://docs.astral.sh/uv/>.

## Install and run

```bash
pnpm install
cp .env.example .env.local      # fill in the keys (see below)
pnpm dev                        # http://localhost:3000
```

## Environment variables

| Name | Where it is used | Notes |
|---|---|---|
| `OPENROUTER_API_KEY` | Server only | <https://openrouter.ai/keys> |
| `SUPABASE_SERVICE_ROLE_KEY` | Server and scripts only | Bypasses row-level security; never expose it |
| `NEXT_PUBLIC_SUPABASE_URL` | Browser and server | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Browser and server | Public key; data access is limited by RLS |

`.env.local` is gitignored. On Render, the same names are set as environment variables.

## Checks

```bash
pre-commit install              # once: run the hooks on every commit
pnpm test                       # unit and component tests (no network, no keys)
pnpm lint && pnpm typecheck
pnpm docs:build                 # API pages (TypeDoc) + mkdocs build --strict → site/
```
