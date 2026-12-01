"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { GraduationCap } from "lucide-react";

type Linha = {
  id: string;
  email: string;
  nome: string | null;
  status: string;
  acesso_ate: string;
  criado_em: string;
  ultimo_acesso: string | null;
  dias: number;
  notaInicial: number | null;
  notaFinal: number | null;
};

const data = (iso: string | null) => (iso ? new Date(iso).toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" }) : "nunca");

export default function MembrosGSM({ membros }: { membros: Linha[] }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [nome, setNome] = useState("");
  const [dias, setDias] = useState(365);
  const [enviarEmail, setEnviarEmail] = useState(true);
  const [msg, setMsg] = useState<{ tipo: "ok" | "erro"; texto: string } | null>(null);
  const [ocupado, setOcupado] = useState(false);

  async function liberar(e: React.FormEvent) {
    e.preventDefault();
    setOcupado(true);
    setMsg(null);
    const r = await fetch("/api/admin/gsm-membros", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, nome, dias, enviarEmail }) });
    const j = await r.json().catch(() => ({}));
    setOcupado(false);
    if (!r.ok) return setMsg({ tipo: "erro", texto: j.erro ?? `Não deu certo (resposta ${r.status} do servidor, sem detalhe).` });
    setMsg({
      tipo: "ok",
      texto: `${j.novo ? "Acesso liberado" : "Acesso renovado"} para ${email}.${enviarEmail ? (j.emailEnviado ? " O e-mail de boas-vindas saiu." : ` O e-mail de boas-vindas NÃO saiu. ${j.emailErro ?? ""}`) : ""}`,
    });
    setEmail("");
    setNome("");
    router.refresh();
  }

  async function acao(id: string, a: string, confirmar?: string) {
    if (confirmar && !window.confirm(confirmar)) return;
    const r = await fetch("/api/admin/gsm-membros", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, acao: a }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) setMsg({ tipo: "erro", texto: j.erro ?? `Não deu certo (resposta ${r.status} do servidor, sem detalhe). Tente de novo em 1 minuto.` });
    else setMsg({ tipo: "ok", texto: a === "boas-vindas" ? "E-mail de boas-vindas reenviado." : "Pronto." });
    router.refresh();
  }

  const campo = "h-11 rounded-xl border px-3.5 text-[14.5px] bg-transparent";
  const estilo = { borderColor: "var(--a-border)" } as const;

  return (
    <>
      <form onSubmit={liberar} className="admin-panel mt-8 grid gap-3 p-5 md:grid-cols-[1.4fr_1fr_120px_auto] md:items-end">
        <label className="grid gap-1.5 text-[13px]">E-mail da compra
          <input className={campo} style={{ ...estilo, background: "var(--a-input)" }} type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="cliente@gmail.com" />
        </label>
        <label className="grid gap-1.5 text-[13px]">Nome (opcional)
          <input className={campo} style={{ ...estilo, background: "var(--a-input)" }} value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Ana Souza" />
        </label>
        <label className="grid gap-1.5 text-[13px]">Dias de acesso
          <input className={campo} style={{ ...estilo, background: "var(--a-input)" }} type="number" min={1} max={3650} value={dias} onChange={(e) => setDias(Number(e.target.value))} />
        </label>
        <button type="submit" disabled={ocupado} className="h-11 cursor-pointer rounded-full bg-[var(--color-brand-cta)] px-5 text-[14.5px] font-medium text-white disabled:opacity-50">
          {ocupado ? "Liberando..." : "Liberar acesso"}
        </button>
        <label className="flex items-center gap-2 text-[13.5px] md:col-span-4" style={{ color: "var(--a-muted)" }}>
          <input type="checkbox" checked={enviarEmail} onChange={(e) => setEnviarEmail(e.target.checked)} />
          Enviar o e-mail de boas-vindas com o link do app
        </label>
      </form>

      {msg ? (
        <p className="mt-4 rounded-xl px-4 py-3 text-[14px]" style={{ background: "var(--a-hover)", color: "var(--a-fg)", borderLeft: `3px solid ${msg.tipo === "ok" ? "#188038" : "#d93025"}` }} role="status">
          {msg.texto}
        </p>
      ) : null}

      {membros.length === 0 ? (
        <div className="admin-panel mt-8 flex flex-col items-center px-6 py-14 text-center">
          <GraduationCap className="h-7 w-7" style={{ color: "var(--a-muted)" }} />
          <h2 className="mt-4 font-display text-[19px] font-semibold">Nenhum membro ainda</h2>
          <p className="mt-2 max-w-[44ch] text-[14.5px]" style={{ color: "var(--a-muted)" }}>Quando alguém comprar, libere o e-mail acima. Depois do InfinitePay, isso passa a ser automático.</p>
        </div>
      ) : (
        <div className="mt-8 flex flex-col gap-3">
          <p className="text-[13.5px]" style={{ color: "var(--a-muted)" }}>{membros.length} {membros.length === 1 ? "membro" : "membros"}</p>
          {membros.map((m) => (
            <article key={m.id} className="admin-panel flex flex-wrap items-start justify-between gap-4 p-5">
              <div className="min-w-0">
                <h2 className="font-display text-[16.5px] font-semibold">{m.nome || m.email}</h2>
                {m.nome ? <p className="text-[13.5px]" style={{ color: "var(--a-muted)" }}>{m.email}</p> : null}
                <p className="mt-2 text-[13.5px]" style={{ color: "var(--a-muted)" }}>
                  {m.status === "ativo" ? `Acesso até ${data(m.acesso_ate)}` : m.status === "bloqueado" ? "Bloqueado" : "Reembolsado"}. {m.dias} de 30 dias feitos. Último acesso: {data(m.ultimo_acesso)}.
                  {m.notaInicial !== null ? ` Nota: ${m.notaInicial}${m.notaFinal !== null ? ` para ${m.notaFinal}` : ""}.` : ""}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 text-[13px]">
                <button className="cursor-pointer rounded-full border px-3.5 py-2" style={estilo} onClick={() => acao(m.id, "boas-vindas")}>Reenviar boas-vindas</button>
                <button className="cursor-pointer rounded-full border px-3.5 py-2" style={estilo} onClick={() => acao(m.id, "renovar", `Somar 1 ano ao acesso de ${m.email}?`)}>Renovar 1 ano</button>
                {m.status === "ativo" ? (
                  <button className="cursor-pointer rounded-full border px-3.5 py-2" style={estilo} onClick={() => acao(m.id, "bloquear", `Bloquear o acesso de ${m.email}? A pessoa não consegue mais entrar.`)}>Bloquear</button>
                ) : (
                  <button className="cursor-pointer rounded-full border px-3.5 py-2" style={estilo} onClick={() => acao(m.id, "reativar")}>Reativar</button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
