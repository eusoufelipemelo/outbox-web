"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PERGUNTAS } from "@/components/gsm/conteudo";
import { ROTA_APP } from "./trilha";

export default function DiagnosticoApp({ tipo, inicial }: { tipo: "inicial" | "final"; inicial?: boolean[] }) {
  const router = useRouter();
  const [resp, setResp] = useState<(boolean | null)[]>(() => inicial ?? PERGUNTAS.map(() => null));
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);
  const completas = resp.every((r) => r !== null);

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    setEnviando(true);
    setErro("");
    try {
      const r = await fetch("/api/gsm/diagnostico", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ tipo, respostas: resp }) });
      if (r.status === 401) {
        window.location.href = `${ROTA_APP}/entrar`;
        return;
      }
      if (!r.ok) throw new Error();
      router.refresh();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setErro("Não salvou. Confira a internet e tente de novo.");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form onSubmit={enviar} className="gsm-am-secao">
      <ol className="gsm-passos">
        {PERGUNTAS.map((p, i) => (
          <li key={p.texto} className="gsm-pergunta">
            <fieldset>
              <legend><span className="gsm-pergunta__n">{i + 1}.</span>{p.texto}</legend>
              <div className="gsm-sim-nao">
                {[true, false].map((v) => (
                  <label key={String(v)}>
                    <input type="radio" name={`p${i}`} checked={resp[i] === v} onChange={() => setResp((a) => a.map((x, j) => (j === i ? v : x)))} />
                    {v ? "Sim" : "Não"}
                  </label>
                ))}
              </div>
            </fieldset>
          </li>
        ))}
      </ol>
      {erro ? <p className="gsm-aviso-erro" role="alert" style={{ marginTop: 12 }}>{erro}</p> : null}
      <p className="gsm-am-mudo" style={{ margin: "16px 0 10px" }}>{resp.filter((r) => r !== null).length} de {PERGUNTAS.length} respondidas</p>
      <button type="submit" className="gsm-am-btn gsm-am-btn--cheio" disabled={!completas || enviando}>
        {enviando ? "Salvando..." : "Ver minha nota"}
      </button>
    </form>
  );
}
