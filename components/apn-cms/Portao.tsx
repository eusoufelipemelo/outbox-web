"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Loader2, Lock, MessageCircle } from "lucide-react";
import { evento, obterOrigem } from "@/lib/rastreio";
import { Chip, In, Lead, Photo, Title, cx } from "./parts";

export const APN_COOKIE = "apn_cms";
/** Link de convite (para quem o Felipe manda direto): /apn-cms?convite=outbox abre sem formulário. */
export const APN_CONVITE = "outbox";

export function liberarNoNavegador() {
  document.cookie = `${APN_COOKIE}=1; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax; secure`;
}

export function jaLiberado(): boolean {
  return document.cookie.split("; ").some((c) => c === `${APN_COOKIE}=1`);
}

const campo = "apn-field";

/**
 * Entrada da apresentação: nome, WhatsApp e e-mail. O lead vai para a tabela "leads"
 * (jornada apn-cms) e para o e-mail do Felipe, e a apresentação abre na hora.
 */
export default function Portao({ aoLiberar }: { aoLiberar: () => void }) {
  const [enviando, setEnviando] = useState(false);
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
    setEnviando(true);
    setErro("");
    try {
      const res = await fetch("/api/contato", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jornada: "apn-cms",
          nome: v("nome"),
          telefone: v("telefone"),
          email: v("email"),
          servico: "Apresentação do OutBox CMS (Google Empresas)",
          consentimento: d.get("consentimento") === "sim",
          novidades: d.get("novidades") === "sim",
          visita: obterOrigem(),
          pagina: "/apn-cms",
          website: v("website"),
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json?.error ?? "Não foi possível enviar agora.");
      evento("generate_lead", { jornada: "apn-cms" });
      liberarNoNavegador();
      aoLiberar();
    } catch (err) {
      setErro(err instanceof Error ? err.message : "Não foi possível enviar agora. Tente de novo ou fale no WhatsApp.");
      setEnviando(false);
    }
  }

  return (
    <div className="on mx-auto grid min-h-full w-full max-w-[1240px] items-center gap-10 px-5 pt-6 pb-10 sm:px-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:py-10">
      <div>
        <In d={0}>
          <Chip tone="ob" icon={<Lock className="size-3.5" aria-hidden />}>
            Apresentação do OutBox CMS
          </Chip>
        </In>
        <div className="mt-6">
          <Title as="h1" className="text-[38px] sm:text-[52px] lg:text-[62px]">
            Seu negócio encontrado no Google todos os dias
          </Title>
        </div>
        <Lead>
          Deixe seus dados para abrir a apresentação completa: como o sistema funciona, os resultados que ele gera, os planos e o investimento.
        </Lead>
        <In d={260} className="mt-8 hidden lg:block">
          <Photo src="/img/apn/clinica.webp" alt="Empresária aprovando um artigo pelo celular" className="aspect-[16/9] w-full max-w-[520px]" sizes="520px" />
        </In>
      </div>

      <In d={200}>
        <form onSubmit={enviar} noValidate className="rounded-[28px] border border-[var(--line)] bg-white p-6 shadow-[0_30px_60px_-34px_rgba(32,33,36,0.45)] sm:p-8">
          <p className="text-[22px] font-semibold text-[var(--ink)]">Abrir a apresentação</p>
          <p className="mt-1 text-[14.5px] text-[var(--muted)]">Leva menos de um minuto. Abre logo depois do envio.</p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-[14px] font-medium text-[var(--ink-2)]">Nome</span>
              <input name="nome" required autoComplete="name" maxLength={160} className={campo} />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[14px] font-medium text-[var(--ink-2)]">WhatsApp</span>
              <input name="telefone" type="tel" required autoComplete="tel" placeholder="(00) 00000-0000" maxLength={40} className={campo} />
            </label>
            <label className="block sm:col-span-2">
              <span className="mb-1.5 block text-[14px] font-medium text-[var(--ink-2)]">E-mail</span>
              <input name="email" type="email" required autoComplete="email" maxLength={160} className={campo} />
            </label>
          </div>

          {/* isca para robôs */}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

          <div className="mt-5 grid gap-3 rounded-2xl bg-[var(--soft)] p-4 text-[14px] leading-relaxed text-[var(--ink-2)]">
            <label className="flex cursor-pointer items-start gap-3">
              <input type="checkbox" name="consentimento" value="sim" required className="mt-1 size-4 shrink-0 accent-[var(--g-blue)]" />
              <span>
                Concordo que a OutBox use estes dados para enviar a apresentação e falar comigo, conforme a{" "}
                <Link href="/privacidade" target="_blank" className="underline underline-offset-4">
                  Política de Privacidade
                </Link>
                .
              </span>
            </label>
            <label className="flex cursor-pointer items-start gap-3 text-[var(--muted)]">
              <input type="checkbox" name="novidades" value="sim" className="mt-1 size-4 shrink-0 accent-[var(--g-blue)]" />
              <span>Quero receber novidades da OutBox (opcional).</span>
            </label>
          </div>

          <button
            type="submit"
            disabled={enviando}
            className={cx(
              "mt-6 flex h-13 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--ob)] px-6 text-[16px] font-medium text-black transition-colors hover:bg-[#ff6a47] disabled:opacity-60",
            )}
          >
            {enviando ? <Loader2 className="size-5 animate-spin" aria-hidden /> : null}
            {enviando ? "Enviando..." : "Abrir a apresentação"}
          </button>

          {erro ? (
            <p role="alert" className="mt-4 rounded-xl bg-[var(--t-red)] px-4 py-3 text-[14px] text-[#a50e0e]">
              {erro}
            </p>
          ) : null}

          <p className="mt-5 flex items-center justify-center gap-1.5 text-[13px] text-[var(--muted)]">
            <MessageCircle className="size-4" aria-hidden /> Prefere falar direto? WhatsApp (47) 9.9659-7775
          </p>
        </form>
      </In>
    </div>
  );
}
