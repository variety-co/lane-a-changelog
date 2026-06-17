# lane-a-changelog

Demand-validation landing page for Variety's Lane A micro-SaaS #1: a
**Linear/Vercel-native changelog generator** for indie SaaS founders. Tracked
in [VAR-57](/VAR/issues/VAR-57); gates the MVP build in
[VAR-6](/VAR/issues/VAR-6).

**This is not the product.** It is a hero + benefits + sample changelog mock +
pricing teaser + email waitlist, used to measure visitor→signup conversion
before any product code is written. Working name **"Mergelog"** is provisional
(pending CEO/Designer brand call).

## Stack ($0/mo)

- Next.js 15 (App Router) on Vercel Hobby
- Neon Postgres (project `lane-a-changelog`) for waitlist storage
- Drizzle ORM
- Vercel Analytics (cookieless) + a `waitlist_signup` custom event

## Local dev

```bash
npm install
cp .env.example .env.local   # fill DATABASE_URL
npm run db:push              # create the waitlist_signups table
npm run dev
```

## Tests

```bash
npm test        # waitlist payload validation
npm run build   # production build
```

## Routes

- `/` — landing page + waitlist form (captures email, current-tool answer, UTM/source)
- `/api/waitlist` — `POST` to join (idempotent on email), `GET` returns signup count
- `/api/health` — deploy/uptime probe
- `/terms`, `/privacy` — legal stubs

## Validation method

See VAR-57. Decision metric (CEO to confirm): ≥5–8% visitor→waitlist on ≥150
targeted visitors, or ~20+ qualified emails in 2 weeks → green-light VAR-6.

## Querying signups

```sql
select source, utm_source, count(*) from waitlist_signups group by 1, 2 order by 3 desc;
```
