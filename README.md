# Webapp

A full-stack web application template with React + TypeScript frontend and FastAPI + Python backend.

## Tech Stack

- **Frontend**: React, TypeScript, Vite
- **Backend**: FastAPI, SQLAlchemy, Alembic
- **Database**: PostgreSQL
- **Tooling**: ESLint, Prettier, Ruff, pytest, Vitest

## Quick Start

### Prerequisites

- Node.js 18+
- Python 3.11+
- Docker (for PostgreSQL)

### Setup

1. **Start the database**
   ```bash
   docker compose up -d db
   ```

2. **Set up the backend**
   ```bash
   cd backend
   python -m venv .venv
   source .venv/bin/activate  # On Windows: .venv\Scripts\activate
   pip install -e ".[dev]"
   alembic upgrade head
   uvicorn app.main:app --reload
   ```

3. **Set up the frontend** (in a new terminal)
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

4. **Open the app**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:8000
   - API docs: http://localhost:8000/docs

## Development

### Backend Commands

```bash
cd backend
uvicorn app.main:app --reload    # Start dev server
pytest                            # Run tests
ruff check .                      # Lint
ruff format .                     # Format
alembic revision --autogenerate -m "description"  # Create migration
alembic upgrade head              # Apply migrations
```

### Frontend Commands

```bash
cd frontend
npm run dev      # Start dev server
npm run build    # Production build
npm run lint     # Lint
npm run test     # Run tests
```

## Project Structure

```
webapp/
├── frontend/           # React + TypeScript app
│   ├── src/
│   │   ├── components/ # Reusable UI components
│   │   ├── hooks/      # Custom React hooks
│   │   ├── pages/      # Page components
│   │   ├── services/   # API client
│   │   └── types/      # TypeScript types
│   └── ...
├── backend/            # FastAPI app
│   ├── app/
│   │   ├── core/       # Config, database
│   │   ├── models/     # SQLAlchemy models
│   │   ├── routers/    # API endpoints
│   │   ├── schemas/    # Pydantic schemas
│   │   └── services/   # Business logic
│   ├── alembic/        # Database migrations
│   └── tests/
└── docker-compose.yml  # Local services
```
