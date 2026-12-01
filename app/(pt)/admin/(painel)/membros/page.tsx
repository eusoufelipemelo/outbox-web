import MembrosGSM from "@/components/admin/MembrosGSM";
import { diasFeitosPorMembro, listarMembros, listarPedidos, type Membro, type Pedido } from "@/lib/gsm/banco";

export const dynamic = "force-dynamic";

export default async function MembrosPage() {
  let membros: Membro[] = [];
  let feitos: Record<string, number> = {};
  let pedidos: Pedido[] = [];
  let erro: string | null = null;
  try {
    [membros, feitos] = await Promise.all([listarMembros(), diasFeitosPorMembro()]);
    pedidos = await listarPedidos(50).catch(() => []);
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

      <section className="mt-12">
        <h2 className="font-display text-[20px] font-semibold">Pedidos do checkout</h2>
        <p className="mt-1 text-[14px]" style={{ color: "var(--a-muted)" }}>Quem abriu o pagamento na InfinitePay. Os pagos já recebem o acesso sozinhos.</p>
        {pedidos.length === 0 ? (
          <p className="admin-panel mt-4 p-5 text-[14px]" style={{ color: "var(--a-muted)" }}>Nenhum pedido ainda.</p>
        ) : (
          <div className="mt-4 flex flex-col gap-2">
            {pedidos.map((p) => (
              <div key={p.id} className="admin-panel flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 text-[14px]">
                <span className="min-w-0">
                  <b className="font-semibold">{p.nome}</b> <span style={{ color: "var(--a-muted)" }}>{p.email}{p.telefone ? `, ${p.telefone}` : ""}</span>
                </span>
                <span style={{ color: "var(--a-muted)" }}>
                  {(p.valor_centavos / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                  {p.teste ? " (teste)" : ""}, {new Date(p.criado_em).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo", dateStyle: "short", timeStyle: "short" })}
                </span>
                <span className="rounded-full px-3 py-1 text-[12.5px] font-semibold" style={{ background: p.status === "pago" ? "rgba(24,128,56,0.15)" : "var(--a-hover)", color: p.status === "pago" ? "#34a853" : "var(--a-muted)" }}>
                  {p.status === "pago" ? `Pago${p.capture_method === "pix" ? " no Pix" : p.capture_method ? " no cartão" : ""}` : p.status === "aguardando" ? "Aguardando pagamento" : p.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
