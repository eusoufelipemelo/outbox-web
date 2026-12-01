"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Simbolo } from "@/components/gsm/Logo";
import { ROTA_APP } from "./trilha";

export default function Entrar({ whatsapp }: { whatsapp: string }) {
  const router = useRouter();
  const [etapa, setEtapa] = useState<"email" | "codigo">("email");
  const [email, setEmail] = useState("");
  const [codigo, setCodigo] = useState("");
  const [erro, setErro] = useState("");
  const [aviso, setAviso] = useState("");
  const [enviando, setEnviando] = useState(false);
  const campoCodigo = useRef<HTMLInputElement>(null);

  async function pedirCodigo(e?: React.FormEvent) {
    e?.preventDefault();
    setErro("");
    setAviso("");
    setEnviando(true);
    try {
      const r = await fetch("/api/gsm/codigo", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) {
        setErro(j.erro ?? "Não deu certo. Tente de novo.");
        return;
      }
      setEtapa("codigo");
      setCodigo("");
      setAviso(`Enviamos um código de 6 números para ${email.trim()}.`);
      requestAnimationFrame(() => campoCodigo.current?.focus());
    } catch {
      setErro("Sem conexão. Confira a internet e tente de novo.");
    } finally {
      setEnviando(false);
    }
  }

  async function entrar(e: React.FormEvent) {
    e.preventDefault();
    setErro("");
    setEnviando(true);
    try {
      const r = await fetch("/api/gsm/entrar", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, codigo }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) {
        setErro(j.erro ?? "Não deu certo. Tente de novo.");
        setEnviando(false);
        return;
      }
      router.replace(ROTA_APP);
      router.refresh();
    } catch {
      setErro("Sem conexão. Confira a internet e tente de novo.");
      setEnviando(false);
    }
  }

  return (
    <div className="gsm-entrar">
      <div className="gsm-entrar__caixa">
        <span className="gsm-entrar__marca">
          <Simbolo tamanho={36} />
          Google Sem Mistério
        </span>

        {etapa === "email" ? (
          <>
            <div>
              <h1>Entrar no app</h1>
              <p className="gsm-am-sub">Use o e-mail da compra. Você recebe um código na hora, sem senha.</p>
            </div>
            <form onSubmit={pedirCodigo} noValidate>
              <label className="gsm-campo">
                <span>Seu e-mail</span>
                <input type="email" inputMode="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nome@gmail.com" />
              </label>
              {erro ? <p className="gsm-aviso-erro" role="alert">{erro}</p> : null}
              <button type="submit" className="gsm-am-btn gsm-am-btn--cheio" disabled={enviando || !email.includes("@")}>
                {enviando ? "Enviando..." : "Receber código"}
              </button>
            </form>
            <div className="gsm-entrar__acoes">
              <button
                type="button"
                className="gsm-link-botao"
                onClick={() => {
                  if (!email.includes("@")) {
                    setErro("Digite primeiro o seu e-mail.");
                    return;
                  }
                  setErro("");
                  setAviso(`Use o código que chegou em ${email.trim()}.`);
                  setEtapa("codigo");
                  requestAnimationFrame(() => campoCodigo.current?.focus());
                }}
              >
                Já tenho um código
              </button>
            </div>
          </>
        ) : (
          <>
            <div>
              <h1>Digite o código</h1>
              <p className="gsm-am-sub" aria-live="polite">{aviso} Confira também a caixa de spam.</p>
            </div>
            <form onSubmit={entrar} noValidate>
              <label className="gsm-campo">
                <span>Código de 6 números</span>
                <input
                  ref={campoCodigo}
                  className="gsm-codigo-input"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  pattern="[0-9]*"
                  maxLength={6}
                  value={codigo}
                  onChange={(e) => setCodigo(e.target.value.replace(/\D/g, "").slice(0, 6))}
                />
              </label>
              {erro ? <p className="gsm-aviso-erro" role="alert">{erro}</p> : null}
              <button type="submit" className="gsm-am-btn gsm-am-btn--cheio" disabled={enviando || codigo.length !== 6}>
                {enviando ? "Entrando..." : "Entrar"}
              </button>
            </form>
            <div className="gsm-entrar__acoes">
              <button type="button" className="gsm-link-botao" onClick={() => pedirCodigo()} disabled={enviando}>
                Reenviar código
              </button>
              <button type="button" className="gsm-link-botao" onClick={() => { setEtapa("email"); setErro(""); }}>
                Trocar e-mail
              </button>
            </div>
          </>
        )}

        <p className="gsm-entrar__ajuda">
          Não recebeu ou comprou com outro e-mail?{" "}
          <a href={`https://wa.me/${whatsapp}?text=${encodeURIComponent("Olá! Preciso de ajuda para entrar no app do Google Sem Mistério.")}`} target="_blank" rel="noopener">
            Fale com a gente no WhatsApp
          </a>
          .
        </p>
        <p className="gsm-entrar__rodape">Produto independente, sem vínculo com o Google.</p>
      </div>
    </div>
  );
}
