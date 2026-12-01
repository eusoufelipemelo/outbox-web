import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import Tarefa from "@/components/gsm/app/Tarefa";
import Copiar from "@/components/gsm/app/Copiar";
import OfertaSite, { DIAS_COM_SITE } from "@/components/gsm/app/OfertaSite";
import { DIAS, ROTA_APP, classeSemana, semanaDoDia } from "@/components/gsm/app/trilha";
import { FERRAMENTAS } from "@/components/gsm/app/ferramentas";
import { SEMANAS } from "@/components/gsm/conteudo";
import { progressoDoMembro } from "@/lib/gsm/banco";
import { membroAtual } from "@/lib/gsm/sessao";

type Props = { params: Promise<{ n: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { n } = await params;
  const d = DIAS.find((x) => x.n === Number(n));
  return { title: d ? `Dia ${d.n}: ${d.titulo}` : "Dia" };
}

export default async function PaginaDia({ params }: Props) {
  const { n } = await params;
  const dia = DIAS.find((d) => d.n === Number(n));
  if (!dia) notFound();
  const membro = (await membroAtual())!;
  const progresso = (await progressoDoMembro(membro.id)).find((p) => p.dia === dia.n);
  const s = semanaDoDia(dia.n);
  const ferramenta = dia.ferramenta ? FERRAMENTAS.find((f) => f.id === dia.ferramenta) : null;

  return (
    <article className={classeSemana(dia.n)}>
      <Link href={`${ROTA_APP}/trilha`} className="gsm-am-voltar"><ChevronLeft aria-hidden="true" />Trilha</Link>
      <header className="gsm-dia__cabeca">
        <div className="gsm-dia__etiquetas">
          <span className="gsm-etq gsm-etq--semana">Dia {dia.n} de 30</span>
          <span className="gsm-etq">Semana {s + 1}: {SEMANAS[s].titulo}</span>
          <span className="gsm-etq">{dia.minutos} min</span>
        </div>
        <h1 className="gsm-am-titulo">{dia.titulo}</h1>
        <p className="gsm-dia__resumo">{dia.resumo}</p>
      </header>

      <div className="gsm-caixa gsm-caixa--porque">
        <b>Por que isso importa</b>
        <p>{dia.porque}</p>
      </div>

      <Tarefa
        dia={dia.n}
        passos={dia.passos}
        anotacao={dia.anotacao ?? null}
        inicial={{ passos: progresso?.passos ?? [], anotacao: progresso?.anotacao ?? "", feito: !!progresso?.feito_em }}
        proximo={dia.n < 30 ? dia.n + 1 : null}
        ferramenta={ferramenta ? { href: `${ROTA_APP}/${ferramenta.rota}`, rotulo: ferramenta.acao } : null}
        extras={
          <>
            {dia.modelo ? (
              <section className="gsm-am-secao" aria-label={dia.modelo.titulo}>
                <div className="gsm-modelo">
                  <div className="gsm-modelo__cabeca">
                    <b>{dia.modelo.titulo}</b>
                    <Copiar texto={dia.modelo.texto} />
                  </div>
                  <pre>{dia.modelo.texto}</pre>
                </div>
              </section>
            ) : null}
            {dia.links?.length ? (
              <section className="gsm-am-secao" aria-labelledby="gsm-links">
                <h2 id="gsm-links" className="gsm-am-secao__titulo">Links úteis</h2>
                <div className="gsm-links">
                  {dia.links.map((l) => (
                    <a key={l.url} href={l.url} target="_blank" rel="noopener">
                      {l.rotulo}
                      <ExternalLink aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </section>
            ) : null}
            {DIAS_COM_SITE.includes(dia.n) ? <OfertaSite /> : null}
            {dia.cuidado ? (
              <div className="gsm-caixa gsm-caixa--cuidado">
                <b>Cuidado</b>
                <p>{dia.cuidado}</p>
              </div>
            ) : null}
          </>
        }
      />

      <nav className="gsm-dia__navega" aria-label="Outros dias">
        {dia.n > 1 ? (
          <Link href={`${ROTA_APP}/dia/${dia.n - 1}`} className="gsm-am-voltar"><ChevronLeft aria-hidden="true" />Dia {dia.n - 1}</Link>
        ) : <span />}
        {dia.n < 30 ? (
          <Link href={`${ROTA_APP}/dia/${dia.n + 1}`} className="gsm-am-voltar">Dia {dia.n + 1}<ChevronRight aria-hidden="true" /></Link>
        ) : null}
      </nav>
    </article>
  );
}
