# Uvali backend architecture

## Service boundaries

- **Clerk** owns credentials, social login, sessions, account security and user identity.
- **Next.js Route Handlers** authenticate requests, validate input and enforce Uvali roles.
- **Supabase Postgres** is the source of truth for markets, retailers, offers and user activity.
- **Supabase Storage** holds private offer images and retailer logos.
- **Vercel** runs the application and server APIs.

The browser never receives `SUPABASE_SERVICE_ROLE_KEY`. All current database access goes through server code. This keeps authorization in a small, reviewable layer while Clerk remains the identity provider.

## Identity and authorization

`profiles.clerk_user_id` is the stable link to Clerk. Clerk `user.created`, `user.updated` and `user.deleted` webhooks synchronize the profile table.

Retailer access is assigned through `retailer_members`:

| Role | Intended access |
| --- | --- |
| `owner` | Full retailer ownership and team management |
| `admin` | Retailer settings, offers and team operations |
| `editor` | Create and edit offers |
| `viewer` | Read retailer data |

Every sensitive route must call `requireUserId()` or `requireRetailerRole()` in `lib/auth/authorization.ts`. A Clerk session proves identity; membership rows grant Uvali permissions. Clerk user metadata is not used for database authorization.

## Data model

- `markets`: country, locale, currency and timezone configuration.
- `profiles`: the minimal application profile synchronized from Clerk.
- `categories`: controlled offer taxonomy.
- `retailers`: merchant records scoped to a market.
- `retailer_members`: retailer team membership and roles.
- `offers`: pricing, lifecycle, validity and source data.
- `offer_assets`: private Storage references and accessible alt text.
- `saved_offers`: shopper bookmarks.
- `notification_preferences`: shopper communication choices.
- `early_access`: pre-launch shopper and retailer registrations.
- `private.audit_events`: server-only security and business audit trail.

All exposed tables have RLS enabled and direct access revoked from Supabase `anon` and `authenticated` roles. The Next.js server uses the service role and must perform authorization before every user-scoped operation.

## Safe change workflow

1. Create a new SQL migration. Never rewrite a migration that has reached production.
2. Run `npm run db:reset` to apply every migration to a clean local database.
3. Run `npm run db:types` and commit the generated types.
4. Run `npm run typecheck`, `npm run build` and `npm run db:lint`.
5. Open a pull request and test its Vercel preview against staging services.
6. Apply migrations to staging before production.
7. Use expand-and-contract changes: add, deploy, backfill, then remove in a later release.

AI-assisted changes should use local or staging credentials. Production service-role and Clerk secret keys belong only in Vercel encrypted environment variables.

## API conventions

- Parse untrusted payloads with Zod.
- Return generic errors to clients and log only safe error codes.
- Use UUID identifiers and database constraints for critical invariants.
- Keep public signup and webhook routes narrow; authenticate every protected page and handler with `requireUserId()` or `requireRetailerRole()`. `proxy.ts` provides Clerk request context, but it is not the authorization boundary.
- Store Storage paths in Postgres and issue short-lived signed URLs from server routes when asset APIs are added.
