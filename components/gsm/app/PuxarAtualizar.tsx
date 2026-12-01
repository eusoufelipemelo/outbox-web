"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { RefreshCw } from "lucide-react";

const LIMITE = 72;

/**
 * Puxar para atualizar: no topo da tela, arraste para baixo e solte.
 * Funciona também com o app instalado na tela inicial do iPhone, onde o
 * navegador não oferece esse gesto.
 */
export default function PuxarAtualizar() {
  const router = useRouter();
  const [distancia, setDistancia] = useState(0);
  const [pendente, iniciar] = useTransition();
  const inicio = useRef<number | null>(null);
  const atual = useRef(0);

  useEffect(() => {
    const aoTocar = (e: TouchEvent) => {
      inicio.current = window.scrollY <= 0 && e.touches.length === 1 ? e.touches[0].clientY : null;
      atual.current = 0;
    };
    const aoMover = (e: TouchEvent) => {
      if (inicio.current === null) return;
      const d = e.touches[0].clientY - inicio.current;
      if (d <= 0 || window.scrollY > 0) {
        if (atual.current) setDistancia(0);
        atual.current = 0;
        return;
      }
      atual.current = Math.min(d * 0.5, LIMITE * 1.4);
      setDistancia(atual.current);
    };
    const aoSoltar = () => {
      if (inicio.current !== null && atual.current >= LIMITE) {
        iniciar(() => router.refresh());
      }
      inicio.current = null;
      atual.current = 0;
      setDistancia(0);
    };
    window.addEventListener("touchstart", aoTocar, { passive: true });
    window.addEventListener("touchmove", aoMover, { passive: true });
    window.addEventListener("touchend", aoSoltar);
    window.addEventListener("touchcancel", aoSoltar);
    return () => {
      window.removeEventListener("touchstart", aoTocar);
      window.removeEventListener("touchmove", aoMover);
      window.removeEventListener("touchend", aoSoltar);
      window.removeEventListener("touchcancel", aoSoltar);
    };
  }, [router]);

  const visivel = pendente || distancia > 8;
  const y = pendente ? 12 : Math.min(distancia, LIMITE) - 44;

  return (
    <div
      className={`gsm-puxar${pendente ? " is-girando" : ""}`}
      style={{ opacity: visivel ? 1 : 0, transform: `translateY(${y}px)` }}
      role="status"
      aria-live="polite"
    >
      <RefreshCw aria-hidden="true" style={pendente ? undefined : { transform: `rotate(${distancia * 4}deg)` }} />
      <span className="gsm-sr">{pendente ? "Atualizando" : ""}</span>
    </div>
  );
}
