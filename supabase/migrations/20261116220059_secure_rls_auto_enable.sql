-- Hosted Supabase projects create this event-trigger helper to automatically
-- enable RLS on new public tables. A fresh local stack may not include it, so
-- only remove Data API execution grants when the helper is present.
do $$
begin
  if to_regprocedure('public.rls_auto_enable()') is not null then
    execute 'revoke execute on function public.rls_auto_enable() from public, anon, authenticated';
  end if;
end
$$;
