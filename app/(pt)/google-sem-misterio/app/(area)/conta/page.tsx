import type { Metadata } from "next";
import { Award } from "lucide-react";
import Sair from "@/components/gsm/app/Sair";
import { estadoTrilha } from "@/components/gsm/app/trilha";
import { GSM } from "@/components/gsm/conteudo";
import { progressoDoMembro } from "@/lib/gsm/banco";
import { membroAtual } from "@/lib/gsm/sessao";

export const metadata: Metadata = { title: "Conta" };

const data = (iso: string) => new Date(iso).toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "America/Sao_Paulo" });

export default async function Conta() {
  const membro = (await membroAtual())!;
  const progresso = await progressoDoMembro(membro.id);
  const { feitos } = estadoTrilha(progresso);
  const terminou = feitos.size >= 30;
  const fim = progresso.map((p) => p.feito_em).filter(Boolean).sort().at(-1);

  return (
    <>
      <h1 className="gsm-am-titulo">Sua conta</h1>
      <dl className="gsm-conta">
        {membro.nome ? <div><dt>Nome</dt><dd>{membro.nome}</dd></div> : null}
        <div><dt>E-mail de acesso</dt><dd>{membro.email}</dd></div>
        <div><dt>Acesso liberado até</dt><dd>{data(membro.acesso_ate)}</dd></div>
        <div><dt>Progresso</dt><dd>{feitos.size} de 30 dias feitos</dd></div>
      </dl>

      <section className="gsm-am-secao" id="certificado" aria-labelledby="gsm-cert">
        <h2 id="gsm-cert" className="gsm-am-secao__titulo">Certificado</h2>
        {terminou ? (
          <div className="gsm-certificado">
            <Award aria-hidden="true" color="#188038" size={40} />
            <span className="gsm-am-mudo">Certificamos que</span>
            <b>{membro.nome ?? membro.email}</b>
            <p>concluiu os 30 dias do método Google Sem Mistério: SEO + GEO{fim ? `, em ${data(fim)}` : ""}.</p>
            <span className="gsm-am-mudo">OutBox Group</span>
          </div>
        ) : (
          <p className="gsm-am-mudo">O certificado aparece aqui quando os 30 dias estiverem feitos. Faltam {30 - feitos.size}.</p>
        )}
      </section>

      <section className="gsm-am-secao" aria-labelledby="gsm-instalar">
        <h2 id="gsm-instalar" className="gsm-am-secao__titulo">Coloque o app na tela inicial</h2>
        <p className="gsm-am-mudo">Assim ele abre com um toque, como um aplicativo.</p>
        <ol className="gsm-passos-instalar">
          <li>No iPhone, toque no botão de compartilhar do Safari e depois em “Adicionar à Tela de Início”.</li>
          <li>No Android, toque nos três pontinhos do Chrome e depois em “Adicionar à tela inicial”.</li>
        </ol>
      </section>

      <section className="gsm-am-secao" aria-labelledby="gsm-ajuda">
        <h2 id="gsm-ajuda" className="gsm-am-secao__titulo">Precisa de ajuda?</h2>
        <a className="gsm-am-btn gsm-am-btn--claro gsm-am-btn--cheio" href={`https://wa.me/${GSM.whatsapp}?text=${encodeURIComponent("Olá! Sou aluno do Google Sem Mistério e preciso de ajuda.")}`} target="_blank" rel="noopener">
          Falar no WhatsApp
        </a>
      </section>

      <div className="gsm-am-secao"><Sair /></div>
    </>
  );
}
