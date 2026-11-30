import type { ReactNode } from "react";

/* Telas do app Google Sem Mistério, desenhadas em HTML (leves e nítidas em
   qualquer tela). São ilustrações do produto, não fotos da tela real. */

export function Celular({ children, className = "", rotulo }: { children: ReactNode; className?: string; rotulo: string }) {
  return (
    <div className={`gsm-cel ${className}`} role="img" aria-label={rotulo}>
      <div className="gsm-cel__tela" aria-hidden="true">
        <div className="gsm-cel__status">
          <span>9:41</span>
          <span className="gsm-cel__ilha" />
          <span>100%</span>
        </div>
        {children}
      </div>
    </div>
  );
}

const Topo = ({ titulo, sub }: { titulo: string; sub?: string }) => (
  <div className="gsm-app__topo">
    <span className="gsm-app__marca">Google Sem Mistério</span>
    <b>{titulo}</b>
    {sub ? <span className="gsm-app__sub">{sub}</span> : null}
  </div>
);

export function TelaHoje() {
  return (
    <>
      <Topo titulo="Olá, Ana" sub="Padaria Pão da Vila" />
      <div className="gsm-app__progresso">
        <div className="gsm-app__linha">
          <span>Dia 8 de 30</span>
          <span>27%</span>
        </div>
        <div className="gsm-app__barra">
          <i style={{ width: "27%" }} />
        </div>
      </div>
      <div className="gsm-app__pinos">
        {Array.from({ length: 14 }, (_, i) => (
          <span key={i} className={i < 7 ? "is-feito" : i === 7 ? "is-hoje" : ""}>
            {String(i + 1).padStart(2, "0")}
          </span>
        ))}
      </div>
      <div className="gsm-app__cartao gsm-app__cartao--azul">
        <span className="gsm-app__etiqueta">Tarefa de hoje · 15 min</span>
        <b>Descubra o que o Google sugere</b>
        <span className="gsm-app__botao">Começar</span>
      </div>
      <div className="gsm-app__cartao">
        <span className="gsm-app__etiqueta gsm-app__etiqueta--verde">Sua nota</span>
        <b>
          62 <small>de 100</small>
        </b>
        <span className="gsm-app__mini">+24 desde o dia 1</span>
      </div>
    </>
  );
}

export function TelaTarefa() {
  const passos = [
    ["Abra o Google sem fazer login", true],
    ["Digite “pão de queijo em Ourinhos”", true],
    ["Anote as 5 sugestões que aparecerem", true],
    ["Repita com outro produto que você vende", false],
  ] as const;
  return (
    <>
      <Topo titulo="Dia 08" sub="Descubra o que o Google sugere" />
      <div className="gsm-app__passos">
        {passos.map(([p, feito]) => (
          <div key={p} className={`gsm-app__passo${feito ? " is-feito" : ""}`}>
            <i />
            <span>{p}</span>
          </div>
        ))}
      </div>
      <div className="gsm-app__dica">
        <b>Por que isso importa</b>
        <span>As sugestões mostram as palavras exatas que o seu cliente usa.</span>
      </div>
      <span className="gsm-app__botao gsm-app__botao--cheio">Marcar como feito</span>
    </>
  );
}

export function TelaBuscador() {
  const itens = [
    ["pizzaria perto de mim", 96],
    ["pizzaria delivery", 78],
    ["pizzaria aberta agora", 64],
    ["rodízio de pizza", 41],
    ["pizza de calabresa", 30],
  ] as const;
  return (
    <>
      <Topo titulo="Buscador de demanda" />
      <div className="gsm-app__campos">
        <span className="gsm-app__campo">pizzaria</span>
        <span className="gsm-app__campo">Marília, SP</span>
      </div>
      <p className="gsm-app__rotulo">O que as pessoas procuram</p>
      <div className="gsm-app__lista">
        {itens.map(([t, v]) => (
          <div key={t} className="gsm-app__item">
            <span>{t}</span>
            <i>
              <b style={{ width: `${v}%` }} />
            </i>
          </div>
        ))}
      </div>
      <span className="gsm-app__botao gsm-app__botao--cheio">Usar como tema do mês</span>
    </>
  );
}

export function TelaNota() {
  const itens = [
    ["Perfil verificado", true],
    ["Fotos reais (12)", true],
    ["Descrição com palavras de busca", true],
    ["Avaliações respondidas", true],
    ["Posts no perfil", false],
  ] as const;
  return (
    <>
      <Topo titulo="Seu diagnóstico" sub="Dia 1 → Dia 30" />
      <div className="gsm-app__notas">
        <div>
          <span>Dia 1</span>
          <b className="gsm-app__nota-antes">38</b>
        </div>
        <span className="gsm-app__seta">→</span>
        <div>
          <span>Dia 30</span>
          <b className="gsm-app__nota-depois">86</b>
        </div>
      </div>
      <div className="gsm-app__checks">
        {itens.map(([t, ok]) => (
          <div key={t} className={ok ? "is-ok" : ""}>
            <i />
            <span>{t}</span>
          </div>
        ))}
      </div>
    </>
  );
}

/** Antes e depois de um perfil local (exemplo ilustrativo). */
export function AntesDepois() {
  return (
    <div className="gsm-ad">
      <figure className="gsm-ad__card">
        <figcaption className="gsm-ad__rotulo">Antes do método</figcaption>
        <div className="gsm-perfil">
          <div className="gsm-perfil__fotos gsm-perfil__fotos--vazio" aria-hidden="true">
            <span>Sem fotos</span>
          </div>
          <b className="gsm-perfil__nome">Padaria Pão da Vila</b>
          <span className="gsm-perfil__nota">
            3,7 <span className="gsm-perfil__estrelas" aria-hidden="true">★★★★☆</span> (3)
          </span>
          <span className="gsm-perfil__info">Padaria · Horário não informado</span>
          <span className="gsm-perfil__falta">Sem descrição</span>
          <span className="gsm-perfil__falta">Nenhuma novidade publicada</span>
        </div>
      </figure>
      <figure className="gsm-ad__card gsm-ad__card--depois">
        <figcaption className="gsm-ad__rotulo gsm-ad__rotulo--depois">Depois de 30 dias</figcaption>
        <div className="gsm-perfil">
          <div className="gsm-perfil__fotos" aria-hidden="true">
            <i className="gsm-perfil__foto gsm-perfil__foto--1" />
            <i className="gsm-perfil__foto gsm-perfil__foto--2" />
            <i className="gsm-perfil__foto gsm-perfil__foto--3" />
          </div>
          <b className="gsm-perfil__nome">Padaria Pão da Vila</b>
          <span className="gsm-perfil__nota">
            4,9 <span className="gsm-perfil__estrelas" aria-hidden="true">★★★★★</span> (128)
          </span>
          <span className="gsm-perfil__info">
            Padaria artesanal · <b>Aberto agora</b> · fecha às 20h
          </span>
          <span className="gsm-perfil__post">Novidade: pão de fermentação natural toda sexta</span>
          <div className="gsm-perfil__acoes" aria-hidden="true">
            <span>Rotas</span>
            <span>Ligar</span>
            <span>WhatsApp</span>
          </div>
        </div>
      </figure>
    </div>
  );
}

/** Selo de garantia de 7 dias. */
export function SeloGarantia({ tamanho = 132 }: { tamanho?: number }) {
  return (
    <svg className="gsm-selo" width={tamanho} height={tamanho} viewBox="0 0 132 132" role="img" aria-label="Garantia de 7 dias: seu dinheiro de volta">
      <circle cx="66" cy="66" r="62" fill="#fff" />
      <circle cx="66" cy="66" r="58" fill="none" stroke="#1a73e8" strokeWidth="6" strokeDasharray="91 273" strokeDashoffset="0" />
      <circle cx="66" cy="66" r="58" fill="none" stroke="#d93025" strokeWidth="6" strokeDasharray="91 273" strokeDashoffset="-91" />
      <circle cx="66" cy="66" r="58" fill="none" stroke="#f9ab00" strokeWidth="6" strokeDasharray="91 273" strokeDashoffset="-182" />
      <circle cx="66" cy="66" r="58" fill="none" stroke="#188038" strokeWidth="6" strokeDasharray="91 273" strokeDashoffset="-273" />
      <text x="66" y="62" textAnchor="middle" className="gsm-selo__num">7</text>
      <text x="66" y="80" textAnchor="middle" className="gsm-selo__txt">dias de</text>
      <text x="66" y="95" textAnchor="middle" className="gsm-selo__txt">garantia</text>
    </svg>
  );
}
