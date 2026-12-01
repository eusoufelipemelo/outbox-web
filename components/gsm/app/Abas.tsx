"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CircleUserRound, House, Route, Wrench } from "lucide-react";
import { ROTA_APP } from "./trilha";

const ABAS = [
  { href: ROTA_APP, rotulo: "Hoje", Icone: House, ativa: (p: string) => p === ROTA_APP },
  { href: `${ROTA_APP}/trilha`, rotulo: "Trilha", Icone: Route, ativa: (p: string) => p.startsWith(`${ROTA_APP}/trilha`) || p.startsWith(`${ROTA_APP}/dia/`) },
  { href: `${ROTA_APP}/ferramentas`, rotulo: "Ferramentas", Icone: Wrench, ativa: (p: string) => p.startsWith(`${ROTA_APP}/ferramentas`) || p.startsWith(`${ROTA_APP}/diagnostico`) },
  { href: `${ROTA_APP}/conta`, rotulo: "Conta", Icone: CircleUserRound, ativa: (p: string) => p.startsWith(`${ROTA_APP}/conta`) },
];

export default function Abas() {
  const p = usePathname() ?? "";
  return (
    <nav className="gsm-am-abas" aria-label="Menu do app">
      {ABAS.map(({ href, rotulo, Icone, ativa }) => (
        <Link key={href} href={href} className="gsm-am-aba" aria-current={ativa(p) ? "page" : undefined}>
          <span className="gsm-am-aba__icone">
            <Icone aria-hidden="true" />
          </span>
          {rotulo}
        </Link>
      ))}
    </nav>
  );
}
