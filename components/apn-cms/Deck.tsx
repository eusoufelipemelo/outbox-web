"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, LayoutGrid, Minimize, X } from "lucide-react";
import { SLIDES } from "./slides";
import Portao, { APN_CONVITE, jaLiberado, liberarNoNavegador } from "./Portao";
import { cx } from "./parts";
import "./apn.css";

/** O slide nasce apagado e acende no quadro seguinte: assim as entradas (títulos, gráficos) animam. */
function Mount({ C, label }: { C: (p: { on: boolean }) => React.ReactNode; label: string }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    let r2 = 0;
    const r1 = requestAnimationFrame(() => {
      r2 = requestAnimationFrame(() => setOn(true));
    });
    return () => {
      cancelAnimationFrame(r1);
      cancelAnimationFrame(r2);
    };
  }, []);
  return (
    <section className={cx("min-h-full", on && "on")} aria-label={label}>
      <C on={on} />
    </section>
  );
}

const SWAP_AT = 330; // a troca de slide acontece com a tela coberta pelas cores
const WIPE_MS = 900;

/**
 * Apresentação do OutBox CMS: um slide por vez, troca com as quatro cores do Google varrendo a tela.
 * Teclado (setas, espaço, Home/End), deslizar no celular, índice e tela cheia. O endereço guarda o slide (#5).
 */
export default function Deck({ fontClass }: { fontClass: string }) {
  const [idx, setIdx] = useState(0);
  const [shown, setShown] = useState(0);
  const [wipe, setWipe] = useState<"go" | "back" | null>(null);
  const [menu, setMenu] = useState(false);
  const [full, setFull] = useState(false);
  // a apresentação abre para quem deixou os dados (cookie) ou veio pelo link de convite
  const [acesso, setAcesso] = useState<"verificando" | "bloqueado" | "liberado">("verificando");
  const busy = useRef(false);
  const stage = useRef<HTMLDivElement>(null);
  const total = SLIDES.length;

  const goTo = useCallback(
    (target: number) => {
      const next = Math.max(0, Math.min(total - 1, target));
      if (next === idx || busy.current) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      busy.current = true;
      setIdx(next);
      setMenu(false);
      if (reduce) {
        setShown(next);
        busy.current = false;
      } else {
        setWipe(next > idx ? "go" : "back");
        setTimeout(() => {
          setShown(next);
          stage.current?.scrollTo({ top: 0 });
        }, SWAP_AT);
        setTimeout(() => {
          setWipe(null);
          busy.current = false;
        }, WIPE_MS);
      }
      history.replaceState(null, "", `#${next + 1}`);
    },
    [idx, total],
  );

  useEffect(() => {
    const url = new URL(location.href);
    if (url.searchParams.get("convite") === APN_CONVITE) {
      liberarNoNavegador();
      url.searchParams.delete("convite");
      history.replaceState(null, "", url.pathname + url.search + url.hash);
    }
    setAcesso(jaLiberado() ? "liberado" : "bloqueado");
  }, []);

  // abre no slide do endereço (#5) e marca o primeiro como ativo
  useEffect(() => {
    const n = Number(location.hash.replace("#", ""));
    if (n >= 1 && n <= total) {
      setIdx(n - 1);
      setShown(n - 1);
    }
  }, [total]);

  // teclado
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (acesso !== "liberado") return;
      const alvo = e.target as HTMLElement | null;
      if (alvo && (alvo.tagName === "INPUT" || alvo.tagName === "TEXTAREA" || alvo.isContentEditable)) return;
      if (menu && e.key === "Escape") return setMenu(false);
      if (["ArrowRight", "PageDown", " "].includes(e.key)) {
        e.preventDefault();
        goTo(idx + 1);
      } else if (["ArrowLeft", "PageUp"].includes(e.key)) {
        e.preventDefault();
        goTo(idx - 1);
      } else if (e.key === "Home") goTo(0);
      else if (e.key === "End") goTo(total - 1);
      else if (e.key.toLowerCase() === "f") toggleFull();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // deslizar para os lados no celular (o deslize vertical rola o slide)
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    let x0 = 0;
    let y0 = 0;
    const start = (e: TouchEvent) => {
      x0 = e.touches[0].clientX;
      y0 = e.touches[0].clientY;
    };
    const end = (e: TouchEvent) => {
      const dx = e.changedTouches[0].clientX - x0;
      const dy = e.changedTouches[0].clientY - y0;
      if (acesso === "liberado" && Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) goTo(idx + (dx < 0 ? 1 : -1));
    };
    el.addEventListener("touchstart", start, { passive: true });
    el.addEventListener("touchend", end, { passive: true });
    return () => {
      el.removeEventListener("touchstart", start);
      el.removeEventListener("touchend", end);
    };
  }, [goTo, idx, acesso]);

  useEffect(() => {
    const onFs = () => setFull(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  function toggleFull() {
    if (!document.fullscreenEnabled) return;
    if (document.fullscreenElement) void document.exitFullscreen();
    else void document.documentElement.requestFullscreen();
  }

  const Current = SLIDES[shown].C;
  const btn = "inline-flex size-11 cursor-pointer items-center justify-center rounded-full transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-30";

  return (
    <div className={cx("apn", fontClass)} role="region" aria-roledescription="apresentação" aria-label="Apresentação do OutBox CMS">
      {/* barra do topo */}
      <header className="relative z-30 flex h-[60px] shrink-0 items-center justify-between gap-3 px-4 pt-[env(safe-area-inset-top)] sm:h-[68px] sm:px-8">
        <div className="flex items-center gap-2.5">
          <Image src="/brand/outbox-horizontal-preto.svg" alt="OutBox" width={112} height={28} priority className="h-6 w-auto sm:h-7" />
          <span className="rounded-full bg-[var(--soft-2)] px-2.5 py-0.5 text-[13px] font-medium text-[var(--ink-2)]">CMS</span>
        </div>
        <p className="hidden min-w-0 truncate text-[14px] text-[var(--muted)] md:block" aria-live="polite">
          {acesso === "liberado" ? SLIDES[idx].nav : "Apresentação do OutBox CMS"}
        </p>
        <div className="flex items-center gap-1">
          <button type="button" onClick={toggleFull} className={cx(btn, "text-[var(--ink-2)] hover:bg-[var(--soft-2)] max-sm:hidden")} aria-label={full ? "Sair da tela cheia" : "Tela cheia"}>
            {full ? <Minimize className="size-5" aria-hidden /> : <Expand className="size-5" aria-hidden />}
          </button>
{acesso === "liberado" ? (
          <button type="button" onClick={() => setMenu(true)} className={cx(btn, "text-[var(--ink-2)] hover:bg-[var(--soft-2)]")} aria-label="Ver todos os slides" aria-haspopup="dialog">
            <LayoutGrid className="size-5" aria-hidden />
          </button>
          ) : null}
        </div>
      </header>

      {/* palco */}
      <div ref={stage} className="apn-scroll relative z-10 min-h-0 flex-1 overflow-y-auto overscroll-contain" aria-live="off">
        {acesso === "liberado" ? (
          <Mount key={shown} C={Current} label={`Slide ${shown + 1} de ${total}: ${SLIDES[shown].nav}`} />
        ) : acesso === "bloqueado" ? (
          <Portao aoLiberar={() => setAcesso("liberado")} />
        ) : null}
      </div>

      {/* as quatro cores varrendo a tela na troca */}
      <div className={cx("apn-wipe", wipe)} aria-hidden>
        {wipe ? (
          <>
            <i />
            <i />
            <i />
            <i />
          </>
        ) : null}
      </div>

      {/* navegação inferior (estilo app no celular) */}
      <nav hidden={acesso !== "liberado"} className="relative z-30 shrink-0 px-3 pt-2 pb-[calc(env(safe-area-inset-bottom)+10px)] sm:px-8 sm:pb-6" aria-label="Navegação da apresentação">
        <div className="mx-auto flex max-w-[760px] items-center gap-2 rounded-full border border-[var(--line)] bg-white/90 p-1.5 shadow-[0_8px_30px_-14px_rgba(32,33,36,0.35)] backdrop-blur-xl">
          <button type="button" onClick={() => goTo(idx - 1)} disabled={idx === 0} className={cx(btn, "text-[var(--ink)] hover:bg-[var(--soft-2)]")} aria-label="Slide anterior">
            <ChevronLeft className="size-6" aria-hidden />
          </button>
          <div className="flex min-w-0 flex-1 items-center gap-[3px] px-1" role="tablist" aria-label="Slides">
            {SLIDES.map((s, i) => {
              const color = ["var(--g-blue)", "var(--g-red)", "var(--g-yellow)", "var(--g-green)"][i % 4];
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={i === idx}
                  aria-label={`${i + 1}. ${s.nav}`}
                  onClick={() => goTo(i)}
                  className="group flex h-11 flex-1 cursor-pointer items-center"
                >
                  <span
                    className="block h-[5px] w-full rounded-full transition-all duration-500"
                    style={{ background: i <= idx ? color : "var(--soft-2)", transform: i === idx ? "scaleY(1.6)" : undefined }}
                  />
                </button>
              );
            })}
          </div>
          <span className="w-[52px] shrink-0 text-center text-[13px] font-medium text-[var(--muted)] tabular-nums">
            {idx + 1}/{total}
          </span>
          <button type="button" onClick={() => goTo(idx + 1)} disabled={idx === total - 1} className={cx(btn, "bg-[var(--ink)] text-white hover:bg-black")} aria-label="Próximo slide">
            <ChevronRight className="size-6" aria-hidden />
          </button>
        </div>
      </nav>

      {/* índice */}
      {menu ? (
        <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Todos os slides">
          <button type="button" aria-label="Fechar" className="apn-fade absolute inset-0 bg-[rgba(32,33,36,0.35)]" onClick={() => setMenu(false)} />
          <div className="apn-sheet absolute inset-x-0 bottom-0 max-h-[86dvh] overflow-y-auto rounded-t-[28px] bg-white px-4 pt-3 pb-[calc(env(safe-area-inset-bottom)+20px)] sm:inset-x-auto sm:top-4 sm:right-4 sm:bottom-4 sm:w-[400px] sm:rounded-[28px] sm:px-5">
            <div className="mx-auto mb-2 h-1 w-9 rounded-full bg-[var(--line)] sm:hidden" aria-hidden />
            <div className="flex items-center justify-between px-2 pb-2">
              <p className="text-[20px] font-semibold">Todos os slides</p>
              <button type="button" onClick={() => setMenu(false)} className={cx(btn, "hover:bg-[var(--soft-2)]")} aria-label="Fechar">
                <X className="size-5" aria-hidden />
              </button>
            </div>
            <ol className="grid gap-1">
              {SLIDES.map((s, i) => (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    className={cx(
                      "flex min-h-12 w-full cursor-pointer items-center gap-3 rounded-2xl px-3 text-left text-[16px] transition-colors",
                      i === idx ? "bg-[var(--t-blue)] font-semibold text-[#174ea6]" : "hover:bg-[var(--soft)]",
                    )}
                  >
                    <span className="w-6 text-[14px] text-[var(--muted)] tabular-nums">{i + 1}</span>
                    {s.nav}
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      ) : null}
    </div>
  );
}
