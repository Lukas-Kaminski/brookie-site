-- ============================================================
-- BROOKIE — painel de produtos
-- Cole tudo no Supabase: SQL Editor → New query → Run
-- Pode rodar de novo sem problema (não duplica nada).
-- ============================================================

-- 1) Tabela de produtos
create table if not exists public.produtos (
  id            text primary key,
  nome          text not null,
  descricao     text not null default '',
  preco         numeric(10,2) not null check (preco >= 0),
  linha         text not null check (linha in ('fixo','especial','brownie')),
  foto          text,                       -- caminho ou URL da foto (vazio = desenho)
  formato       text not null default 'cookie' check (formato in ('cookie','brownie')),
  nota          text,                       -- frase manuscrita opcional
  ativo         boolean not null default true,
  ordem         integer not null default 0,
  atualizado_em timestamptz not null default now()
);

create or replace function public.tocar_atualizado_em() returns trigger
language plpgsql as $$ begin new.atualizado_em = now(); return new; end $$;

drop trigger if exists produtos_atualizado_em on public.produtos;
create trigger produtos_atualizado_em before update on public.produtos
for each row execute function public.tocar_atualizado_em();

-- 2) Segurança: visitante só vê produto ativo; só quem faz login edita
alter table public.produtos enable row level security;

-- acesso da API (necessário se "Conceda acesso à API a novas tabelas" estiver desmarcado)
grant usage on schema public to anon, authenticated;
grant select on public.produtos to anon;
grant select, insert, update, delete on public.produtos to authenticated;

drop policy if exists "site le ativos" on public.produtos;
create policy "site le ativos" on public.produtos
  for select using (ativo or auth.role() = 'authenticated');

drop policy if exists "painel insere" on public.produtos;
create policy "painel insere" on public.produtos
  for insert to authenticated with check (true);

drop policy if exists "painel edita" on public.produtos;
create policy "painel edita" on public.produtos
  for update to authenticated using (true) with check (true);

drop policy if exists "painel apaga" on public.produtos;
create policy "painel apaga" on public.produtos
  for delete to authenticated using (true);

-- 3) Pasta de fotos (pública para leitura, só o painel envia)
insert into storage.buckets (id, name, public)
values ('produtos', 'produtos', true)
on conflict (id) do update set public = true;

drop policy if exists "painel envia fotos" on storage.objects;
create policy "painel envia fotos" on storage.objects
  for insert to authenticated with check (bucket_id = 'produtos');

drop policy if exists "painel troca fotos" on storage.objects;
create policy "painel troca fotos" on storage.objects
  for update to authenticated using (bucket_id = 'produtos');

drop policy if exists "painel apaga fotos" on storage.objects;
create policy "painel apaga fotos" on storage.objects
  for delete to authenticated using (bucket_id = 'produtos');

-- 4) Cardápio atual (só cadastra o que ainda não existe)
insert into public.produtos (id, nome, descricao, preco, linha, foto, formato, nota, ativo, ordem) values
  ('nutella', 'Cookie de Nutella', 'Massa tradicional com gotas de chocolate e recheio de Nutella.', 19.9, 'fixo', '/images/products/nutella.webp', 'cookie', 'o clássico que escorre', true, 10),
  ('ovomaltine', 'Cookie de Ovomaltine', 'Massa de chocolate com gotas de chocolate meio amargo, recheio de creme de Ovomaltine e Rocks por cima.', 19.9, 'fixo', '/images/products/ovomaltine.webp', 'cookie', 'crocância extra', true, 20),
  ('ninho', 'Cookie de Ninho', 'Massa branca com gotas de chocolate branco e recheio de brigadeiro de leite Ninho.', 19.9, 'fixo', null, 'cookie', null, true, 30),
  ('brown-butter', 'Cookie Brown Butter', 'Massa tradicional com gotas de chocolate meio amargo e manteiga tostada.', 12.9, 'fixo', null, 'cookie', 'simples. perfeito.', true, 40),
  ('choco-white', 'Cookie Choco White', 'Massa de chocolate com gotas de chocolate branco.', 13.9, 'fixo', null, 'cookie', null, true, 50),
  ('morango', 'Chocolate com Morango', 'Massa de chocolate com gotas meio amargo, recheio de brigadeiro de morango e pedaços de Stikadinho por cima.', 19.9, 'especial', '/images/products/morango.webp', 'cookie', null, true, 60),
  ('kinder', 'Cookie de Kinder', 'Massa tradicional com gotas de chocolate meio amargo e branco, recheio de creme de Kinder e um pedaço de Kinder Bueno White por cima.', 22.9, 'especial', '/images/products/kinder.webp', 'cookie', null, true, 70),
  ('maracuja', 'Cookie de Maracujá', 'Massa tradicional com gotas de chocolate branco, geleia de maracujá em cima e recheio de brigadeiro de maracujá.', 17.9, 'especial', '/images/products/maracuja.webp', 'cookie', null, true, 80),
  ('ninho-nutella', 'Ninho com Nutella', 'Massa tradicional com mix de gotas de chocolate, recheio de brigadeiro de Ninho e Nutella.', 22.9, 'especial', '/images/products/ninho-nutella.webp', 'cookie', null, true, 90),
  ('brownie-nutella', 'Brownie recheado de Nutella', 'Casquinha crocante, recheio de Nutella. 6×6 cm.', 12, 'brownie', '/images/products/brownie-nutella.webp', 'brownie', null, true, 100),
  ('brownie-doce-de-leite', 'Brownie recheado de Doce de Leite', 'Casquinha crocante, recheio cremoso de doce de leite. 6×6 cm.', 12, 'brownie', '/images/products/brownie-doce-de-leite.webp', 'brownie', null, true, 110),
  ('brownie-tradicional', 'Brownie Tradicional', 'Casquinha crocante, sem recheio. 6×6 cm.', 10, 'brownie', null, 'brownie', null, true, 120),
  ('brookie', 'Brookie', 'Massa de brownie e de cookie juntas. O melhor dos dois mundos. 6×6 cm.', 12, 'brownie', null, 'brownie', 'o que dá nome à casa', true, 130),
  ('brownie-bites', 'Brownie Bites', 'Mini brownies cobertos com chocolate, do tamanho da sua mordida. Saquinho de 100g.', 19.9, 'brownie', '/images/products/bites.webp', 'brownie', null, true, 140)
on conflict (id) do nothing;
