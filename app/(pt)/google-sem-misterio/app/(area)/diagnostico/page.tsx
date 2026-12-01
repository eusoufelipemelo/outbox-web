import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import DiagnosticoApp from "@/components/gsm/app/DiagnosticoApp";
import { ROTA_APP, estadoTrilha } from "@/components/gsm/app/trilha";
import { PERGUNTAS } from "@/components/gsm/conteudo";
import { progressoDoMembro } from "@/lib/gsm/banco";
import { membroAtual } from "@/lib/gsm/sessao";

export const metadata: Metadata = { title: "Diagnóstico" };

type Props = { searchParams: Promise<{ refazer?: string }> };

export default async function PaginaDiagnostico({ searchParams }: Props) {
  const { refazer } = await searchParams;
  const membro = (await membroAtual())!;
  const { atual } = estadoTrilha(await progressoDoMembro(membro.id));
  const { inicial, final } = membro.diagnostico;
  // Dia 1: diagnóstico inicial. A partir do dia 28 (ou ao pedir), o final.
  const tipo: "inicial" | "final" = !inicial ? "inicial" : "final";
  const mostrarForm = !inicial || refazer === "1" || (atual >= 28 && !final);
  const ultimo = final ?? inicial;
  const faltas = ultimo ? PERGUNTAS.filter((_, i) => !ultimo.respostas[i]) : [];

  return (
    <>
      <Link href={`${ROTA_APP}/ferramentas`} className="gsm-am-voltar"><ChevronLeft aria-hidden="true" />Ferramentas</Link>
      <h1 className="gsm-am-titulo">Diagnóstico de 0 a 100</h1>
      <p className="gsm-am-sub">10 perguntas de sim ou não. Cada sim vale 10 pontos. Você faz no dia 1 e de novo no fim da trilha.</p>

      {inicial ? (
        <div className="gsm-nota-final" role="status">
          <div className="gsm-compara">
            <span>Dia 1<br /><b>{inicial.nota}</b></span>
            {final ? <><span aria-hidden="true">→</span><span>Agora<br /><b style={{ color: "#188038" }}>{final.nota}</b></span></> : null}
          </div>
          <p>{final ? (final.nota > inicial.nota ? `Você subiu ${final.nota - inicial.nota} pontos.` : "Sua nota se manteve. Revise os pontos abaixo.") : "Sua nota de partida. No dia 28 você refaz e compara."}</p>
        </div>
      ) : null}

      {ultimo && faltas.length && !mostrarForm ? (
        <section className="gsm-am-secao" aria-labelledby="gsm-faltas">
          <h2 id="gsm-faltas" className="gsm-am-secao__titulo">O que ainda falta</h2>
          <ul className="gsm-passos">
            {faltas.map((p) => (
              <li key={p.texto} className="gsm-pergunta">{p.texto}<span className="gsm-passo__detalhe">{p.dica}</span></li>
            ))}
          </ul>
        </section>
      ) : null}

      {mostrarForm ? (
        <DiagnosticoApp tipo={tipo} />
      ) : (
        <Link href={`${ROTA_APP}/diagnostico?refazer=1`} className="gsm-am-btn gsm-am-btn--claro gsm-am-btn--cheio" style={{ marginTop: 24 }}>
          Refazer o diagnóstico
        </Link>
      )}
    </>
  );
}
