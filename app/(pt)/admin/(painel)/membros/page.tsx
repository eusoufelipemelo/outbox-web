import MembrosGSM from "@/components/admin/MembrosGSM";
import { diasFeitosPorMembro, listarMembros, type Membro } from "@/lib/gsm/banco";

export const dynamic = "force-dynamic";

export default async function MembrosPage() {
  let membros: Membro[] = [];
  let feitos: Record<string, number> = {};
  let erro: string | null = null;
  try {
    [membros, feitos] = await Promise.all([listarMembros(), diasFeitosPorMembro()]);
  } catch {
    erro = "Não foi possível ler os membros. As tabelas do Google Sem Mistério (supabase/gsm.sql) já foram criadas?";
  }

  return (
    <div>
      <header>
        <h1 className="font-display text-[28px] font-semibold">Membros do Google Sem Mistério</h1>
        <p className="mt-1.5 text-[14.5px]" style={{ color: "var(--a-muted)" }}>
          Quem tem acesso ao app. Libere um e-mail depois do pagamento: a pessoa recebe o e-mail de boas-vindas e entra com um código, sem senha.
        </p>
      </header>
      {erro ? (
        <div className="mt-6 rounded-xl border px-4 py-3.5 text-[13.5px]" style={{ borderColor: "rgba(251,191,36,0.3)", background: "rgba(251,191,36,0.08)", color: "#fcd34d" }}>
          {erro}
        </div>
      ) : null}
      <MembrosGSM
        membros={membros.map((m) => ({
          id: m.id,
          email: m.email,
          nome: m.nome,
          status: m.status,
          acesso_ate: m.acesso_ate,
          criado_em: m.criado_em,
          ultimo_acesso: m.ultimo_acesso,
          dias: feitos[m.id] ?? 0,
          notaInicial: m.diagnostico?.inicial?.nota ?? null,
          notaFinal: m.diagnostico?.final?.nota ?? null,
        }))}
      />
    </div>
  );
}
