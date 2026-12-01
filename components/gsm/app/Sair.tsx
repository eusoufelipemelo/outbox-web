"use client";

import { LogOut } from "lucide-react";
import { ROTA_APP } from "./trilha";

export default function Sair() {
  async function sair() {
    await fetch("/api/gsm/sair", { method: "POST" }).catch(() => null);
    window.location.href = `${ROTA_APP}/entrar`;
  }
  return (
    <button type="button" className="gsm-am-btn gsm-am-btn--claro gsm-am-btn--cheio" onClick={sair}>
      <LogOut aria-hidden="true" size={18} />
      Sair do app
    </button>
  );
}
