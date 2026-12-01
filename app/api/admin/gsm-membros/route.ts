import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { atualizarMembro, liberarMembro, membroPorId } from "@/lib/gsm/banco";
import { enviarBoasVindas } from "@/lib/gsm/emails";

/* Membros do Google Sem Mistério, pelo painel do site. Só quem está logado no
   /admin (Supabase Auth do site). Os membros em si não têm conta lá. */

async function admin() {
  if (process.env.NODE_ENV !== "production" && !process.env.NEXT_PUBLIC_SUPABASE_URL) return true;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  return !!user;
}

/** Libera (ou renova) o acesso de um e-mail. */
export async function POST(request: Request) {
  if (!(await admin())) return NextResponse.json({ erro: "Faça login de novo." }, { status: 401 });
  const body = await request.json().catch(() => ({}));
  const email = String(body?.email ?? "").trim().toLowerCase();
  const nome = String(body?.nome ?? "").trim().slice(0, 120);
  const dias = Math.min(3650, Math.max(1, Number(body?.dias) || 365));
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ erro: "E-mail inválido." }, { status: 400 });

  try {
    const { membro, novo } = await liberarMembro({ email, nome, dias, origem: "manual" });
    let emailEnviado = false;
    if (body?.enviarEmail !== false) emailEnviado = await enviarBoasVindas(membro.email, membro.nome).catch(() => false);
    return NextResponse.json({ ok: true, novo, emailEnviado });
  } catch (e) {
    console.error("[gsm] admin liberar", e);
    return NextResponse.json({ erro: "Não salvou. As tabelas do Google Sem Mistério já foram criadas no Supabase?" }, { status: 500 });
  }
}

/** Ações em um membro: bloquear, reativar, renovar 1 ano, reenviar boas-vindas. */
export async function PATCH(request: Request) {
  if (!(await admin())) return NextResponse.json({ erro: "Faça login de novo." }, { status: 401 });
  const { id, acao } = (await request.json().catch(() => ({}))) as { id?: string; acao?: string };
  const m = id ? await membroPorId(id) : null;
  if (!m) return NextResponse.json({ erro: "Membro não encontrado." }, { status: 404 });

  try {
    if (acao === "bloquear") await atualizarMembro(m.id, { status: "bloqueado" });
    else if (acao === "reembolsado") await atualizarMembro(m.id, { status: "reembolsado" });
    else if (acao === "reativar") await atualizarMembro(m.id, { status: "ativo" });
    else if (acao === "renovar") {
      const base = Math.max(Date.now(), new Date(m.acesso_ate).getTime());
      await atualizarMembro(m.id, { status: "ativo", acesso_ate: new Date(base + 365 * 864e5).toISOString() });
    } else if (acao === "boas-vindas") {
      const ok = await enviarBoasVindas(m.email, m.nome).catch(() => false);
      if (!ok) return NextResponse.json({ erro: "O e-mail não saiu. Confira o SMTP do site." }, { status: 502 });
    } else return NextResponse.json({ erro: "Ação inválida." }, { status: 400 });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[gsm] admin acao", e);
    return NextResponse.json({ erro: "Não salvou." }, { status: 500 });
  }
}
