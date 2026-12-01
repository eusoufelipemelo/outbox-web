"use client";

import { useState } from "react";

export default function FormCompra({ teste, preco }: { teste: boolean; preco: string }) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [aceite, setAceite] = useState(false);
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErro("");
    setEnviando(true);
    const website = (e.currentTarget.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";
    try {
      const r = await fetch("/api/gsm/comprar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome, email, telefone, aceite, teste, website }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.url) {
        setErro(j.erro ?? "Não deu certo. Tente de novo.");
        setEnviando(false);
        return;
      }
      window.location.href = j.url;
    } catch {
      setErro("Sem conexão. Confira a internet e tente de novo.");
      setEnviando(false);
    }
  }

  return (
    <form className="gsm-form" onSubmit={enviar} noValidate>
      <div className="gsm-form__campo">
        <label htmlFor="gsm-c-nome">Seu nome</label>
        <input id="gsm-c-nome" autoComplete="name" required value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Ana Souza" />
      </div>
      <div className="gsm-form__campo">
        <label htmlFor="gsm-c-email">Seu e-mail</label>
        <input id="gsm-c-email" type="email" inputMode="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nome@gmail.com" aria-describedby="gsm-c-email-ajuda" />
        <span id="gsm-c-email-ajuda" className="gsm-compra__ajuda">É nele que chega o acesso ao app. Confira se está certo.</span>
      </div>
      <div className="gsm-form__campo">
        <label htmlFor="gsm-c-tel">WhatsApp (opcional)</label>
        <input id="gsm-c-tel" type="tel" inputMode="tel" autoComplete="tel-national" value={telefone} onChange={(e) => setTelefone(e.target.value)} placeholder="(11) 98765-4321" />
      </div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="gsm-isca" aria-hidden="true" />
      <label className="gsm-form__aceite" htmlFor="gsm-c-aceite">
        <input id="gsm-c-aceite" type="checkbox" checked={aceite} onChange={(e) => setAceite(e.target.checked)} />
        <span>
          Li e aceito os <a href="/termos" target="_blank" rel="noopener">termos de uso</a> e a <a href="/privacidade" target="_blank" rel="noopener">política de privacidade</a>.
        </span>
      </label>
      {erro ? <p className="gsm-form__erro" role="alert">{erro}</p> : null}
      <button type="submit" className="gsm-btn gsm-btn--compra" disabled={enviando}>
        {enviando ? "Abrindo o pagamento..." : `Ir para o pagamento de ${preco}`}
      </button>
    </form>
  );
}
