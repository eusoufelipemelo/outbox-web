import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Dados da área de membros do Google Sem Mistério.
 *
 * Banco próprio: um projeto Supabase só do produto (conta felipe@outboxgroup.com.br),
 * separado do banco do site. Variáveis no Easypanel: GSM_SUPABASE_URL e
 * GSM_SUPABASE_SERVICE_ROLE_KEY (a chave secreta, só no servidor).
 *
 * Segurança: os compradores não ganham conta no Supabase Auth. A área de
 * membros tem login próprio (código por e-mail) e só o servidor acessa estas
 * tabelas. As tabelas gsm_* têm RLS ligado e nenhuma política: pelo
 * navegador, ninguém lê nada.
 *
 * Sem o Supabase configurado (no computador de quem desenvolve), usa uma
 * memória de teste com o membro teste@gsm.test.
 */

export type Membro = {
  id: string;
  email: string;
  nome: string | null;
  status: "ativo" | "bloqueado" | "reembolsado";
  acesso_ate: string;
  origem: string;
  pagamento_ref: string | null;
  diagnostico: { inicial?: Diagnostico; final?: Diagnostico };
  extras: Extras;
  criado_em: string;
  ultimo_acesso: string | null;
};

export type Diagnostico = { nota: number; respostas: boolean[]; em: string };

/** Marcações das ferramentas (checklist feito, posts usados). */
export type Extras = { checklist?: number[]; posts?: number[] };

export type Progresso = {
  dia: number;
  passos: number[];
  anotacao: string | null;
  feito_em: string | null;
};

type Codigo = { id: string; email: string; codigo_hash: string; expira_em: string; tentativas: number; usado_em: string | null; criado_em: string };

let cliente: SupabaseClient | null = null;
function gsmClient(): SupabaseClient | null {
  const url = process.env.GSM_SUPABASE_URL;
  const chave = process.env.GSM_SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !chave) return null;
  cliente ??= createClient(url, chave, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
  return cliente;
}

const usaMemoria = () => !gsmClient() && process.env.NODE_ENV !== "production";

/* ---------------- memória de teste ---------------- */
type Memoria = {
  membros: Membro[];
  codigos: Codigo[];
  sessoes: { token_hash: string; membro_id: string; expira_em: string }[];
  progresso: (Progresso & { membro_id: string })[];
};
const g = globalThis as unknown as { __gsmMem?: Memoria };
function mem(): Memoria {
  if (!g.__gsmMem) {
    const agora = new Date();
    g.__gsmMem = {
      membros: [
        {
          id: "00000000-0000-4000-8000-000000000001",
          email: "teste@gsm.test",
          nome: "Ana Teste",
          status: "ativo",
          acesso_ate: new Date(agora.getTime() + 365 * 864e5).toISOString(),
          origem: "manual",
          pagamento_ref: null,
          diagnostico: {},
          extras: {},
          criado_em: agora.toISOString(),
          ultimo_acesso: null,
        },
      ],
      codigos: [],
      sessoes: [],
      progresso: [],
    };
  }
  return g.__gsmMem;
}
const uuid = () => crypto.randomUUID();

function db() {
  const c = gsmClient();
  if (!c) throw new Error("Banco do Google Sem Mistério não configurado (GSM_SUPABASE_URL e GSM_SUPABASE_SERVICE_ROLE_KEY)");
  return c;
}

/** Consulta leve para o projeto gratuito do Supabase não ser pausado por falta de uso. */
export async function manterVivo(): Promise<{ ok: boolean; motivo?: string }> {
  if (usaMemoria()) return { ok: true, motivo: "memoria" };
  const url = process.env.GSM_SUPABASE_URL ?? "";
  const chave = process.env.GSM_SUPABASE_SERVICE_ROLE_KEY ?? "";
  if (!url || !chave) return { ok: false, motivo: `sem_config (url: ${url ? "ok" : "falta"}, chave: ${chave ? "ok" : "falta"})` };
  const tipo = chave.startsWith("sb_secret_") ? "sb_secret" : chave.startsWith("sb_publishable_") ? "publishable (errada)" : chave.startsWith("eyJ") ? "jwt" : "desconhecida";
  const limpa = /^[A-Za-z0-9_.-]+$/.test(chave) ? "só caracteres válidos" : "TEM caracteres inválidos (espaço, pontinhos ou quebra de linha)";
  const { error, status } = await db().from("gsm_membros").select("id").limit(1);
  return error
    ? { ok: false, motivo: `banco ${status}: ${error.code ?? ""} ${error.message ?? ""} ${error.hint ?? ""} (chave ${tipo}, ${chave.length} caracteres, ${limpa}; url ${url.replace(/^https:\/\/([a-z0-9]{4})[a-z0-9]*/, "https://$1…")})`.slice(0, 400) }
    : { ok: true };
}

/* ---------------- membros ---------------- */
export function normalizarEmail(email: string) {
  return email.trim().toLowerCase();
}

export async function membroPorEmail(email: string): Promise<Membro | null> {
  const e = normalizarEmail(email);
  if (usaMemoria()) return mem().membros.find((m) => m.email === e) ?? null;
  const { data } = await db().from("gsm_membros").select("*").eq("email", e).maybeSingle();
  return (data as Membro) ?? null;
}

export async function membroPorId(id: string): Promise<Membro | null> {
  if (usaMemoria()) return mem().membros.find((m) => m.id === id) ?? null;
  const { data } = await db().from("gsm_membros").select("*").eq("id", id).maybeSingle();
  return (data as Membro) ?? null;
}

export async function atualizarMembro(id: string, patch: Partial<Pick<Membro, "nome" | "status" | "acesso_ate" | "diagnostico" | "extras" | "ultimo_acesso">>) {
  if (usaMemoria()) {
    const m = mem().membros.find((x) => x.id === id);
    if (m) Object.assign(m, patch);
    return;
  }
  const { error } = await db().from("gsm_membros").update(patch).eq("id", id);
  if (error) throw error;
}

export async function listarMembros(): Promise<Membro[]> {
  if (usaMemoria()) return [...mem().membros];
  const { data, error } = await db().from("gsm_membros").select("*").order("criado_em", { ascending: false }).limit(500);
  if (error) throw error;
  return (data as Membro[]) ?? [];
}

/** Cria o membro ou, se o e-mail já existe, renova o acesso e reativa. */
export async function liberarMembro({ email, nome, dias, origem, pagamentoRef }: { email: string; nome?: string; dias: number; origem: string; pagamentoRef?: string }) {
  const e = normalizarEmail(email);
  const ate = new Date(Date.now() + dias * 864e5).toISOString();
  const existente = await membroPorEmail(e);
  if (existente) {
    // Nunca encurta um acesso que já vai além do novo prazo.
    const novoAte = new Date(existente.acesso_ate).getTime() > new Date(ate).getTime() ? existente.acesso_ate : ate;
    await atualizarMembro(existente.id, { status: "ativo", acesso_ate: novoAte, nome: nome || existente.nome });
    return { membro: { ...existente, status: "ativo" as const, acesso_ate: novoAte }, novo: false };
  }
  const novo: Membro = {
    id: uuid(),
    email: e,
    nome: nome || null,
    status: "ativo",
    acesso_ate: ate,
    origem,
    pagamento_ref: pagamentoRef ?? null,
    diagnostico: {},
    extras: {},
    criado_em: new Date().toISOString(),
    ultimo_acesso: null,
  };
  if (usaMemoria()) {
    mem().membros.push(novo);
    return { membro: novo, novo: true };
  }
  const { data, error } = await db()
    .from("gsm_membros")
    .insert({ email: e, nome: nome || null, acesso_ate: ate, origem, pagamento_ref: pagamentoRef ?? null })
    .select("*")
    .single();
  if (error) throw error;
  return { membro: data as Membro, novo: true };
}

export function acessoValido(m: Membro | null): m is Membro {
  return !!m && m.status === "ativo" && new Date(m.acesso_ate).getTime() > Date.now();
}

/* ---------------- códigos de acesso ---------------- */
export async function codigosRecentes(email: string, desdeMs: number): Promise<number> {
  const desde = new Date(Date.now() - desdeMs).toISOString();
  if (usaMemoria()) return mem().codigos.filter((c) => c.email === email && c.criado_em > desde).length;
  const { count } = await db().from("gsm_codigos").select("id", { count: "exact", head: true }).eq("email", email).gt("criado_em", desde);
  return count ?? 0;
}

export async function criarCodigo(email: string, codigoHash: string, expiraEm: string) {
  if (usaMemoria()) {
    mem().codigos.push({ id: uuid(), email, codigo_hash: codigoHash, expira_em: expiraEm, tentativas: 0, usado_em: null, criado_em: new Date().toISOString() });
    return;
  }
  const { error } = await db().from("gsm_codigos").insert({ email, codigo_hash: codigoHash, expira_em: expiraEm });
  if (error) throw error;
}

/** O código mais recente ainda válido do e-mail. */
export async function codigoAtivo(email: string): Promise<Codigo | null> {
  const agora = new Date().toISOString();
  if (usaMemoria()) {
    return [...mem().codigos].reverse().find((c) => c.email === email && !c.usado_em && c.expira_em > agora) ?? null;
  }
  const { data } = await db()
    .from("gsm_codigos")
    .select("*")
    .eq("email", email)
    .is("usado_em", null)
    .gt("expira_em", agora)
    .order("criado_em", { ascending: false })
    .limit(1)
    .maybeSingle();
  return (data as Codigo) ?? null;
}

export async function atualizarCodigo(id: string, patch: { tentativas?: number; usado_em?: string }) {
  if (usaMemoria()) {
    const c = mem().codigos.find((x) => x.id === id);
    if (c) Object.assign(c, patch);
    return;
  }
  await db().from("gsm_codigos").update(patch).eq("id", id);
}

/* ---------------- sessões ---------------- */
export async function criarSessao(tokenHash: string, membroId: string, expiraEm: string) {
  if (usaMemoria()) {
    mem().sessoes.push({ token_hash: tokenHash, membro_id: membroId, expira_em: expiraEm });
    return;
  }
  const { error } = await db().from("gsm_sessoes").insert({ token_hash: tokenHash, membro_id: membroId, expira_em: expiraEm });
  if (error) throw error;
}

export async function membroDaSessao(tokenHash: string): Promise<Membro | null> {
  const agora = new Date().toISOString();
  if (usaMemoria()) {
    const s = mem().sessoes.find((x) => x.token_hash === tokenHash && x.expira_em > agora);
    return s ? mem().membros.find((m) => m.id === s.membro_id) ?? null : null;
  }
  const { data } = await db()
    .from("gsm_sessoes")
    .select("membro_id, expira_em, gsm_membros(*)")
    .eq("token_hash", tokenHash)
    .gt("expira_em", agora)
    .maybeSingle();
  const m = (data as unknown as { gsm_membros: Membro | null } | null)?.gsm_membros;
  return m ?? null;
}

export async function apagarSessao(tokenHash: string) {
  if (usaMemoria()) {
    mem().sessoes = mem().sessoes.filter((s) => s.token_hash !== tokenHash);
    return;
  }
  await db().from("gsm_sessoes").delete().eq("token_hash", tokenHash);
}

/* ---------------- progresso ---------------- */
export async function progressoDoMembro(membroId: string): Promise<Progresso[]> {
  if (usaMemoria()) return mem().progresso.filter((p) => p.membro_id === membroId).map(({ membro_id: _, ...p }) => p);
  const { data, error } = await db().from("gsm_progresso").select("dia, passos, anotacao, feito_em").eq("membro_id", membroId);
  if (error) throw error;
  return (data as Progresso[]) ?? [];
}

export async function salvarProgresso(membroId: string, dia: number, patch: Partial<Omit<Progresso, "dia">>) {
  if (usaMemoria()) {
    const lista = mem().progresso;
    let p = lista.find((x) => x.membro_id === membroId && x.dia === dia);
    if (!p) {
      p = { membro_id: membroId, dia, passos: [], anotacao: null, feito_em: null };
      lista.push(p);
    }
    Object.assign(p, patch);
    return;
  }
  const { error } = await db()
    .from("gsm_progresso")
    .upsert({ membro_id: membroId, dia, ...patch, atualizado_em: new Date().toISOString() }, { onConflict: "membro_id,dia" });
  if (error) throw error;
}

/** Só para a tela de membros do admin: quantos dias cada membro já concluiu. */
export async function diasFeitosPorMembro(): Promise<Record<string, number>> {
  if (usaMemoria()) {
    const r: Record<string, number> = {};
    for (const p of mem().progresso) if (p.feito_em) r[p.membro_id] = (r[p.membro_id] ?? 0) + 1;
    return r;
  }
  const { data } = await db().from("gsm_progresso").select("membro_id").not("feito_em", "is", null).limit(20000);
  const r: Record<string, number> = {};
  for (const p of (data as { membro_id: string }[]) ?? []) r[p.membro_id] = (r[p.membro_id] ?? 0) + 1;
  return r;
}

/* ---------------- pedidos (checkout InfinitePay) ---------------- */
export type Pedido = {
  id: string;
  email: string;
  nome: string;
  telefone: string | null;
  valor_centavos: number;
  status: "aguardando" | "pago" | "cancelado" | "estornado";
  checkout_url: string | null;
  slug: string | null;
  transaction_nsu: string | null;
  capture_method: string | null;
  installments: number | null;
  paid_amount: number | null;
  receipt_url: string | null;
  teste: boolean;
  criado_em: string;
  pago_em: string | null;
};

const gm = globalThis as unknown as { __gsmPedidos?: Pedido[] };
const pedidosMem = () => (gm.__gsmPedidos ??= []);

export async function criarPedido(p: { email: string; nome: string; telefone: string | null; valor_centavos: number; teste: boolean }): Promise<Pedido> {
  const email = normalizarEmail(p.email);
  if (usaMemoria()) {
    const novo: Pedido = { id: uuid(), ...p, email, status: "aguardando", checkout_url: null, slug: null, transaction_nsu: null, capture_method: null, installments: null, paid_amount: null, receipt_url: null, criado_em: new Date().toISOString(), pago_em: null };
    pedidosMem().push(novo);
    return novo;
  }
  const { data, error } = await db().from("gsm_pedidos").insert({ ...p, email }).select("*").single();
  if (error) throw error;
  return data as Pedido;
}

export async function pedidoPorId(id: string): Promise<Pedido | null> {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  if (usaMemoria()) return pedidosMem().find((p) => p.id === id) ?? null;
  const { data } = await db().from("gsm_pedidos").select("*").eq("id", id).maybeSingle();
  return (data as Pedido) ?? null;
}

export async function atualizarPedido(id: string, patch: Partial<Omit<Pedido, "id" | "criado_em">>) {
  if (usaMemoria()) {
    const p = pedidosMem().find((x) => x.id === id);
    if (p) Object.assign(p, patch);
    return;
  }
  const { error } = await db().from("gsm_pedidos").update(patch).eq("id", id);
  if (error) throw error;
}

/**
 * Marca como pago só se ainda não estava pago. Devolve true para quem fez a
 * mudança: assim, webhook e página de obrigado chegando juntos liberam o
 * acesso e mandam os e-mails uma vez só.
 */
export async function marcarPedidoPago(id: string, patch: Partial<Pedido>): Promise<boolean> {
  const dados = { ...patch, status: "pago" as const, pago_em: new Date().toISOString() };
  if (usaMemoria()) {
    const p = pedidosMem().find((x) => x.id === id);
    if (!p || p.status === "pago") return false;
    Object.assign(p, dados);
    return true;
  }
  const { data, error } = await db().from("gsm_pedidos").update(dados).eq("id", id).neq("status", "pago").select("id");
  if (error) throw error;
  return (data?.length ?? 0) > 0;
}

export async function listarPedidos(limite = 100): Promise<Pedido[]> {
  if (usaMemoria()) return [...pedidosMem()].reverse().slice(0, limite);
  const { data, error } = await db().from("gsm_pedidos").select("*").order("criado_em", { ascending: false }).limit(limite);
  if (error) throw error;
  return (data as Pedido[]) ?? [];
}
