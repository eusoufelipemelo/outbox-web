import Link from "next/link";
import { Award, ListChecks, Megaphone, Search, Sparkles } from "lucide-react";
import Anel from "@/components/gsm/app/Anel";
import { DIAS, ROTA_APP, classeSemana, estadoTrilha, primeiroNome, semanaDoDia } from "@/components/gsm/app/trilha";
import { SEMANAS } from "@/components/gsm/conteudo";
import { progressoDoMembro } from "@/lib/gsm/banco";
import { membroAtual } from "@/lib/gsm/sessao";

export default async function Hoje() {
  const membro = (await membroAtual())!;
  const { feitos, atual } = estadoTrilha(await progressoDoMembro(membro.id));
  const dia = DIAS.find((d) => d.n === atual);
  const nome = primeiroNome(membro.nome);
  const semana = SEMANAS[semanaDoDia(Math.min(atual, 30))];

  return (
    <>
      <h1 className="gsm-am-titulo gsm-hoje__ola">{nome ? `Olá, ${nome}` : "Olá"}</h1>
      <p className="gsm-am-sub">
        {feitos.size === 0 ? "Seu primeiro passo leva poucos minutos." : atual > 30 ? "Você completou a trilha." : "Bom ver você de volta."}
      </p>

      <div className={`gsm-painel ${classeSemana(Math.min(atual, 30))}`}>
        <Anel feitos={feitos} atual={atual} tamanho={112} />
        <div className="gsm-painel__texto">
          <span className="gsm-painel__semana">Semana {semanaDoDia(Math.min(atual, 30)) + 1}: {semana.titulo}</span>
          <b>{atual > 30 ? "30 de 30 dias feitos" : `Você está no dia ${atual}`}</b>
          <span>{semana.objetivo}</span>
        </div>
      </div>

      {dia ? (
        <section className="gsm-tarefa-hoje" aria-labelledby="gsm-tarefa-hoje">
          <span className="gsm-tarefa-hoje__meta">Tarefa de hoje, {dia.minutos} min</span>
          <h2 id="gsm-tarefa-hoje">{dia.titulo}</h2>
          <p>{dia.resumo}</p>
          <Link href={`${ROTA_APP}/dia/${dia.n}`} className="gsm-am-btn gsm-am-btn--cheio">
            {feitos.size === 0 ? "Começar o dia 1" : `Abrir o dia ${dia.n}`}
          </Link>
        </section>
      ) : (
        <section className="gsm-fim" aria-labelledby="gsm-fim">
          <Award aria-hidden="true" color="#188038" />
          <h2 id="gsm-fim">Trilha concluída</h2>
          <p>Agora é manter a rotina de 30 minutos por semana. O seu certificado está na sua conta.</p>
          <Link href={`${ROTA_APP}/conta#certificado`} className="gsm-am-btn gsm-am-btn--verde gsm-am-btn--cheio">
            Ver meu certificado
          </Link>
        </section>
      )}

      <section className="gsm-am-secao" aria-labelledby="gsm-atalhos">
        <h2 id="gsm-atalhos" className="gsm-am-secao__titulo">Atalhos</h2>
        <div className="gsm-atalhos">
          <Link href={`${ROTA_APP}/ferramentas/buscador`} className="gsm-atalho"><Search aria-hidden="true" /><b>O que a sua cidade procura</b></Link>
          <Link href={`${ROTA_APP}/ferramentas/posts`} className="gsm-atalho"><Megaphone aria-hidden="true" /><b>Post da semana</b></Link>
          <Link href={`${ROTA_APP}/ferramentas/comandos`} className="gsm-atalho"><Sparkles aria-hidden="true" /><b>Comandos de IA</b></Link>
          <Link href={`${ROTA_APP}/ferramentas/checklist`} className="gsm-atalho"><ListChecks aria-hidden="true" /><b>Checklist nota 100</b></Link>
        </div>
      </section>
    </>
  );
}
