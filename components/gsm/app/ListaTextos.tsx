"use client";

import { useMemo, useState } from "react";
import { ChevronDown } from "lucide-react";
import Copiar from "./Copiar";

export type ItemTexto = { id: number; grupo: string; rotulo: string; titulo: string; uso?: string; texto: string; nota?: string };

/** Lista de textos prontos (posts, comandos, roteiros) com filtro e botão de copiar. */
export default function ListaTextos({
  itens,
  todosRotulo = "Todos",
  marcaveis,
  inicialAberto,
  filtroInicial = null,
}: {
  itens: ItemTexto[];
  todosRotulo?: string;
  /** Quando existe, cada item ganha "Marcar como usado" (salvo na conta). */
  marcaveis?: { chave: "posts"; inicial: number[] };
  inicialAberto?: number;
  filtroInicial?: string | null;
}) {
  const grupos = useMemo(() => [...new Set(itens.map((i) => i.grupo))], [itens]);
  const [filtro, setFiltro] = useState<string | null>(filtroInicial);
  const [usados, setUsados] = useState<number[]>(marcaveis?.inicial ?? []);
  const [erro, setErro] = useState("");
  const visiveis = filtro ? itens.filter((i) => i.grupo === filtro) : itens;

  async function alternar(id: number) {
    const novo = usados.includes(id) ? usados.filter((x) => x !== id) : [...usados, id];
    setUsados(novo);
    setErro("");
    const r = await fetch("/api/gsm/extras", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ chave: marcaveis!.chave, itens: novo }) }).catch(() => null);
    if (!r?.ok) setErro("Não salvou. Confira a internet e toque de novo.");
  }

  return (
    <>
      {grupos.length > 1 ? (
        <div className="gsm-filtros" role="group" aria-label="Filtrar">
          <button type="button" className="gsm-filtro" aria-pressed={filtro === null} onClick={() => setFiltro(null)}>{todosRotulo}</button>
          {grupos.map((g) => (
            <button key={g} type="button" className="gsm-filtro" aria-pressed={filtro === g} onClick={() => setFiltro(g)}>{g}</button>
          ))}
        </div>
      ) : null}
      {erro ? <p className="gsm-aviso-erro" role="alert" style={{ marginTop: 12 }}>{erro}</p> : null}
      <div className="gsm-itens">
        {visiveis.map((i) => {
          const usado = usados.includes(i.id);
          return (
            <details key={i.id} className={`gsm-item${usado ? " is-usado" : ""}`} open={i.id === inicialAberto}>
              <summary>
                <span>
                  <span className="gsm-item__rotulo">{i.rotulo}{usado ? ", já usado" : ""}</span>
                  <span className="gsm-item__titulo">{i.titulo}</span>
                  {i.uso ? <span className="gsm-item__uso">{i.uso}</span> : null}
                </span>
                <ChevronDown aria-hidden="true" />
              </summary>
              <div className="gsm-item__corpo">
                <pre className="gsm-item__texto">{i.texto}</pre>
                {i.nota ? <p className="gsm-item__nota">{i.nota}</p> : null}
                <div className="gsm-item__acoes">
                  <Copiar texto={i.texto} />
                  {marcaveis ? (
                    <button type="button" className="gsm-copiar" onClick={() => alternar(i.id)} aria-pressed={usado}>
                      {usado ? "Desmarcar" : "Marcar como usado"}
                    </button>
                  ) : null}
                </div>
              </div>
            </details>
          );
        })}
      </div>
    </>
  );
}
