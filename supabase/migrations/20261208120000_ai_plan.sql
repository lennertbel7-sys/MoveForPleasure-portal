-- ===== Eén gratis AI-plan per lid =====
-- Een lid omschrijft zijn doel in eigen woorden; de Edge Function "ai-plan"
-- laat Claude (Anthropic) daar een motiverend plan van 4 tot 8 weken voor
-- schrijven. Per lid bewaren we hier één rij: zo kan elk lid er maar één
-- gratis laten maken (ook bij dubbel tikken: de primaire sleutel bewaakt dat).
-- Leden lezen alleen hun eigen rij; schrijven doet enkel de Edge Function.
create table public.ai_plannen (
  user_id uuid primary key references auth.users(id) on delete cascade,
  aangemaakt timestamptz not null default now(),
  doel_tekst text not null check (char_length(doel_tekst) between 10 and 600),
  plan jsonb,                       -- null zolang het plan nog gemaakt wordt
  status text not null default 'bezig' check (status in ('bezig', 'klaar'))
);
comment on table public.ai_plannen is 'Het ene gratis AI-plan per lid (gemaakt door de Edge Function ai-plan).';
alter table public.ai_plannen enable row level security;
create policy "eigen ai-plan lezen" on public.ai_plannen for select to authenticated using (user_id = (select auth.uid()));
revoke all on public.ai_plannen from anon, authenticated;
grant select on public.ai_plannen to authenticated;

-- Admin: hoeveel AI-plannen er gemaakt zijn (voor de kosten in het oog)
create or replace function public.admin_ai_plannen()
returns json language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'geen toegang'; end if;
  return json_build_object(
    'totaal', (select count(*) from public.ai_plannen where status = 'klaar'),
    'laatste_7d', (select count(*) from public.ai_plannen where status = 'klaar' and aangemaakt > now() - interval '7 days')
  );
end;
$$;
revoke all on function public.admin_ai_plannen() from public, anon;
grant execute on function public.admin_ai_plannen() to authenticated;
