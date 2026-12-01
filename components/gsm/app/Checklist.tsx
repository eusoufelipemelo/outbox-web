"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import type { ItemChecklist } from "./conteudo/tipos";

export default function Checklist({ itens, inicial, antesDoSite }: { itens: ItemChecklist[]; inicial: number[]; antesDoSite?: ReactNode }) {
  const [feitos, setFeitos] = useState<number[]>(inicial);
  const [erro, setErro] = useState("");
  const grupos = [...new Set(itens.map((i) => i.grupo))];
  const pct = Math.round((feitos.length / itens.length) * 100);

  async function alternar(i: number) {
    const novo = feitos.includes(i) ? feitos.filter((x) => x !== i) : [...feitos, i];
    setFeitos(novo);
    setErro("");
    const r = await fetch("/api/gsm/extras", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ chave: "checklist", itens: novo }) }).catch(() => null);
    if (!r?.ok) setErro("Não salvou. Confira a internet e toque de novo.");
  }

  return (
    <>
      <div className="gsm-medidor" aria-live="polite">
        <div className="gsm-medidor__linha"><span>{feitos.length} de {itens.length} critérios</span><span>{pct}%</span></div>
        <div className="gsm-medidor__barra"><i style={{ width: `${pct}%` }} /></div>
      </div>
      {erro ? <p className="gsm-aviso-erro" role="alert" style={{ marginTop: 12 }}>{erro}</p> : null}
      {grupos.map((g) => {
        const doGrupo = itens.map((it, i) => ({ it, i })).filter(({ it }) => it.grupo === g);
        return (
          <section key={g} className="gsm-check-grupo" aria-label={g}>
            {/^site/i.test(g) ? antesDoSite : null}
            <h2>{g}<span>{doGrupo.filter(({ i }) => feitos.includes(i)).length} de {doGrupo.length}</span></h2>
            <ul className="gsm-check-lista">
              {doGrupo.map(({ it, i }) => {
                const ok = feitos.includes(i);
                return (
                  <li key={i}>
                    <label className={`gsm-passo${ok ? " is-feito" : ""}`}>
                      <input type="checkbox" checked={ok} onChange={() => alternar(i)} />
                      <span className="gsm-passo__texto">
                        <span>{it.texto}</span>
                        <span className="gsm-passo__detalhe">{it.como}</span>
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </>
  );
}
