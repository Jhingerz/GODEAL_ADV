GoDeal Starter Repo
===================
What you got:
  - backend/ : Express API with Postgres (Docker-ready)
  - frontend/ : Next.js public frontend (calls backend /api)
  - docker-compose.yml to run Postgres + backend locally
  - GitHub Actions workflow for CI (builds frontend & backend)

Quickstart (local):
  1. Install Docker & Docker Compose
  2. In repo root run: docker-compose up --build
  3. Backend will be at http://localhost:4000 and creates default admin (admin/admin123)
  4. To run frontend in dev: cd frontend && npm install && npm run dev (port 3000)
  5. Deploy frontend to Vercel and backend to Render/ Railway in production. Set DATABASE_URL and JWT_SECRET env vars.
