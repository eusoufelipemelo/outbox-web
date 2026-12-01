"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

/** Copia um texto. Os [campos entre colchetes] vão juntos, para a pessoa trocar. */
export default function Copiar({ texto, rotulo = "Copiar", icone = false }: { texto: string; rotulo?: string; icone?: boolean }) {
  const [ok, setOk] = useState(false);
  async function copiar() {
    try {
      await navigator.clipboard.writeText(texto);
    } catch {
      const t = document.createElement("textarea");
      t.value = texto;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    setOk(true);
    setTimeout(() => setOk(false), 2000);
  }
  return (
    <button type="button" onClick={copiar} className={`gsm-copiar${ok ? " is-ok" : ""}${icone ? " gsm-copiar--icone" : ""}`} aria-label={icone ? `${rotulo}: ${texto}` : undefined}>
      {ok ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
      {icone ? null : ok ? "Copiado" : rotulo}
      <span className="gsm-sr" aria-live="polite">{ok ? "Copiado" : ""}</span>
    </button>
  );
}
