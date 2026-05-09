# sp-uyku

Pediatrik uyku analizi platformu — Faz 1 MVP.

## Architecture

- `apps/api` — NestJS monolith
- `apps/web` — Next.js frontend
- `packages/shared-types` — Zod schemas shared across API and web

## Quick Start

```bash
docker compose up -d
# In another terminal:
cd apps/api && npx prisma migrate dev && npm run start:dev
cd apps/web && npm run dev
```
