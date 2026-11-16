-- Supabase creates this event-trigger function to automatically enable RLS on
-- new public tables. Event triggers do not need to be callable through the
-- Data API, so remove the anonymous and signed-in execution grants.
revoke execute on function public.rls_auto_enable()
from public, anon, authenticated;
