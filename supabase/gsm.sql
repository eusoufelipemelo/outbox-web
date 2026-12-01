-- ============================================================
-- Google Sem Mistério: área de membros (dez/2026)
-- Rodar no SQL Editor do Supabase do SITE (projeto fqfisqifwtaavxdttypy).
--
-- Segurança: RLS ligado e NENHUMA política. Só o servidor do site acessa,
-- com a service_role. Os compradores não ganham conta no Supabase Auth
-- (lá, qualquer usuário autenticado é tratado como admin do site).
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
