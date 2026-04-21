# Bootstrap everything
install:
    cd backend && uv sync
    cd frontend && npm install --legacy-peer-deps

# Start both servers concurrently with labeled output
dev:
    hivemind

# Start the FastAPI backend
backend:
    cd backend && uv run uvicorn app.main:app --reload --port 8000 --access-log
# Start the Next.js frontend
frontend:
    cd frontend && npm run dev

# Kill whatever is holding port 8000
kill:
    lsof -ti :8000 | xargs kill -9 || true

# Export OpenAPI schema from FastAPI (no server needed), then generate typed client
generate:
    cd backend && uv run python export_openapi.py
    cd frontend && npm run generate
    cd frontend && npm run format

# Run all tests (backend unit + frontend unit)
test:
    cd backend && uv run pytest -v
    cd frontend && npm run test

# Run frontend smoke tests (starts servers automatically)
e2e:
    cd frontend && npm run e2e

# Lint + typecheck + test everything
check:
    cd backend && uv run ruff check .
    cd backend && uv run ruff format --check .
    cd backend && uv run pytest -v
    cd frontend && npm run test
    cd frontend && npm run typecheck
    cd frontend && npm run lint
    cd frontend && npm run format:check

# Format all code
format:
    cd backend && uv run ruff check --fix .
    cd backend && uv run ruff format .
    cd frontend && npm run format

# Seed the database with demo data
seed:
    cd backend && uv run python -m app.seed

# Rename the project — updates all hardcoded name references
# slug   : used in pyproject.toml and package.json (e.g. "my-app")
# title  : used in UI and API docs (e.g. "My App")
# github : YOUR_USERNAME/YOUR_REPO for the CI badge (e.g. "acme/my-app")
# Usage: just rename my-app "My App" acme/my-app
rename slug title github:
    sed -i '' 's/dash-starter-backend/{{slug}}-backend/g' backend/pyproject.toml
    sed -i '' 's/Dash Starter API/{{title}} API/g' backend/app/main.py
    sed -i '' 's/"name": "frontend"/"name": "{{slug}}"/g' frontend/package.json
    sed -i '' 's/Dash Starter/{{title}}/g' frontend/src/app/layout.tsx
    sed -i '' 's/Dash Starter/{{title}}/g' frontend/src/components/nav/Sidebar.tsx
    sed -i '' 's|# Python Dash Starter|# {{title}}|g' README.md
    sed -i '' 's|YOUR_USERNAME/YOUR_REPO|{{github}}|g' README.md
