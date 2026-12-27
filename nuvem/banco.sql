-- Banco do app: cole tudo no SQL Editor do Supabase e clique em Run. Pode rodar de novo sem perder dados.
create table if not exists public.itens (
  dono    uuid        not null default auth.uid() references auth.users (id) on delete cascade,
  tipo    text        not null check (tipo in ('prog', 'cards', 'provas', 'dias', 'etapas', 'cfg')),
  id      text        not null check (length(id) <= 200),
  dados   text        check (length(dados) <= 400000),
  quando  bigint      not null,               -- hora da mudança no aparelho
  apagado boolean     not null default false,
  mudou   timestamptz not null default clock_timestamp(), -- hora em que chegou aqui
  primary key (dono, tipo, id)
);
alter table public.itens drop constraint if exists itens_tipo_check;
alter table public.itens add constraint itens_tipo_check check (tipo in ('prog', 'cards', 'provas', 'dias', 'etapas', 'cfg'));
create index if not exists itens_mudou on public.itens (dono, mudou);

create or replace function public.marcar_mudanca() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.mudou := clock_timestamp();
  return new;
end $$;
drop trigger if exists marcar on public.itens;
create trigger marcar before insert or update on public.itens for each row execute function public.marcar_mudanca();

-- Cada pessoa só enxerga e altera o que é dela.
alter table public.itens enable row level security;
drop policy if exists "so o dono" on public.itens;
create policy "so o dono" on public.itens for all to authenticated
  using ((select auth.uid()) = dono) with check ((select auth.uid()) = dono);
revoke all on public.itens from anon;
grant select, insert, update, delete on public.itens to authenticated;

-- Excluir a própria conta: a Play Store exige esse caminho dentro do app.
create or replace function public.apagar_conta() returns void
language sql security definer set search_path = '' as $$
  delete from auth.users where id = (select auth.uid());
$$;
revoke all on function public.apagar_conta() from public, anon;
grant execute on function public.apagar_conta() to authenticated;


-- Ajudantes internos, fora do alcance do app.
create schema if not exists interno;
revoke all on schema interno from public;
create or replace function interno.hoje() returns date language sql stable set search_path = '' as
  $$ select (now() at time zone 'America/Sao_Paulo')::date $$;

-- ---------------------------------------------------------------------------------------------
-- Planos e assinatura.
create table if not exists public.plataforma (
  id         int     primary key default 1 check (id = 1),
  cobrar     boolean not null default false, -- desligado, todo mundo usa tudo sem limite
  dias_teste int     not null default 7 check (dias_teste between 0 and 365)
);
insert into public.plataforma default values on conflict do nothing;
create table if not exists public.assinaturas (
  dono      uuid        primary key references auth.users (id) on delete cascade,
  teste_em  timestamptz, -- um teste por conta
  teste_ate timestamptz,
  pago_ate  timestamptz,
  cortesia_ate timestamptz
);
-- Compras feitas na Play Store. Quem escreve aqui é só a função do servidor (nuvem/funcoes/assinatura.ts), depois de conferir com o Google.
create table if not exists public.compras (
  token   text        primary key,  -- o recibo do Google
  dono    uuid        not null references auth.users (id) on delete cascade,
  plano   text        not null default '',  -- mensal, anual...
  estado  text        not null check (estado in ('ativa', 'cancelada', 'carencia', 'suspensa', 'pausada', 'pendente', 'vencida')),
  vence   timestamptz,
  renova  boolean     not null default false,
  teste   boolean     not null default false,  -- compra de testador, sem dinheiro de verdade
  criado  timestamptz not null default now(),
  visto   timestamptz not null default now()   -- última conferência com o Google
);
create index if not exists compras_dono on public.compras (dono);
create table if not exists public.visitas (
  dono uuid not null references auth.users (id) on delete cascade,
  dia  date not null,
  primary key (dono, dia)
);
create index if not exists visitas_dia on public.visitas (dia);
do $$ declare t text; begin
  foreach t in array array['plataforma', 'assinaturas', 'compras', 'visitas'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
  end loop;
end $$;

-- O que vale agora para uma pessoa: assinatura, cortesia, teste ou gratuito.
create or replace function interno.plano(p uuid) returns table (tipo text, ate timestamptz) language sql stable set search_path = '' as $$
  select x.tipo, x.ate from (
    select 'assinatura' as tipo, pago_ate as ate, 1 as o from public.assinaturas where dono = p
    union all select 'cortesia', cortesia_ate, 2 from public.assinaturas where dono = p
    union all select 'teste', teste_ate, 3 from public.assinaturas where dono = p) x
  where x.ate > now() order by x.o limit 1
$$;

create or replace function interno.dono_loja(p uuid) returns text language sql immutable set search_path = '' as
  $$ select encode(sha256(convert_to(p::text, 'UTF8')), 'hex') $$;

create or replace function public.config_publica() returns jsonb
language sql stable security definer set search_path = '' as $$ select to_jsonb(p) - 'id' from public.plataforma p $$;

create or replace function public.meu_plano() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare eu uuid := auth.uid(); r jsonb;
begin
  if eu is null then return null; end if;
  insert into public.visitas values (eu, interno.hoje()) on conflict do nothing;
  select jsonb_build_object('config', public.config_publica(), 
    'tipo', coalesce((select tipo from interno.plano(eu)), 'gratuito'),
    'ate', (select case when ate = 'infinity' then null else extract(epoch from ate) * 1000 end from interno.plano(eu)),
    'teste_usado', exists (select 1 from public.assinaturas where dono = eu and teste_em is not null),
    -- Código embaralhado da conta: vai junto da compra, para o Google dizer de quem ela é sem saber quem é a pessoa.
    'dono', interno.dono_loja(eu),
    'compra', (select jsonb_build_object('plano', plano, 'estado', estado, 'renova', renova, 'vence', extract(epoch from vence) * 1000, 'visto', extract(epoch from visto) * 1000)
      from public.compras where dono = eu order by (estado in ('ativa', 'cancelada', 'carencia') and vence > now()) desc, vence desc nulls last limit 1)
  ) into r;
  return r;
end $$;

create or replace function public.comecar_teste() returns text
language plpgsql security definer set search_path = '' as $$
declare c public.plataforma; eu uuid := auth.uid();
begin
  if eu is null then return 'entrar'; end if;
  select * into c from public.plataforma;
  if not c.cobrar or c.dias_teste = 0 then return 'fechado'; end if;
  if exists (select 1 from interno.plano(eu)) then return 'ja_premium'; end if;
  insert into public.assinaturas (dono, teste_em, teste_ate) values (eu, now(), now() + make_interval(days => c.dias_teste))
  on conflict (dono) do update set teste_em = excluded.teste_em, teste_ate = excluded.teste_ate where public.assinaturas.teste_em is null;
  return case when found then 'ok' else 'usado' end;
end $$;

-- As duas funções abaixo são só da função do servidor: o app não consegue chamar.
create or replace function public.loja_recibos(p_dono uuid) returns setof text
language sql stable security definer set search_path = '' as
  $$ select token from public.compras where dono = p_dono and coalesce(vence, now()) > now() - interval '90 days' order by visto desc limit 5 $$;
-- Guarda o que o Google respondeu sobre uma compra e acerta o Premium da pessoa. Uma compra vale para uma conta só.
create or replace function public.loja_gravar(p_dono uuid, p_token text, p_anterior text, p_conta text, p_plano text, p_estado text, p_vence timestamptz, p_renova boolean, p_teste boolean) returns text
language plpgsql security definer set search_path = '' as $$
declare de uuid;
begin
  select dono into de from public.compras where token = p_token;
  if de is not null and de <> p_dono then return 'outra_conta'; end if;
  -- Compra nova que saiu de outra conta que ainda existe: fica para ela.
  if de is null and coalesce(p_conta, '') <> '' and p_conta <> interno.dono_loja(p_dono) and exists (select 1 from auth.users where interno.dono_loja(id) = p_conta) then return 'outra_conta'; end if;
  insert into public.compras as c (token, dono, plano, estado, vence, renova, teste) values (p_token, p_dono, coalesce(p_plano, ''), p_estado, p_vence, coalesce(p_renova, false), coalesce(p_teste, false))
  on conflict (token) do update set plano = case when excluded.plano = '' then c.plano else excluded.plano end, estado = excluded.estado, vence = coalesce(excluded.vence, c.vence), renova = excluded.renova, visto = now()
    where c.dono = excluded.dono;
  if not found then return 'outra_conta'; end if;
  -- A compra que esta substituiu deixa de contar.
  if coalesce(p_anterior, '') <> '' and p_estado <> 'pendente' then update public.compras set estado = 'vencida', renova = false, visto = now() where token = p_anterior and dono = p_dono and token <> p_token; end if;
  insert into public.assinaturas as a (dono, pago_ate) select p_dono, max(vence) from public.compras where dono = p_dono and estado in ('ativa', 'cancelada', 'carencia')
  on conflict (dono) do update set pago_ate = excluded.pago_ate;
  return 'ok';
end $$;
revoke all on function public.loja_recibos(uuid), public.loja_gravar(uuid, text, text, text, text, text, timestamptz, boolean, boolean) from public, anon, authenticated;
grant execute on function public.loja_recibos(uuid), public.loja_gravar(uuid, text, text, text, text, text, timestamptz, boolean, boolean) to service_role;
do $$ declare f text; begin
  foreach f in array array['config_publica()', 'meu_plano()', 'comecar_teste()'] loop
    execute format('revoke all on function public.%s from public, anon', f);
    execute format('grant execute on function public.%s to authenticated', f);
  end loop;
end $$;
grant execute on function public.config_publica() to anon; -- a regra aparece antes do login

-- ---------------------------------------------------------------------------------------------
-- Comandos do dia a dia. Rode um por vez, sem os traços da frente.
-- Ligar a cobrança:        update public.plataforma set cobrar = true;
-- Desligar a cobrança:     update public.plataforma set cobrar = false;
-- Dar 30 dias a alguém:    insert into public.assinaturas (dono, cortesia_ate) select id, now() + interval '30 days' from auth.users where email = 'pessoa@email.com' on conflict (dono) do update set cortesia_ate = excluded.cortesia_ate;
-- Quantas contas:          select count(*) from auth.users;
-- Ativos em 7 dias:        select count(distinct dono) from public.visitas where dia > current_date - 7;
-- Assinantes agora:        select count(*) from public.assinaturas where pago_ate > now();
-- As 20 perguntas mais erradas (confira o texto delas!):
--   select id, sum((dados::jsonb->>'errado')::int) e, sum((dados::jsonb->>'certo')::int) c from public.itens where tipo = 'cards' and not apagado group by id having sum((dados::jsonb->>'errado')::int) > 5 order by e::float / (sum((dados::jsonb->>'certo')::int) + 1) desc limit 20;
