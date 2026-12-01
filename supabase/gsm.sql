-- ============================================================
-- Google Sem Mistério: área de membros (dez/2026)
-- Rodar no SQL Editor do projeto Supabase PRÓPRIO do produto
-- (conta felipe@outboxgroup.com.br), separado do banco do site.
--
-- Segurança: RLS ligado e NENHUMA política. Só o servidor do site acessa,
-- com a chave secreta (GSM_SUPABASE_SERVICE_ROLE_KEY no Easypanel).
-- ============================================================

create table if not exists public.gsm_membros (
  id             uuid primary key default gen_random_uuid(),
  email          text not null unique check (email = lower(email)),
  nome           text,
  status         text not null default 'ativo' check (status in ('ativo', 'bloqueado', 'reembolsado')),
  acesso_ate     timestamptz not null,
  origem         text not null default 'manual',
  pagamento_ref  text,
  diagnostico    jsonb not null default '{}'::jsonb,
  extras         jsonb not null default '{}'::jsonb,
  criado_em      timestamptz not null default now(),
  ultimo_acesso  timestamptz
);

create table if not exists public.gsm_codigos (
  id           uuid primary key default gen_random_uuid(),
  email        text not null,
  codigo_hash  text not null,
  expira_em    timestamptz not null,
  tentativas   int not null default 0,
  usado_em     timestamptz,
  criado_em    timestamptz not null default now()
);
create index if not exists gsm_codigos_email_idx on public.gsm_codigos (email, criado_em desc);

create table if not exists public.gsm_sessoes (
  token_hash  text primary key,
  membro_id   uuid not null references public.gsm_membros(id) on delete cascade,
  expira_em   timestamptz not null,
  criado_em   timestamptz not null default now()
);
create index if not exists gsm_sessoes_membro_idx on public.gsm_sessoes (membro_id);

create table if not exists public.gsm_progresso (
  membro_id      uuid not null references public.gsm_membros(id) on delete cascade,
  dia            int not null check (dia between 1 and 30),
  passos         jsonb not null default '[]'::jsonb,
  anotacao       text,
  feito_em       timestamptz,
  atualizado_em  timestamptz not null default now(),
  primary key (membro_id, dia)
);

alter table public.gsm_membros   enable row level security;
alter table public.gsm_codigos   enable row level security;
alter table public.gsm_sessoes   enable row level security;
alter table public.gsm_progresso enable row level security;

-- Projetos novos do Supabase não dão permissão automática nas tabelas novas.
-- Só o servidor (service_role) acessa; anon e authenticated ficam sem nada.
grant select, insert, update, delete on public.gsm_membros, public.gsm_codigos, public.gsm_sessoes, public.gsm_progresso to service_role;
