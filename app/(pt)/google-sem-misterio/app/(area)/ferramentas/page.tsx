import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Gauge, ListChecks, Megaphone, Search, Sparkles, Star } from "lucide-react";
import { FERRAMENTAS } from "@/components/gsm/app/ferramentas";
import OfertaSite from "@/components/gsm/app/OfertaSite";
import { ROTA_APP } from "@/components/gsm/app/trilha";

export const metadata: Metadata = { title: "Ferramentas" };

const ICONES = { buscador: Search, posts: Megaphone, comandos: Sparkles, checklist: ListChecks, avaliacoes: Star, diagnostico: Gauge } as const;

export default function Ferramentas() {
  return (
    <>
      <h1 className="gsm-am-titulo">Ferramentas</h1>
      <p className="gsm-am-sub">Tudo o que a trilha usa, para você voltar quando precisar.</p>
      <div className="gsm-ferr-lista">
        {FERRAMENTAS.map((f) => {
          const Icone = ICONES[f.id];
          return (
            <Link key={f.id} href={`${ROTA_APP}/${f.rota}`} className="gsm-ferr">
              <span className="gsm-ferr__icone" style={{ background: f.fundo, color: f.cor }}><Icone aria-hidden="true" /></span>
              <span><b>{f.titulo}</b><span>{f.texto}</span></span>
              <ChevronRight aria-hidden="true" />
            </Link>
          );
        })}
      </div>
      <OfertaSite />
    </>
  );
}
