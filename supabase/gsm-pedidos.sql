-- ============================================================
-- Google Sem Mistério: pedidos do checkout InfinitePay (dez/2026)
-- Rodar no projeto Supabase do produto (agrabmzbluryldregfvm).
-- O id do pedido é o order_nsu enviado à InfinitePay.
-- ============================================================

create table if not exists public.gsm_pedidos (
  id               uuid primary key default gen_random_uuid(),
  email            text not null check (email = lower(email)),
  nome             text not null,
  telefone         text,
  valor_centavos   int not null,
  status           text not null default 'aguardando' check (status in ('aguardando', 'pago', 'cancelado', 'estornado')),
  checkout_url     text,
  slug             text,
  transaction_nsu  text,
  capture_method   text,
  installments     int,
  paid_amount      int,
  receipt_url      text,
  teste            boolean not null default false,
  criado_em        timestamptz not null default now(),
  pago_em          timestamptz
);
create index if not exists gsm_pedidos_email_idx on public.gsm_pedidos (email);
create index if not exists gsm_pedidos_criado_idx on public.gsm_pedidos (criado_em desc);

alter table public.gsm_pedidos enable row level security;
grant select, insert, update, delete on public.gsm_pedidos to service_role;
