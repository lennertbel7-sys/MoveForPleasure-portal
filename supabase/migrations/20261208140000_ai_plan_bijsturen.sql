-- ===== Plan op maat bijsturen (max 3 keer gratis) =====
-- Een lid kan zijn plan op maat laten aanpassen door Claude ("liever
-- wandelen", "week 3 is te zwaar"). In de gratis versie kan dat 3 keer.
-- De teller staat hier; de Edge Function ai-plan verhoogt hem.
alter table public.ai_plannen
  add column bijsturingen int not null default 0 check (bijsturingen between 0 and 3);
comment on column public.ai_plannen.bijsturingen is 'Hoe vaak het lid zijn plan al liet bijsturen (gratis max 3).';
