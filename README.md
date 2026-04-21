# Python Dash Starter

A monorepo starter template for building web dashboards.

**Stack:**
- **Backend:** Python 3.12 · FastAPI · aiosqlite · SQLite
- **Frontend:** Next.js 16 · React 19 · Tremor Raw · Tailwind CSS v4 · Recharts

[![CI](https://github.com/YOUR_USERNAME/YOUR_REPO/actions/workflows/ci.yml/badge.svg)](https://github.com/YOUR_USERNAME/YOUR_REPO/actions/workflows/ci.yml)

---

## Using This Template

Click **"Use this template"** on GitHub to create a new repo, then:

```bash
just install          # install all dependencies
just rename my-app "My App" your-user/my-app  # update slug, display name, and CI badge
just seed             # populate demo data
just dev              # start both servers
```

The dashboard will be available at `http://localhost:3000`.
The API docs will be available at `http://localhost:8000/docs`.

See [AGENTS.md](AGENTS.md) for the full conventions guide, including the **Demo Domain** section
which lists what to delete when starting a real project.

---

## Prerequisites

- [uv](https://docs.astral.sh/uv/getting-started/installation/) — Python package manager
- [Node.js](https://nodejs.org/) (v18+)
- [just](https://just.systems/man/en/packages.html) *(optional — see manual commands below)*

---

## Environment Variables

Copy `backend/.env.example` to `backend/.env` and adjust as needed. All variables have working defaults for local development — no changes required to get started.

The frontend reads `BACKEND_URL` from `frontend/.env.local` (already set to `http://localhost:8000`).

---

## Just Commands

| Command | Description |
|---|---|
| `just install` | Install backend and frontend dependencies |
| `just rename <slug> <title> <github>` | Rename the project across config files and README |
| `just dev` | Start both servers concurrently |
| `just backend` | Start the FastAPI server only |
| `just frontend` | Start the Next.js dev server only |
| `just seed` | Populate the database with demo data |
| `just generate` | Export OpenAPI schema + regenerate frontend types |
| `just test` | Run backend (pytest) + frontend (vitest) tests |
| `just e2e` | Run Playwright smoke tests |
| `just format` | Auto-fix linting and formatting |
| `just check` | Full CI gate: lint + typecheck + all tests |

---

## Manual Commands

If you prefer not to use `just`, run these from the repo root.

**Install dependencies:**
```bash
cd backend && uv sync
cd frontend && npm install --legacy-peer-deps
```

**Seed the database:**
```bash
cd backend && uv run python -m app.seed
```

**Start the backend:**
```bash
cd backend && uv run uvicorn app.main:app --reload --port 8000
```

**Start the frontend:**
```bash
cd frontend && npm run dev
```

---

## Project Structure

```
python_dash_starter/
├── Justfile                  # Task runner
├── backend/
│   ├── pyproject.toml
│   └── app/
│       ├── main.py           # FastAPI app, CORS, lifespan
│       ├── config.py         # Settings via pydantic-settings
│       ├── database.py       # aiosqlite connection + init_db
│       ├── schemas/          # Pydantic request/response models
│       ├── routers/          # One file per domain
│       └── seed.py           # Demo data generator (Faker)
└── frontend/
    └── src/
        ├── app/              # Next.js App Router pages
        ├── components/       # Tremor Raw dashboard components
        ├── lib/api.ts        # Typed fetch helpers
        └── types/generated/  # Auto-generated from openapi.json — do not edit
```

---

## API

The demo backend exposes:

| Method | Path | Description |
|---|---|---|
| `GET` | `/api/dashboard/summary` | Aggregated KPIs and chart data |
| `GET` | `/api/orders/` | List orders (supports `?status=` and `?limit=`) |
| `POST` | `/api/orders/` | Create a new order |
| `GET` | `/api/orders/{id}` | Get a single order |

Interactive API docs: `http://localhost:8000/docs`

---

## Design Decisions

1. **FastAPI** — self-contained ecosystem with built-in OpenAPI generation
2. **Next.js** — App Router + Server Components for simple data fetching without a state management layer
3. **Tremor Raw** — copy-paste component library purpose-built for data dashboards; components are owned by the project, not a black-box npm dep
4. **aiosqlite + raw SQL** — minimal abstraction, easy to understand, no migration tooling needed for a starter
5. **Justfile** — single task runner that works across both Python and Node without shell gymnastics
6. **`just generate`** — OpenAPI export + type generation keeps the frontend in sync with the backend without manual type maintenance
