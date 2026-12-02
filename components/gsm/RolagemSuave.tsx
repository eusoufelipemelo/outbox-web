"use client";

import { useEffect } from "react";

/**
 * Rolagem suave para os links internos (#oferta, #diagnostico...) da página do Google Sem Mistério.
 *
 * A rolagem nativa (scroll-behavior: smooth) atravessa a página inteira em ~0,5 s, o que parece um
 * corte, e mira um destino calculado uma vez só: como a página muda de altura durante a descida
 * (imagens e seções carregando), ela parava no lugar errado e dava um salto para corrigir.
 * Aqui a duração cresce com a distância, a curva acelera e desacelera, e o destino é recalculado a
 * cada quadro. Com "reduzir movimento" ligado no sistema, o salto continua direto.
 */
export default function RolagemSuave() {
  useEffect(() => {
    const raiz = document.documentElement;
    let quadro = 0;

    const parar = () => {
      cancelAnimationFrame(quadro);
      quadro = 0;
      raiz.style.scrollBehavior = "";
      window.removeEventListener("wheel", parar);
      window.removeEventListener("touchstart", parar);
    };

    const aoClicar = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.("a[href^='#']") as HTMLAnchorElement | null;
      if (!link) return;
      const id = decodeURIComponent(link.hash.slice(1));
      const alvo = id ? document.getElementById(id) : null;
      if (!alvo) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      e.preventDefault();
      parar();

      const inicio = window.scrollY;
      const destino = () => Math.max(0, alvo.getBoundingClientRect().top + window.scrollY - (parseFloat(getComputedStyle(alvo).scrollMarginTop) || 0));
      const distancia = Math.abs(destino() - inicio);
      const duracao = Math.min(1600, Math.max(700, 450 + distancia * 0.12));
      const curva = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
      let t0 = 0;

      raiz.style.scrollBehavior = "auto";
      window.addEventListener("wheel", parar, { passive: true });
      window.addEventListener("touchstart", parar, { passive: true });

      const passo = (agora: number) => {
        if (!t0) t0 = agora;
        const p = Math.min(1, (agora - t0) / duracao);
        window.scrollTo(0, inicio + (destino() - inicio) * curva(p));
        if (p < 1) {
          quadro = requestAnimationFrame(passo);
        } else {
          parar();
          if (location.hash !== link.hash) history.pushState(null, "", link.hash);
          alvo.focus?.({ preventScroll: true });
        }
      };
      quadro = requestAnimationFrame(passo);
    };

    document.addEventListener("click", aoClicar);
    return () => {
      document.removeEventListener("click", aoClicar);
      parar();
    };
  }, []);

  return null;
}
