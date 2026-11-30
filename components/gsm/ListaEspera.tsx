"use client";

import { useState, type FormEvent } from "react";
import { evento, obterOrigem } from "@/lib/rastreio";

/**
 * Lista da pré-venda do Google Sem Mistério: nome, WhatsApp e e-mail.
 * O lead vai para a tabela "leads" (jornada google-sem-misterio) e para o
 * e-mail do Felipe, junto com a nota do diagnóstico, se a pessoa fez.
 */
export default function ListaEspera() {
  const [estado, setEstado] = useState<"livre" | "enviando" | "feito">("livre");
  const [erro, setErro] = useState("");

  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const d = new FormData(form);
    const v = (k: string) => String(d.get(k) ?? "").trim();
    let nota = "";
    try {
      nota = sessionStorage.getItem("gsm-nota") ?? "";
    } catch {}
    setEstado("enviando");
    setErro("");
    try {
      const res = await fetch("/api/contato", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jornada: "google-sem-misterio",
          nome: v("nome"),
          telefone: v("telefone"),
          email: v("email"),
          servico: "Google Sem Mistério (pré-venda)",
          campos: nota ? { "Nota no diagnóstico": `${nota} de 100` } : {},
          consentimento: d.get("consentimento") === "sim",
          novidades: false,
          visita: obterOrigem(),
          pagina: "/google-sem-misterio",
          website: v("website"),
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json?.error ?? "Não foi possível enviar agora. Tente de novo em instantes.");
      evento("generate_lead", { jornada: "google-sem-misterio" });
      setEstado("feito");
    } catch (err) {
      setErro(err instanceof Error ? err.message : "Não foi possível enviar agora. Tente de novo em instantes.");
      setEstado("livre");
    }
  }

  if (estado === "feito") {
    return (
      <div className="gsm-feito" role="status">
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <path d="m8 12 3 3 5-6" />
        </svg>
        <div>
          <p className="gsm-feito__titulo">Você está na lista</p>
          <p>Quando a pré-venda abrir, você recebe o link no WhatsApp e no e-mail antes de todo mundo.</p>
        </div>
      </div>
    );
  }

  return (
    <form className="gsm-form" onSubmit={enviar} noValidate>
      <div className="gsm-form__campo">
        <label htmlFor="gsm-nome">Nome</label>
        <input id="gsm-nome" name="nome" required autoComplete="name" maxLength={160} />
      </div>
      <div className="gsm-form__campo">
        <label htmlFor="gsm-telefone">WhatsApp</label>
        <input id="gsm-telefone" name="telefone" type="tel" inputMode="tel" required autoComplete="tel" placeholder="(00) 00000-0000" maxLength={40} />
      </div>
      <div className="gsm-form__campo">
        <label htmlFor="gsm-email">E-mail</label>
        <input id="gsm-email" name="email" type="email" required autoComplete="email" maxLength={160} />
      </div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="gsm-isca" aria-hidden="true" />
      <label className="gsm-form__aceite" htmlFor="gsm-consentimento">
        <input id="gsm-consentimento" type="checkbox" name="consentimento" value="sim" required />
        <span>
          Concordo que a OutBox use estes dados para avisar da pré-venda e falar comigo, conforme a{" "}
          <a href="/privacidade" target="_blank" rel="noopener">
            Política de Privacidade
          </a>
          .
        </span>
      </label>
      <button type="submit" className="gsm-btn gsm-btn--primary gsm-btn--cheio" disabled={estado === "enviando"}>
        {estado === "enviando" ? "Enviando..." : "Entrar na lista da pré-venda"}
      </button>
      {erro ? (
        <p className="gsm-form__erro" role="alert">
          {erro}
        </p>
      ) : null}
    </form>
  );
}
