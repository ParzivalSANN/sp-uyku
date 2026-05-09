# sp-uyku API

NestJS monolith backend for sp-uyku pediatric sleep analysis platform.

## Modules

- `identity` — Auth, JWT, OTP, roles
- `form-engine` — Question bank, templates, versions, sessions, snapshots
- `service-record` — Service journey + payment state machines
- `case` — Expert case assignment, AI pre-check, corrections
- `report` — Report versioning, approval, sharing
- `ai-layer` — AI boundary gate, pre-check, cost tracking
- `audit` — Append-only audit trail
- `notification` — Email/SMS queue

## Environment Variables

```
DATABASE_URL=postgresql://spuyku:spuyku_pass@localhost:5432/spuyku
REDIS_URL=redis://localhost:6379
JWT_SECRET=...
JWT_REFRESH_SECRET=...
```

## Scripts

```bash
npm install
npx prisma migrate dev
npm run start:dev
```
