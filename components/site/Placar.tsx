"use client";

import { useEffect } from "react";

/* Placar de Presença no Google (OutBox CMS): conta, de forma agregada e sem
   cookie, de onde as visitas chegam e os cliques em WhatsApp, telefone e rota.
   É análise de audiência, então só carrega para quem aceitou os cookies
   (a Política de Cookies promete isso). O aviso dispara "outbox:cookies". */

const SRC = "https://cms.outboxgroup.com.br/placar.js";

function carregar() {
  try {
    if (localStorage.getItem("outbox-cookies") !== "aceito") return;
  } catch {
    return;
  }
  if (document.querySelector(`script[src="${SRC}"]`)) return;
  const s = document.createElement("script");
  s.src = SRC;
  s.defer = true;
  s.dataset.site = "outboxgroup.com.br";
  document.head.appendChild(s);
}

export default function Placar() {
  useEffect(() => {
    carregar();
    window.addEventListener("outbox:cookies", carregar);
    return () => window.removeEventListener("outbox:cookies", carregar);
  }, []);
  return null;
}
