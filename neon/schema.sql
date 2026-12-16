-- Politique+ : schéma Neon (Data API + Neon Auth)
create table if not exists public.profils (
  user_id   text primary key default (auth.user_id()),
  votes     jsonb not null default '{}'::jsonb,   -- { idDebat: 'pour'|'contre'|'neutre' }
  jours     jsonb not null default '[]'::jsonb,   -- jours de vote (série)
  scrutins  jsonb not null default '{}'::jsonb,   -- réponses aux scrutins de l'Assemblée
  prefs     jsonb not null default '{}'::jsonb,   -- préférences (texte agrandi…)
  cree      timestamptz not null default now(),
  maj       timestamptz not null default now(),
  constraint profils_votes_obj check (jsonb_typeof(votes) = 'object'),
  constraint profils_jours_arr check (jsonb_typeof(jours) = 'array'),
  constraint profils_scrutins_obj check (jsonb_typeof(scrutins) = 'object'),
  constraint profils_prefs_obj check (jsonb_typeof(prefs) = 'object'),
  constraint profils_taille check (pg_column_size(votes) + pg_column_size(jours) + pg_column_size(scrutins) + pg_column_size(prefs) < 200000)
);

alter table public.profils enable row level security;

drop policy if exists "chacun ses donnees" on public.profils;
create policy "chacun ses donnees" on public.profils
  for all to authenticated
  using ((select auth.user_id()) = user_id)
  with check ((select auth.user_id()) = user_id);

grant select, insert, update, delete on public.profils to authenticated;
revoke all on public.profils from anonymous;

-- Résultats collectifs : seulement des totaux, jamais les votes individuels
create or replace function public.resultats()
returns jsonb
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(jsonb_object_agg(debat, t), '{}'::jsonb)
  from (
    select debat, jsonb_build_object(
             'pour',   count(*) filter (where choix = 'pour'),
             'contre', count(*) filter (where choix = 'contre'),
             'neutre', count(*) filter (where choix = 'neutre')) as t
    from (
      select e.key as debat, e.value #>> '{}' as choix
      from public.profils p, jsonb_each(p.votes) e
    ) v
    group by debat
  ) x
$$;

revoke all on function public.resultats() from public;
grant execute on function public.resultats() to anonymous, authenticated;
