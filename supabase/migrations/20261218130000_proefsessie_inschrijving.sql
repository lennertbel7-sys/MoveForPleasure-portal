-- Inschrijvingen voor de zaterdagsessies "Samen bewegen" (index.html)
create table public.proefsessie_inschrijving (
  id bigint generated always as identity primary key,
  voornaam text not null check (char_length(voornaam) between 1 and 60),
  email text not null unique
    check (char_length(email) <= 254 and email ~* '^[^\s@]+@[^\s@]+\.[^\s@]{2,}$'),
  gsm text check (char_length(gsm) <= 20),
  opmerking text check (char_length(opmerking) <= 500),
  foto_toestemming boolean not null default false,
  bron text check (char_length(bron) <= 50),
  aangemaakt_op timestamptz not null default now()
);

comment on table public.proefsessie_inschrijving is 'Inschrijvingen voor de gratis zaterdagsessies. Bezoekers mogen alleen toevoegen.';

-- Row Level Security: zonder policy mag niemand iets
alter table public.proefsessie_inschrijving enable row level security;

create policy "Iedereen mag zich inschrijven voor de zaterdagsessies"
  on public.proefsessie_inschrijving for insert
  to anon, authenticated
  with check (true);

-- Rechten expliciet beperken tot INSERT van de formuliervelden
revoke all on public.proefsessie_inschrijving from anon, authenticated;
grant insert (voornaam, email, gsm, opmerking, foto_toestemming, bron)
  on public.proefsessie_inschrijving to anon, authenticated;
