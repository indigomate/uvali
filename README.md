# Uvali

Uvali is a Next.js 16 application deployed on Vercel. Clerk provides authentication and Supabase provides Postgres and private file storage. See [docs/backend.md](docs/backend.md) for the architecture and authorization model.

## Local development

Requirements: Node.js 22 and Docker.

```bash
npm ci
cp .env.example .env.local
npm run db:start
npm run db:reset
npm run dev
```

Open `http://localhost:3000`. Supabase Studio is available at `http://localhost:54323` after the local stack starts. `npm run db:stop` stops it.

Copy the local Supabase API URL and service-role key reported by `supabase status` into `.env.local`. Replace the Clerk placeholders with development instance keys from Clerk.

## Clerk setup

Create a Clerk application or install Clerk from the Vercel Marketplace. Configure these environment variables in local development, Vercel Preview and Vercel Production:

- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
- `CLERK_SECRET_KEY`
- `CLERK_WEBHOOK_SIGNING_SECRET`
- the Clerk route and fallback variables shown in `.env.example`

Create a Clerk webhook endpoint at:

```text
https://<your-domain>/api/webhooks/clerk
```

Subscribe it to `user.created`, `user.updated` and `user.deleted`. Put its signing secret in `CLERK_WEBHOOK_SIGNING_SECRET`. The app still builds without credentials and shows a setup state on auth pages, but authentication only works after these variables are configured.

## Supabase setup

For a hosted project, set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in Vercel. Keep the service-role key server-only. Link the CLI and apply committed migrations:

```bash
npx supabase login
npx supabase link --project-ref <project-ref>
npx supabase db push
```

Use a separate Supabase project for staging. Apply migrations to staging and test the Vercel preview before pushing the same migrations to production.

## Validation

```bash
npm run typecheck
npm run build
npm run db:reset
npm run db:lint
npm run db:types
```

The GitHub Actions workflow rebuilds the application and database on every pull request. Generated database types belong in `lib/supabase/database.types.ts`.

## Landing-page content

Edit `lib/market.ts` for market identity, currency and demo offers. Add hero carousel entries to `previewPromotions` in `lib/promotions.ts` and place supplied images in `public/phones`. The current offers and savings are illustrative.
