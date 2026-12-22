# Techcar-news

Arabic-first (RTL) tech and car news platform (working name: `techcar-news`).

This project is currently in **Phase 0 (Foundation)**. The web app, database, and mobile apps are planned for later tasks in [`docs/03-ROADMAP.md`](docs/03-ROADMAP.md).

## Requirements

- **Node.js 26 LTS** (see [`.nvmrc`](.nvmrc) and `engines` in [`package.json`](package.json))
- **pnpm 12.21.0** (pinned in `packageManager` in [`package.json`](package.json))
- **Git**

### Node.js 26

- **Windows (PowerShell):** download and install Node.js 26 LTS from [nodejs.org](https://nodejs.org/), or if you use `nvm-windows`:

  ```powershell
  nvm install 26
  nvm use 26
  ```

- **macOS / Linux (`nvm`):**

  ```bash
  nvm use
  ```

### pnpm

Install the exact pnpm version used by this repo:

```bash
npm install -g pnpm@12.21.0
```

## Install

1. Clone the repository and open the project folder:

   ```bash
   git clone https://github.com/yalnazer/Techcar-news.git
   cd Techcar-news
   ```

2. Install dependencies:

   ```bash
   pnpm install
   ```

   This also sets up the Husky pre-commit hook automatically.

## Local database (PostgreSQL)

Requires **Docker Desktop** (running).

1. Create your local environment file from the template (never commit `.env.local`—Git ignores it):

   - **Windows (PowerShell):**

     ```powershell
     Copy-Item .env.example .env.local
     ```

   - **macOS / Linux:**

     ```bash
     cp .env.example .env.local
     ```

2. Open `.env.local` and fill in your own local-only values:
   - `POSTGRES_DB` (for example: `techcar_dev`)
   - `POSTGRES_USER` (for example: `techcar`)
   - `POSTGRES_PASSWORD` (pick any local password)
   - `POSTGRES_PORT` (usually `5432`)
   - `DATABASE_URL` (for example: `postgresql://<user>:<password>@127.0.0.1:5432/<db>`)

3. Start, check, and stop Postgres (always pass `--env-file .env.local`):

   ```powershell
   # Start Postgres in the background
   docker compose --env-file .env.local -f infra/docker-compose.yml up -d

   # Check status (wait until it shows "healthy")
   docker compose --env-file .env.local -f infra/docker-compose.yml ps

   # Stop Postgres (keeps your data)
   docker compose --env-file .env.local -f infra/docker-compose.yml down
   ```

## Run checks

Run these commands from the repo root:

| Command | What it does |
| --- | --- |
| `pnpm lint` | Checks code style and common mistakes with ESLint |
| `pnpm typecheck` | Checks TypeScript types without creating build files |
| `pnpm test` | Runs unit tests with Vitest |
| `pnpm build` | Compiles TypeScript packages with Turborepo |
| `pnpm format:check` | Checks formatting with Prettier |
| `pnpm format` | Auto-formats files with Prettier |

Before each commit, Husky runs `lint-staged` automatically to check and format your staged files.

On GitHub, [`.github/workflows/ci.yml`](.github/workflows/ci.yml) runs `pnpm install --frozen-lockfile`, `lint`, `typecheck`, `test`, `build`, and `format:check` on every pull request to `main` and every push to `main`.

## Project structure (today)

```text
.
├── .github/workflows/ci.yml   # GitHub Actions CI checks
├── .husky/pre-commit          # Runs lint-staged before commits
├── docs/                      # Product, architecture, roadmap, and specs (01-10)
├── infra/
│   └── docker-compose.yml     # Local PostgreSQL 18 container
├── packages/
│   └── shared/                # Starter shared TypeScript package (@techcar/shared)
├── AGENTS.md                  # Workflow rules and code conventions
├── .env.example               # Template of environment variable names (no secrets)
├── .gitignore                 # Ignores node_modules, build outputs, and .env* (keeps .env.example)
├── .nvmrc                     # Pins Node.js 26
├── .prettierrc                # Prettier formatting rules
├── .prettierignore            # Files skipped by Prettier
├── eslint.config.mjs          # ESLint configuration
├── package.json               # Workspace scripts, pinned pnpm, Node engines
├── pnpm-lock.yaml             # Locked dependency versions
├── pnpm-workspace.yaml        # pnpm workspace folders (apps/*, packages/*)
├── tsconfig.base.json         # Strict base TypeScript configuration
└── turbo.json                 # Turborepo task pipeline
```

## Documentation

Read [`AGENTS.md`](AGENTS.md) and the numbered files in [`docs/`](docs/) before making changes:

- `docs/01-PRODUCT-BRIEF.md` — vision and MVP scope
- `docs/02-ARCHITECTURE.md` — architecture and tech stack
- `docs/03-ROADMAP.md` — ordered tasks (one task = one branch = one PR)
- `docs/04-DATA-MODEL.md` — database design
- `docs/05-CONTENT-AND-LEGAL.md` — sourcing and AI-content rules
- `docs/06-3D-VIEWER-SPEC.md` — 3D phone viewer spec
- `docs/07-UI-UX-SPEC.md` — design system and Arabic style guide
- `docs/08-FEATURES-WEB-AND-MOBILE.md` — feature matrix
- `docs/09-BACKEND-API-SPEC.md` — API, jobs, search, and security
- `docs/10-MOBILE-NATIVE-SPEC.md` — native Android and iOS apps
