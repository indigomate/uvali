# Uvali

Run npm ci and npm run dev. Open http://localhost:3000. Use npm run build and npm start for production.

## Enable early access

Create a Supabase project and run supabase/schema.sql in its SQL Editor. In .env.local set SUPABASE_URL to the project URL and SUPABASE_SERVICE_ROLE_KEY to its server-only service role key. Restart Next.js. Keep this key out of the browser and source control. Without these values the endpoint returns 503. Submit each signup type and inspect the early_access table to verify delivery. Repeated email/role pairs create one record.

Edit lib/market.ts for market identity, currency and demo offers.

For an existing Supabase database, run supabase/migrations/20261104_updates_preference.sql before enabling the updated signup form. The optional updates preference defaults to false. Duplicate signups preserve the original stored record and preference. Store badges accept a href when a verified listing exists. CreditCard and RatingBadge are reusable components awaiting a payment context and verified review source respectively.


The iPhone hero depicts the upcoming iOS app using the user-supplied Apple iPhone 17 bezel. Offers and savings are illustrative. Saving changes only the current page preview. Category coverage is proposed, with no retailer affiliation asserted. Apple Design Resources license is retained in assets/licenses.

Hero category carousel: add entries to previewPromotions in lib/promotions.ts with a stable unique id, category, image path and alt text. Put supplied images in public/phones. Multiple products may share a category. Only supplied product images rotate, every 2 seconds. Rotation pauses offscreen and in hidden tabs. Reduced-motion visitors see a static preview.
