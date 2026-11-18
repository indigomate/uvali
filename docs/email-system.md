# Uvali email system

## Architecture

Uvali uses three clearly separated email owners:

| Owner | Responsibility | Examples |
| --- | --- | --- |
| Clerk | Authentication and account security | Verification, sign-in codes, password reset, security notices |
| Uvali mailer (Resend) | Product and business lifecycle | Early access, launch, retailer onboarding, offer status, digests |
| Google Workspace | Human conversation | Support, retailer relationships, privacy and security enquiries |

Google Workspace is not the bulk or transactional delivery engine. It supplies real inboxes and reply-to addresses. Resend sends automated mail from a verified sending subdomain.

## Address plan

Create these Google Workspace inboxes or aliases:

| Address | Use |
| --- | --- |
| `hello@uvali.app` | Public contact and default reply-to |
| `support@uvali.app` | Consumer support; may initially alias to `hello@` |
| `retailers@uvali.app` | Retailer onboarding and account help |
| `privacy@uvali.app` | POPIA and data-subject requests |
| `security@uvali.app` | Responsible security reports |

Automated sender identities on the verified `mail.uvali.app` subdomain:

| Sender | Reply-to | Use |
| --- | --- | --- |
| `Uvali <welcome@mail.uvali.app>` | `hello@uvali.app` | Early access and account welcome |
| `Uvali <notifications@mail.uvali.app>` | `support@uvali.app` | Product and account notifications |
| `Uvali Retailer Team <retailers@mail.uvali.app>` | `retailers@uvali.app` | Retailer lifecycle |
| `Uvali Updates <updates@mail.uvali.app>` | `hello@uvali.app` | Consent-based launch and deal campaigns |

## Immediate templates

### Consumer early-access confirmation

- Key: `early_access_consumer_welcome`
- Subject: `You’re in — welcome to Uvali early access`
- Trigger: first `consumer` insert into `public.early_access`
- Consent: transactional confirmation; it does not require marketing consent
- CTA: `Visit Uvali`
- Core promise: confirmation, trusted local savings and restrained launch updates

### Retailer early-access confirmation

- Key: `early_access_retailer_welcome`
- Subject: `{store} is on Uvali’s early-access list`
- Trigger: first `merchant` insert into `public.early_access`
- Consent: transactional confirmation; it does not require marketing consent
- CTA: `Visit Uvali`
- Core promise: confirmation, visibility, promotions and pre-launch onboarding

Both variants use the same accessible, 600px Uvali shell from `lib/email/templates/early-access.ts`. They include plain-text fallbacks and avoid web-only effects that fail in Outlook.

## Delivery path

1. The Vercel signup route validates the form and writes `public.early_access` through the server-only Supabase secret key.
2. An `INSERT` database webhook invokes the Supabase `send-welcome-email` Edge Function.
3. The function validates its webhook secret and claims a unique delivery record.
4. The function selects the consumer or retailer template and calls Resend.
5. The provider message ID and final status are stored in `email_deliveries`.
6. Resend delivery webhooks update delivered, bounced, complained and failed states.

This path keeps signup fast and makes repeated submissions idempotent.

## Required delivery data

The future `email_deliveries` table should record:

- `id`
- `template_key`
- `recipient_email`
- `audience_role`
- `source_id` or a stable source key
- `status` (`pending`, `sent`, `delivered`, `bounced`, `complained`, `failed`)
- `provider_message_id`
- `attempt_count`
- `last_error_code`
- `created_at`, `sent_at`, `delivered_at`

Add a unique constraint covering the source signup and template key so the welcome message cannot be sent twice.

## Consent rules

- The one-time early-access confirmation is transactional and goes to every genuine signup.
- Launch campaigns, deal digests and offer reminders require the appropriate opt-in (`early_access.updates` now; notification preferences after account creation).
- Marketing messages need a working unsubscribe or preference link and `List-Unsubscribe` headers.
- Do not use Clerk account consent as marketing consent.
- Store consent time, source and policy version before launch campaigns begin.
- Suppress addresses that bounce or complain across all non-essential sends.

## Template ownership rules

- Do not recreate verification, sign-in, password reset or security messages in the Uvali mailer. Brand those in Clerk.
- Do not send automated campaigns through Google Workspace.
- Do not put Resend, Supabase secret or Clerk secret keys in client code.
- Every automated message must have a stable catalog key from `lib/email/catalog.ts`.
- Every template must have a plain-text fallback.

## Rollout order

1. Verify `mail.uvali.app` in Resend with SPF and DKIM; add DMARC in monitoring mode if the root domain does not already have it.
2. Create the Google Workspace aliases and reply routing above.
3. Add Resend and webhook secrets to Supabase Edge Function secrets.
4. Add and migrate `email_deliveries` with RLS and server-only grants.
5. Deploy `send-welcome-email` and connect the `early_access` INSERT webhook.
6. Test one consumer and one retailer address, then verify the database row, function log, Resend event and inbox rendering.
7. Configure Resend delivery webhooks before sending launch campaigns.
8. Brand the Clerk-owned auth messages separately when account creation opens.

## Complete catalog

The machine-readable catalog is in `lib/email/catalog.ts`. It covers immediate waitlist mail, Clerk auth mail, launch messages, consumer lifecycle, retailer onboarding, offer lifecycle, internal alerts and human support ownership.
