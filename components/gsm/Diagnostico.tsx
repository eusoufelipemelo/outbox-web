"use client";

import { useState } from "react";
import { evento } from "@/lib/rastreio";
import { PERGUNTAS } from "./conteudo";

type Resposta = "sim" | "nao";

const FAIXAS = [
  { ate: 39, titulo: "O Google quase não te encontra", texto: "A boa notícia: quase tudo o que falta se resolve na primeira semana do método." },
  { ate: 69, titulo: "O Google te encontra, mas pouco", texto: "A base existe. Faltam os ajustes que fazem o Google e as IAs escolherem você." },
  { ate: 89, titulo: "Você está no caminho certo", texto: "Seu negócio já aparece. O método ajuda a sair na frente dos concorrentes da sua cidade." },
  { ate: 100, titulo: "Seu negócio está bem encontrado", texto: "Agora o desafio é manter. A rotina de 30 minutos por semana segura essa nota." },
];

export default function Diagnostico() {
  const [respostas, setRespostas] = useState<(Resposta | null)[]>(() => PERGUNTAS.map(() => null));
  const [nota, setNota] = useState<number | null>(null);

  const respondidas = respostas.filter(Boolean).length;
  const completo = respondidas === PERGUNTAS.length;

  function responder(idx: number, r: Resposta) {
    setRespostas((atual) => atual.map((v, i) => (i === idx ? r : v)));
    setNota(null);
  }

  function calcular() {
    const valor = respostas.filter((r) => r === "sim").length * 10;
    setNota(valor);
    try {
      sessionStorage.setItem("gsm-nota", String(valor));
    } catch {}
    evento("diagnostico_concluido", { nota: valor });
    requestAnimationFrame(() => document.getElementById("gsm-resultado")?.focus());
  }

  const faixa = nota === null ? null : FAIXAS.find((f) => nota <= f.ate)!;
  const dicas = PERGUNTAS.filter((_, i) => respostas[i] === "nao").slice(0, 3);

  return (
    <div className="gsm-diag">
      <ol className="gsm-diag__lista">
        {PERGUNTAS.map((p, i) => (
          <li key={p.texto} className="gsm-diag__item">
            <fieldset>
              <legend>
                <span className="gsm-diag__num">{String(i + 1).padStart(2, "0")}</span>
                {p.texto}
              </legend>
              <div className="gsm-diag__opcoes">
                {(["sim", "nao"] as const).map((r) => (
                  <label key={r} className={`gsm-opcao${respostas[i] === r ? " is-marcada" : ""}`}>
                    <input
                      type="radio"
                      name={`gsm-p${i}`}
                      value={r}
                      checked={respostas[i] === r}
                      onChange={() => responder(i, r)}
                    />
                    {r === "sim" ? "Sim" : "Não"}
                  </label>
                ))}
              </div>
            </fieldset>
          </li>
        ))}
      </ol>

      <div className="gsm-diag__rodape">
        <p className="gsm-diag__progresso" aria-live="polite">
          {respondidas} de {PERGUNTAS.length} respondidas
        </p>
        <button type="button" className="gsm-btn gsm-btn--primary" disabled={!completo} onClick={calcular}>
          Ver minha nota
        </button>
      </div>

      {nota !== null && faixa ? (
        <div id="gsm-resultado" className="gsm-resultado" tabIndex={-1} aria-live="polite">
          <div className="gsm-nota">
            <svg viewBox="0 0 180 110" role="img" aria-label={`Sua nota: ${nota} de 100`}>
              <path className="gsm-nota__trilho" d="M 20 95 A 70 70 0 0 1 160 95" />
              <path
                className={`gsm-nota__valor${nota >= 80 ? " is-boa" : ""}`}
                d="M 20 95 A 70 70 0 0 1 160 95"
                pathLength={100}
                strokeDasharray={`${Math.max(nota, 1)} 100`}
              />
              <text className="gsm-nota__num" x="90" y="88" textAnchor="middle">
                {nota}
              </text>
              <text className="gsm-nota__de" x="90" y="106" textAnchor="middle">
                de 100
              </text>
            </svg>
            <div>
              <h3>{faixa.titulo}</h3>
              <p>{faixa.texto}</p>
            </div>
          </div>
          {dicas.length ? (
            <>
              <p className="gsm-resultado__titulo">Por onde começar</p>
              <ul className="gsm-resultado__dicas">
                {dicas.map((d) => (
                  <li key={d.texto}>{d.dica}</li>
                ))}
              </ul>
            </>
          ) : null}
          <a className="gsm-btn gsm-btn--primary" href="#oferta">
            Entrar na lista da pré-venda
          </a>
        </div>
      ) : null}
    </div>
  );
}
