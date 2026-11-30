"use client";

import Image from "next/image";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

/** Título com as palavras subindo uma a uma e o sublinhado nas quatro cores do Google. */
export function Title({ children, className, bar = true, as: Tag = "h2" }: { children: string; className?: string; bar?: boolean; as?: "h1" | "h2" }) {
  const words = children.split(" ");
  return (
    <div>
      <Tag className={cx("apn-title", className)} aria-label={children}>
        {words.map((w, i) => (
          <span key={`${w}-${i}`} aria-hidden className="w" style={{ "--i": i } as CSSProperties}>
            <span>{w}</span>
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </Tag>
      {bar ? (
        <div className="apn-bar" aria-hidden>
          <i />
          <i />
          <i />
          <i />
        </div>
      ) : null}
    </div>
  );
}

/** Bloco que entra junto com o slide (atraso em ms). */
export function In({ d = 0, className, children, as: Tag = "div" }: { d?: number; className?: string; children: ReactNode; as?: "div" | "p" | "li" | "ul" }) {
  return (
    <Tag className={cx("apn-in", className)} style={{ "--d": d } as CSSProperties}>
      {children}
    </Tag>
  );
}

export function Lead({ children, d = 120, className }: { children: ReactNode; d?: number; className?: string }) {
  return (
    <In d={d} as="p" className={cx("mt-5 max-w-[56ch] text-[17px] leading-[1.6] text-[var(--muted)] sm:text-[19px]", className)}>
      {children}
    </In>
  );
}

type Tone = "blue" | "red" | "yellow" | "green" | "ob" | "ink";
const TONE: Record<Tone, string> = {
  blue: "bg-[var(--t-blue)] text-[#174ea6]",
  red: "bg-[var(--t-red)] text-[#a50e0e]",
  yellow: "bg-[var(--t-yellow)] text-[#7a4f01]",
  green: "bg-[var(--t-green)] text-[#0d652d]",
  ob: "bg-[#fdeee9] text-[var(--ob-ink)]",
  ink: "bg-[var(--soft-2)] text-[var(--ink-2)]",
};

/** Etiqueta no estilo dos chips do Material. */
export function Chip({ tone = "ink", children, className, icon }: { tone?: Tone; children: ReactNode; className?: string; icon?: ReactNode }) {
  return (
    <span className={cx("inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[13.5px] font-medium", TONE[tone], className)}>
      {icon}
      {children}
    </span>
  );
}

export const DOT: Record<Exclude<Tone, "ink" | "ob">, string> = {
  blue: "var(--g-blue)",
  red: "var(--g-red)",
  yellow: "var(--g-yellow)",
  green: "var(--g-green)",
};

/** Texto digitado letra a letra quando o slide fica ativo (recomeça ao voltar). */
export function useTyping(text: string, on: boolean, { speed = 55, delay = 700 } = {}) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!on) {
      setN(0);
      return;
    }
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(text.length);
      return;
    }
    let i = 0;
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      i += 1;
      setN(i);
      if (i < text.length) t = setTimeout(tick, speed + Math.random() * 40);
    };
    t = setTimeout(tick, delay);
    return () => clearTimeout(t);
  }, [on, text, speed, delay]);
  return { typed: text.slice(0, n), done: n >= text.length };
}

/** Número que conta até o valor quando o slide fica ativo. */
export function useCount(target: number, on: boolean, { duration = 1600, delay = 600 } = {}) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!on) {
      setV(0);
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setV(target);
      return;
    }
    let raf = 0;
    let start = 0;
    const t = setTimeout(() => {
      const step = (now: number) => {
        if (!start) start = now;
        const p = Math.min(1, (now - start) / duration);
        setV(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, delay);
    return () => {
      clearTimeout(t);
      cancelAnimationFrame(raf);
    };
  }, [on, target, duration, delay]);
  return v;
}

/** Depois de um tempo no slide (para revelar a segunda parte de uma animação). */
export function useAfter(on: boolean, ms: number) {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    if (!on) {
      setOk(false);
      return;
    }
    const t = setTimeout(() => setOk(true), ms);
    return () => clearTimeout(t);
  }, [on, ms]);
  return ok;
}

/** Moldura de celular (para as telas do app e do Google Empresas). */
export function Phone({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cx("relative mx-auto w-[260px] rounded-[38px] border-[7px] border-[#202124] bg-white shadow-[0_30px_60px_-30px_rgba(32,33,36,0.45)] sm:w-[280px]", className)}>
      <div className="absolute top-2 left-1/2 z-10 h-[18px] w-[76px] -translate-x-1/2 rounded-full bg-[#202124]" aria-hidden />
      <div className="overflow-hidden rounded-[31px] pt-8">{children}</div>
    </div>
  );
}

/** Superfície branca do Material (cartão). */
export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx("rounded-[24px] border border-[var(--line)] bg-white", className)}>{children}</div>;
}

/** Foto gerada para a apresentação (Magnific), com aproximação suave ao entrar no slide. */
export function Photo({ src, alt, className, sizes = "(min-width: 1024px) 560px, 100vw", priority }: { src: string; alt: string; className?: string; sizes?: string; priority?: boolean }) {
  return (
    <div className={cx("apn-photo", className)}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
    </div>
  );
}
