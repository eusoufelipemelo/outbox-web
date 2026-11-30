"use client";

import { useEffect, useState } from "react";
import { BUSCAS } from "./conteudo";

const Lupa = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);

/**
 * A barra de busca da capa: digita uma busca real de negócio local e abre as
 * sugestões, com o trecho que o Google completa marcado. A primeira busca já
 * vem desenhada no HTML (sem pulo de layout); a animação só troca o texto.
 */
export default function BuscaViva() {
  const [i, setI] = useState(0);
  const [n, setN] = useState(BUSCAS[0].digitado.length);
  const [abertas, setAbertas] = useState(true);
  const [ativa, setAtiva] = useState(false);

  // A animação só começa no primeiro gesto da pessoa (rolar, tocar, mover o
  // mouse). Assim a primeira pintura fica parada, que é o que o PageSpeed mede.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const gestos = ["scroll", "pointermove", "pointerdown", "touchstart", "keydown", "wheel"];
    const ligar = () => {
      setAtiva(true);
      gestos.forEach((g) => removeEventListener(g, ligar, true));
    };
    gestos.forEach((g) => addEventListener(g, ligar, { capture: true, passive: true }));
    return () => gestos.forEach((g) => removeEventListener(g, ligar, true));
  }, []);

  useEffect(() => {
    if (!ativa) return;
    let t: ReturnType<typeof setTimeout>;
    let atual = 0;
    let letras = BUSCAS[0].digitado.length;
    const proxima = () => {
      atual = (atual + 1) % BUSCAS.length;
      letras = 0;
      setAbertas(false);
      setI(atual);
      setN(0);
      digita();
    };
    const digita = () => {
      const alvo = BUSCAS[atual].digitado;
      if (letras < alvo.length) {
        letras += 1;
        setN(letras);
        t = setTimeout(digita, 70 + Math.random() * 50);
      } else {
        setAbertas(true);
        t = setTimeout(proxima, 3200);
      }
    };
    t = setTimeout(proxima, 1800);
    return () => clearTimeout(t);
  }, [ativa]);

  const busca = BUSCAS[i];
  const texto = busca.digitado.slice(0, n);

  return (
    <div className="gsm-busca" role="img" aria-label={`Exemplo de busca: ${busca.digitado}, com sugestões como ${busca.sugestoes.join(", ")}`}>
      <div className="gsm-busca__barra" aria-hidden="true">
        <Lupa />
        <span className="gsm-busca__texto">
          {texto}
          <i className={`gsm-busca__cursor${ativa ? " is-ativo" : ""}`} />
        </span>
      </div>
      <ul className={`gsm-busca__lista${abertas ? " is-aberta" : ""}`} aria-hidden="true">
        {busca.sugestoes.map((s) => (
          <li key={s}>
            <Lupa />
            <span>
              {busca.digitado} <mark>{s}</mark>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
