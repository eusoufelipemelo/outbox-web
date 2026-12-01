"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import Copiar from "./Copiar";
import { ROTA_APP } from "./trilha";

type Grupo = { titulo: string; explicacao: string; itens: string[] };

export default function Buscador() {
  const [servico, setServico] = useState("");
  const [cidade, setCidade] = useState("");
  const [grupos, setGrupos] = useState<Grupo[] | null>(null);
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function buscar(e: React.FormEvent) {
    e.preventDefault();
    setErro("");
    setCarregando(true);
    try {
      const r = await fetch(`/api/gsm/buscador?servico=${encodeURIComponent(servico)}&cidade=${encodeURIComponent(cidade)}`);
      if (r.status === 401) {
        window.location.href = `${ROTA_APP}/entrar`;
        return;
      }
      const j = await r.json();
      if (!r.ok) setErro(j.erro ?? "Não deu certo. Tente de novo.");
      else setGrupos(j.grupos);
    } catch {
      setErro("Sem conexão. Confira a internet e tente de novo.");
    } finally {
      setCarregando(false);
    }
  }

  const tudo = grupos?.flatMap((g) => g.itens).join("\n") ?? "";

  return (
    <>
      <form className="gsm-busca-form" onSubmit={buscar}>
        <label className="gsm-campo">
          <span>O que você vende ou faz</span>
          <input value={servico} onChange={(e) => setServico(e.target.value)} placeholder="pizzaria, dentista, eletricista" required maxLength={60} />
        </label>
        <label className="gsm-campo">
          <span>Sua cidade</span>
          <input value={cidade} onChange={(e) => setCidade(e.target.value)} placeholder="Marília" maxLength={60} autoComplete="address-level2" />
        </label>
        <button type="submit" className="gsm-am-btn gsm-am-btn--cheio" disabled={carregando || servico.trim().length < 2}>
          {carregando ? "Pesquisando..." : "Ver o que as pessoas procuram"}
        </button>
      </form>
      {erro ? <p className="gsm-aviso-erro" role="alert" style={{ marginTop: 12 }}>{erro}</p> : null}

      <div aria-live="polite">
        {grupos && grupos.length === 0 ? (
          <p className="gsm-caixa gsm-caixa--porque">O Google não completou nada para essa busca. Tente com uma palavra mais comum, como “pizzaria” em vez de “pizzaria artesanal napolitana”.</p>
        ) : null}
        {grupos?.map((g) => (
          <section key={g.titulo} className="gsm-grupo" aria-label={g.titulo}>
            <h2>{g.titulo}</h2>
            <p>{g.explicacao}</p>
            <ul className="gsm-sugestoes">
              {g.itens.map((s) => (
                <li key={s} className="gsm-sugestao">
                  <Search aria-hidden="true" />
                  <span>{s}</span>
                  <Copiar texto={s} icone rotulo="Copiar" />
                </li>
              ))}
            </ul>
          </section>
        ))}
        {grupos?.length ? (
          <div style={{ marginTop: 20 }}>
            <Copiar texto={tudo} rotulo="Copiar a lista toda" />
            <p className="gsm-am-mudo" style={{ marginTop: 10 }}>As sugestões vêm do próprio Google e mudam com o tempo. Elas mostram o que é buscado, não quantas vezes.</p>
          </div>
        ) : null}
      </div>
    </>
  );
}
