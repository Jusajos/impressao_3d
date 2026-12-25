-- Rode no Supabase: SQL Editor > New query > cole tudo > Run
create table if not exists public.site (
  id int primary key,
  dados jsonb not null,
  atualizado_em timestamptz default now()
);
alter table public.site enable row level security;

-- qualquer pessoa pode LER (o site público precisa)
drop policy if exists "site leitura publica" on public.site;
create policy "site leitura publica" on public.site for select using (true);

-- só usuário logado pode GRAVAR (o painel). Desligue o cadastro de novos usuários (veja o LEIAME).
drop policy if exists "site grava logado" on public.site;
create policy "site grava logado" on public.site for insert to authenticated with check (true);
drop policy if exists "site atualiza logado" on public.site;
create policy "site atualiza logado" on public.site for update to authenticated using (true) with check (true);
