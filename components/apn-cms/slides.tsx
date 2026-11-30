"use client";

import Image from "next/image";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import {
  BarChart3, Bell, Bot, BriefcaseBusiness, CalendarDays, Camera, Check, CheckCircle2, FileText, Gauge, Globe,
  Lightbulb, MapPin, MessageCircle, MousePointerClick, Navigation, PhoneCall, Radar, Search, Send, Sparkles,
  Star, Store, TrendingUp, Users, Video, X,
} from "lucide-react";
import { Card, Chip, In, Lead, Phone, Photo, Title, cx, useAfter, useCount, useTyping } from "./parts";
import { SITE } from "@/lib/site";
import { GE_CONDICOES, GE_IMPLANTACAO, GE_ITENS_AUTORIDADE, GE_ITENS_COMUNS, GE_PLANOS, formatarReais } from "@/lib/google-empresas";

export type SlideProps = { on: boolean };

/** Foto pequena do Felipe (capa). Troque aqui para mudar em todas as miniaturas. */
const FOTO_MINI = "/img/apn/felipe-perfil.webp";

/** Área útil de cada slide: duas colunas no computador, empilhado no celular. */
function Frame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cx("mx-auto grid min-h-full w-full max-w-[1240px] items-center gap-10 px-5 pt-6 pb-10 sm:px-10 lg:grid-cols-[1fr_1fr] lg:gap-14 lg:py-10", className)}>
      {children}
    </div>
  );
}

const T = "text-[36px] sm:text-[48px] lg:text-[58px]";

/** Foto do segmento ao fundo e a tela do celular por cima (no celular, a tela sobe sobre a foto). */
function PhotoPhone({ src, alt, children }: { src: string; alt: string; children: ReactNode }) {
  return (
    <div className="relative lg:pr-4">
      <Photo src={src} alt={alt} className="aspect-[4/3] w-full lg:aspect-[4/5] lg:max-h-[560px] lg:w-[74%]" sizes="(min-width: 1024px) 420px, 100vw" />
      <div className="relative -mt-40 flex justify-center lg:absolute lg:top-1/2 lg:right-0 lg:mt-0 lg:-translate-y-1/2">{children}</div>
    </div>
  );
}

/* ════════════════════ 1. capa ════════════════════ */

/** Buscas de segmentos diferentes: a capa mostra que o sistema serve para qualquer negócio local. */
const BUSCAS = [
  { q: "dentista perto de mim", tipo: "Clínica odontológica", titulo: "Clareamento dental: quanto custa e quanto tempo dura", foto: "/img/apn/clinica.webp", alt: "Dentista na recepção da clínica usando o celular" },
  { q: "padaria aberta agora", tipo: "Padaria", titulo: "Pão de fermentação natural: por que dura mais e faz bem", foto: "/img/apn/padaria.webp", alt: "Dono de padaria no balcão olhando o celular" },
  { q: "loja de decoração em campinas", tipo: "Loja de decoração", titulo: "Como decorar a sala gastando pouco: 7 ideias práticas", foto: "/img/apn/loja.webp", alt: "Dona de loja de decoração na porta da loja" },
  { q: "marcenaria de confiança", tipo: "Marcenaria", titulo: "Como escolher uma marcenaria: 6 cuidados antes de fechar", foto: "/img/apn/capa.webp", alt: "Marceneiro sorrindo com o celular na oficina" },
];

/** Digita a busca, mostra o resultado, espera e passa para o próximo segmento. */
function useBuscas(on: boolean) {
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (!on) {
      setI(0);
      setN(0);
      setShown(false);
      return;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const q = BUSCAS[i].q;
    if (reduce) {
      setN(q.length);
      setShown(true);
      return;
    }
    let t: ReturnType<typeof setTimeout>;
    let k = 0;
    setN(0);
    setShown(false);
    const type = () => {
      k += 1;
      setN(k);
      if (k < q.length) t = setTimeout(type, 55 + Math.random() * 35);
      else
        t = setTimeout(() => {
          setShown(true);
          t = setTimeout(() => setI((x) => (x + 1) % BUSCAS.length), 3600);
        }, 450);
    };
    t = setTimeout(type, i === 0 ? 900 : 350);
    return () => clearTimeout(t);
  }, [on, i]);
  return { atual: BUSCAS[i], i, typed: BUSCAS[i].q.slice(0, n), done: n >= BUSCAS[i].q.length, shown };
}

export function Capa({ on }: SlideProps) {
  const { atual, i, typed, done, shown } = useBuscas(on);
  return (
    <Frame>
      <div>
        <In d={0}>
          <Chip tone="ob" icon={<Sparkles className="size-3.5" aria-hidden />}>
            Apresentação do OutBox CMS
          </Chip>
        </In>
        <div className="mt-6">
          <Title as="h1" className="text-[40px] sm:text-[56px] lg:text-[70px]">
            Seu negócio encontrado no Google todos os dias
          </Title>
        </div>
        <Lead>
          O OutBox CMS é o sistema que pesquisa o que seus clientes buscam, escreve os artigos, publica no seu site, no Google Empresas e nas redes, e mostra os resultados.<span className="max-sm:hidden"> Para clínicas, lojas, escritórios, restaurantes, indústrias e prestadores de serviço. Tudo com a sua aprovação no celular.</span>
        </Lead>
        <In d={260} className="mt-8 flex flex-wrap items-center gap-3 text-[14.5px] text-[var(--muted)] max-sm:hidden">
          <Image src={FOTO_MINI} alt="" width={44} height={44} className="size-11 rounded-full object-cover" />
          <span>
            Criado pela OutBox
            <br />
            <span className="font-medium text-[var(--ink)]">Idealizado por Felipe Melo</span>
          </span>
        </In>
      </div>

      {/* foto do segmento + a barra de busca viva por cima */}
      <In d={200} className="relative lg:pl-10">
        <div className="apn-photo relative aspect-[4/3] w-full lg:aspect-[4/5] lg:max-h-[600px]">
          {BUSCAS.map((b, k) => (
            <Image
              key={b.foto}
              src={b.foto}
              alt={k === i ? b.alt : ""}
              fill
              priority={k === 0}
              sizes="(min-width: 1024px) 520px, 100vw"
              className={cx("object-cover transition-opacity duration-1000", k === i ? "opacity-100" : "opacity-0")}
            />
          ))}
          <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-[13px] font-medium text-[var(--ink-2)] backdrop-blur">{atual.tipo}</span>
        </div>
        <div className="apn-float relative -mt-24 px-3 sm:px-6 lg:absolute lg:bottom-8 lg:-left-6 lg:mt-0 lg:w-[86%] lg:px-0">
          <Card className="p-4 shadow-[0_24px_60px_-24px_rgba(32,33,36,0.45)]">
            <div className="flex h-13 items-center gap-3 rounded-full border border-[var(--line)] px-5 shadow-[0_1px_6px_rgba(32,33,36,0.18)]">
              <Search className="size-5 shrink-0 text-[var(--muted)]" aria-hidden />
              <span className="min-w-0 flex-1 truncate text-[16.5px] text-[var(--ink)]">
                {typed}
                {!done ? <span className="apn-caret" /> : null}
              </span>
              <span className="hidden gap-1 sm:flex" aria-hidden>
                {["blue", "red", "yellow", "green"].map((c) => (
                  <i key={c} className="size-2 rounded-full" style={{ background: `var(--g-${c})` }} />
                ))}
              </span>
            </div>
            <div className={cx("grid transition-all duration-500", shown ? "mt-3 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
              <div className="overflow-hidden">
                <div className="flex items-center gap-3 rounded-2xl bg-[var(--soft)] p-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[var(--t-red)] text-[var(--g-red)]">
                    <MapPin className="size-5" aria-hidden />
                  </span>
                  <div className="min-w-0 text-[14px]">
                    <p className="font-semibold text-[var(--ink)]">Sua empresa, 1º no mapa</p>
                    <p className="flex items-center gap-1 text-[var(--muted)]">
                      <span className="font-medium text-[var(--ink)]">5,0</span>
                      {Array.from({ length: 5 }).map((_, k) => (
                        <Star key={k} className="size-3.5 fill-[var(--g-yellow)] text-[var(--g-yellow)]" aria-hidden />
                      ))}
                      <span className="truncate">{atual.tipo}</span>
                    </p>
                  </div>
                </div>
                <div className="mt-2.5 rounded-2xl px-3 py-2.5 ring-1 ring-[var(--line)]">
                  <p className="text-[12.5px] text-[#188038]">seusite.com.br › blog</p>
                  <p className="text-[15.5px] leading-snug text-[#1a0dab]">{atual.titulo}</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </In>
    </Frame>
  );
}

/* ════════════════════ 2. a busca mudou ════════════════════ */

export function BuscaMudou({ on }: SlideProps) {
  const { typed } = useTyping("Segundo o blog da Sua Empresa, o preço de um clareamento dental depende de três pontos: a técnica usada, o número de sessões e a avaliação inicial…", on, { delay: 1400, speed: 28 });
  return (
    <Frame>
      <div>
        <Title className={T}>A busca mudou duas vezes</Title>
        <Lead>
          Hoje o cliente decide no mapa do Google e nas respostas das inteligências artificiais, como ChatGPT, Gemini e o resumo com IA do próprio Google. Quem não aparece nesses dois lugares fica fora da escolha, mesmo sendo o melhor da cidade.
        </Lead>
        <In d={260} className="mt-7 flex flex-wrap gap-2">
          <Chip tone="red" icon={<MapPin className="size-3.5" aria-hidden />}>Busca local no mapa</Chip>
          <Chip tone="blue" icon={<Sparkles className="size-3.5" aria-hidden />}>Respostas de IA</Chip>
        </In>
        <In d={340} className="mt-7">
          <Photo src="/img/apn/busca.webp" alt="Mulher andando numa rua comercial procurando uma empresa no celular" className="aspect-[16/9] w-full lg:aspect-[5/2]" />
        </In>
      </div>
      <div className="grid gap-4">
        <In d={200}>
          <Card className="p-5">
            <p className="flex items-center gap-2 text-[14px] font-medium text-[var(--muted)]">
              <MapPin className="size-4 text-[var(--g-red)]" aria-hidden /> No mapa
            </p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {["Sua empresa", "Concorrente A", "Concorrente B"].map((n, i) => (
                <div key={n} className={cx("rounded-xl p-3 text-[13px]", i === 0 ? "bg-[var(--t-red)] font-semibold text-[#a50e0e]" : "bg-[var(--soft)] text-[var(--muted)]")}>
                  <span className="block text-[22px] leading-none font-bold">{i + 1}</span>
                  {n}
                </div>
              ))}
            </div>
            <p className="mt-3 text-[13.5px] text-[var(--muted)]">Os primeiros do mapa recebem a maior parte das ligações e rotas.</p>
          </Card>
        </In>
        <In d={360}>
          <Card className="p-5">
            <p className="flex items-center gap-2 text-[14px] font-medium text-[var(--muted)]">
              <Sparkles className="size-4 text-[var(--g-blue)]" aria-hidden /> Na resposta da IA
            </p>
            <div className="mt-3 rounded-2xl bg-[var(--soft)] p-4 text-[15px] leading-relaxed text-[var(--ink)]">
              {typed}
              <span className="apn-caret" />
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <Chip tone="blue" icon={<Globe className="size-3.5" aria-hidden />}>Fonte: seusite.com.br/blog</Chip>
            </div>
          </Card>
        </In>
      </div>
    </Frame>
  );
}

/* ════════════════════ 3. um sistema, todos os canais ════════════════════ */

const CANAIS = [
  { label: "Blog no seu site", icon: Globe, c: "var(--g-blue)", t: "var(--t-blue)", x: 50, y: 6 },
  { label: "Google Empresas", icon: Store, c: "var(--g-red)", t: "var(--t-red)", x: 92, y: 40 },
  { label: "Instagram", icon: Camera, c: "#e37400", t: "var(--t-yellow)", x: 78, y: 88 },
  { label: "LinkedIn", icon: BriefcaseBusiness, c: "var(--g-blue)", t: "var(--t-blue)", x: 22, y: 88 },
  { label: "Aprovação no Telegram", icon: Send, c: "var(--g-green)", t: "var(--t-green)", x: 8, y: 40 },
];

export function Hub({ on }: SlideProps) {
  return (
    <Frame>
      <div>
        <Title className={T}>Um sistema que cuida de todos os canais</Title>
        <Lead>
          Em vez de cinco ferramentas, cinco senhas e cinco pessoas, o OutBox CMS centraliza tudo. Um artigo aprovado vira conteúdo no seu blog, novidade no Google Empresas, carrossel no Instagram e post no LinkedIn, no tom de voz da sua marca.
        </Lead>
      </div>
      <In d={200}>
        <div className="relative mx-auto aspect-square w-full max-w-[460px]">
          <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
            {CANAIS.map((c) => (
              <line key={c.label} x1="50" y1="50" x2={c.x} y2={c.y} stroke={c.c} strokeWidth="0.6" className={on ? "apn-flow" : ""} opacity="0.7" />
            ))}
            <circle cx="50" cy="50" r="13" fill="var(--ob)" className="apn-pulse" />
          </svg>
          <div className="absolute top-1/2 left-1/2 flex size-[30%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-[var(--ob)] text-center text-white shadow-[0_16px_40px_-14px_rgba(241,85,50,0.8)]">
            <span className="text-[13px] font-medium opacity-90">OutBox</span>
            <span className="text-[24px] leading-none font-bold sm:text-[30px]">CMS</span>
          </div>
          {CANAIS.map((c, i) => {
            const Icon = c.icon;
            return (
              <div
                key={c.label}
                className="apn-pin absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5 text-center"
                style={{ left: `${c.x}%`, top: `${c.y}%`, "--d": 200 + i * 140 } as CSSProperties}
              >
                <span className="flex size-12 items-center justify-center rounded-2xl shadow-sm sm:size-14" style={{ background: c.t, color: c.c }}>
                  <Icon className="size-6" aria-hidden />
                </span>
                <span className="max-w-[110px] text-[12px] leading-tight font-medium text-[var(--ink-2)] sm:text-[13px]">{c.label}</span>
              </div>
            );
          })}
        </div>
      </In>
    </Frame>
  );
}

/* ════════════════════ 4. como um artigo nasce (sequência real) ════════════════════ */

const JORNADA = [
  { t: "Pesquisa a procura", d: "Sugestões do Google, Search Console do seu site e época do ano", c: "var(--g-green)", tint: "var(--t-green)", icon: Search },
  { t: "Escolhe a pauta", d: "Temas com busca real na sua cidade e no seu segmento", c: "var(--g-blue)", tint: "var(--t-blue)", icon: Lightbulb },
  { t: "Escreve com fontes", d: "A IA pesquisa fontes oficiais e escreve no tom da sua marca", c: "var(--g-blue)", tint: "var(--t-blue)", icon: FileText },
  { t: "Confere SEO e GEO", d: "Checklist que só libera com nota 100 nos dois", c: "var(--g-green)", tint: "var(--t-green)", icon: CheckCircle2 },
  { t: "Você aprova", d: "No celular, pelo Telegram ou pela área do cliente", c: "var(--ob)", tint: "#fdeee9", icon: Send },
  { t: "Publica em tudo", d: "Site, Google Empresas, Instagram e LinkedIn", c: "var(--g-red)", tint: "var(--t-red)", icon: Globe },
  { t: "Mede o resultado", d: "Painel com o que foi ao ar e o que trouxe procura", c: "#e37400", tint: "var(--t-yellow)", icon: BarChart3 },
];

const PASSO_MS = 3400;

/** Mini tela de cada passo, no painel grande à direita. */
function PassoTela({ i }: { i: number }) {
  const linha = "rounded-full bg-[var(--soft-2)]";
  switch (i) {
    case 0:
      return (
        <div className="w-full max-w-[420px]">
          <div className="flex h-12 items-center gap-3 rounded-full border border-[var(--line)] bg-white px-4 shadow-[0_1px_6px_rgba(32,33,36,0.15)]">
            <Search className="size-4 text-[var(--muted)]" aria-hidden />
            <span className="text-[15px]">consultoria contábil</span>
          </div>
          <ul className="mt-2 overflow-hidden rounded-2xl bg-white py-1 shadow-[0_8px_24px_-12px_rgba(32,33,36,0.3)]">
            {["para MEI", "preço", "online", "em campinas"].map((x, k) => (
              <li key={x} className="apn-step-in flex items-center gap-3 px-4 py-2 text-[14.5px]" style={{ animationDelay: `${150 + k * 120}ms` }}>
                <Search className="size-3.5 shrink-0 text-[#9aa0a6]" aria-hidden />
                <span>
                  consultoria contábil <b className="font-semibold">{x}</b>
                </span>
              </li>
            ))}
          </ul>
          <p className="apn-step-in mt-3 flex items-center gap-2 rounded-xl bg-[var(--t-green)] px-3 py-2 text-[13px] text-[#0d652d]" style={{ animationDelay: "700ms" }}>
            <TrendingUp className="size-4" aria-hidden /> Search Console: “contabilidade para MEI” subiu no último mês
          </p>
        </div>
      );
    case 1:
      return (
        <div className="grid w-full max-w-[420px] gap-2.5">
          {[
            { t: "Contabilidade para MEI: o que muda em 2027", tag: "O Google sugere", c: "green", on: true },
            { t: "Quanto custa um contador para pequena empresa", tag: "Pergunta frequente", c: "blue" },
            { t: "Imposto de renda: prazos e multas em Campinas", tag: "Busca local", c: "red" },
          ].map((x, k) => (
            <div key={x.t} className={cx("apn-step-in rounded-2xl border bg-white p-3.5", x.on ? "border-[var(--g-blue)] shadow-[0_8px_24px_-14px_rgba(26,115,232,0.6)]" : "border-[var(--line)]")} style={{ animationDelay: `${k * 140}ms` }}>
              <p className="text-[15px] leading-snug font-semibold">{x.t}</p>
              <p className="mt-1.5 inline-flex rounded-full px-2.5 py-0.5 text-[12px] font-medium" style={{ background: `var(--t-${x.c})`, color: `var(--g-${x.c})` }}>
                {x.tag}
              </p>
            </div>
          ))}
        </div>
      );
    case 2:
      return (
        <div className="w-full max-w-[420px] rounded-2xl bg-white p-5 shadow-[0_8px_24px_-14px_rgba(32,33,36,0.35)]">
          <p className="text-[16px] font-semibold">Contabilidade para MEI: o que muda em 2027</p>
          <div className="mt-3 space-y-2">
            {[100, 92, 96, 70].map((w, k) => (
              <span key={k} className={cx("apn-type block h-2.5", linha)} style={{ width: `${w}%`, animationDelay: `${200 + k * 260}ms` }} />
            ))}
          </div>
          <p className="mt-4 text-[12.5px] text-[var(--muted)]">Fontes encontradas</p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {["gov.br", "Receita Federal", "Sebrae"].map((x, k) => (
              <span key={x} className="apn-step-in inline-flex items-center gap-1 rounded-full bg-[var(--t-blue)] px-2.5 py-1 text-[12px] text-[#174ea6]" style={{ animationDelay: `${1300 + k * 150}ms` }}>
                <Globe className="size-3" aria-hidden /> {x}
              </span>
            ))}
          </div>
        </div>
      );
    case 3:
      return (
        <div className="flex w-full max-w-[420px] items-center justify-center gap-6 rounded-2xl bg-white p-6 shadow-[0_8px_24px_-14px_rgba(32,33,36,0.35)]">
          {[
            { l: "SEO", c: "var(--g-blue)" },
            { l: "GEO", c: "var(--g-green)" },
          ].map((x) => (
            <div key={x.l} className="flex flex-col items-center">
              <svg viewBox="0 0 100 100" className="size-28" aria-hidden>
                <circle cx="50" cy="50" r="42" fill="none" stroke="var(--soft-2)" strokeWidth="9" />
                <circle className="apn-ring-draw" cx="50" cy="50" r="42" fill="none" stroke={x.c} strokeWidth="9" strokeLinecap="round" strokeDasharray="264" transform="rotate(-90 50 50)" />
                <text x="50" y="58" textAnchor="middle" fontSize="24" fontWeight="700" fill="var(--ink)">
                  100
                </text>
              </svg>
              <span className="mt-1 text-[15px] font-semibold">{x.l}</span>
            </div>
          ))}
        </div>
      );
    case 4:
      return (
        <div className="w-full max-w-[420px] rounded-2xl bg-white p-4 shadow-[0_8px_24px_-14px_rgba(32,33,36,0.35)]">
          <p className="flex items-center gap-2 text-[13px] text-[var(--muted)]">
            <Send className="size-4 text-[#229ed9]" aria-hidden /> Telegram, agora
          </p>
          <p className="apn-step-in mt-2 text-[15px] leading-snug">
            <b>Artigo pronto para aprovar:</b> “Contabilidade para MEI: o que muda em 2027”. SEO 100, GEO 100.
          </p>
          <div className="apn-step-in mt-3 flex gap-2" style={{ animationDelay: "350ms" }}>
            <span className="apn-tap rounded-full bg-[var(--g-green)] px-4 py-2 text-[13.5px] font-medium text-white">Aprovar</span>
            <span className="rounded-full bg-[var(--soft-2)] px-4 py-2 text-[13.5px] font-medium">Pedir ajuste</span>
          </div>
          <p className="apn-step-in mt-3 flex items-center gap-1.5 text-[13px] font-medium text-[var(--g-green)]" style={{ animationDelay: "1400ms" }}>
            <Check className="size-4" aria-hidden /> Aprovado. Vai ao ar amanhã às 9h.
          </p>
        </div>
      );
    case 5:
      return (
        <div className="grid w-full max-w-[420px] grid-cols-2 gap-2.5">
          {[
            { l: "Blog no site", i: Globe, c: "var(--g-blue)", t: "var(--t-blue)" },
            { l: "Google Empresas", i: Store, c: "var(--g-red)", t: "var(--t-red)" },
            { l: "Instagram", i: Camera, c: "#e37400", t: "var(--t-yellow)" },
            { l: "LinkedIn", i: BriefcaseBusiness, c: "#0a66c2", t: "var(--t-blue)" },
          ].map((x, k) => {
            const Icon = x.i;
            return (
              <div key={x.l} className="apn-step-in rounded-2xl bg-white p-3.5 shadow-[0_8px_24px_-16px_rgba(32,33,36,0.35)]" style={{ animationDelay: `${k * 180}ms` }}>
                <span className="flex size-9 items-center justify-center rounded-xl" style={{ background: x.t, color: x.c }}>
                  <Icon className="size-[18px]" aria-hidden />
                </span>
                <p className="mt-2 text-[14px] font-semibold">{x.l}</p>
                <p className="flex items-center gap-1 text-[12px] font-medium text-[var(--g-green)]">
                  <Check className="size-3.5" aria-hidden /> Publicado
                </p>
              </div>
            );
          })}
        </div>
      );
    default:
      return (
        <div className="w-full max-w-[420px] rounded-2xl bg-white p-5 shadow-[0_8px_24px_-14px_rgba(32,33,36,0.35)]">
          <p className="text-[14px] font-semibold">Aparições no Google</p>
          <div className="mt-4 flex h-32 items-end gap-2">
            {[22, 30, 26, 38, 44, 52, 61, 70, 84, 100].map((h, k) => (
              <span key={k} className="apn-bar-up flex-1 rounded-t-md bg-[var(--g-yellow)]" style={{ height: `${h}%`, animationDelay: `${k * 70}ms`, opacity: 0.45 + k * 0.055 }} />
            ))}
          </div>
          <p className="mt-3 text-[12.5px] text-[var(--muted)]">Ilustração do acompanhamento mês a mês no painel</p>
        </div>
      );
  }
}

export function Jornada({ on }: SlideProps) {
  const [ativo, setAtivo] = useState(0);
  const [pausa, setPausa] = useState(false);
  useEffect(() => {
    if (!on) {
      setAtivo(0);
      return;
    }
    if (pausa || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setAtivo((a) => (a + 1) % JORNADA.length), ativo === 0 ? PASSO_MS + 700 : PASSO_MS);
    return () => clearTimeout(t);
  }, [on, ativo, pausa]);
  const passo = JORNADA[ativo];
  const Icon = passo.icon;
  return (
    <Frame className="lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
      <div>
        <Title className={T}>Como cada artigo nasce</Title>
        <Lead>Sete passos que antes tomavam dias de uma equipe. No OutBox CMS, a máquina faz o trabalho pesado e você só decide.</Lead>
        <ol className="mt-6 grid gap-1" onMouseEnter={() => setPausa(true)} onMouseLeave={() => setPausa(false)}>
          {JORNADA.map((p, k) => {
            const sel = k === ativo;
            const PIcon = p.icon;
            return (
              <In key={p.t} as="li" d={300 + k * 70}>
                <button
                  type="button"
                  onClick={() => setAtivo(k)}
                  aria-current={sel ? "step" : undefined}
                  className={cx("relative flex w-full cursor-pointer items-center gap-3 overflow-hidden rounded-2xl px-3 py-2 text-left transition-colors duration-300", sel ? "bg-[var(--soft)]" : "hover:bg-[var(--soft)]")}
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-xl text-[14px] font-bold transition-colors duration-300" style={sel ? { background: p.c, color: "#fff" } : { background: p.tint, color: p.c }}>
                    {sel ? <PIcon className="size-[18px]" aria-hidden /> : k + 1}
                  </span>
                  <span className="min-w-0">
                    <span className={cx("block text-[16px] leading-tight", sel ? "font-semibold text-[var(--ink)]" : "text-[var(--ink-2)]")}>{p.t}</span>
                  </span>
                  {sel && on && !pausa ? (
                    <span key={`p-${ativo}`} className="apn-prog absolute right-3 bottom-0 left-3 h-[3px] rounded-full" style={{ background: p.c, animationDuration: `${ativo === 0 ? PASSO_MS + 700 : PASSO_MS}ms` }} aria-hidden />
                  ) : null}
                </button>
              </In>
            );
          })}
        </ol>
      </div>

      <In d={250}>
        <div className="relative flex min-h-[420px] flex-col overflow-hidden rounded-[32px] p-6 transition-colors duration-700 sm:p-8 lg:min-h-[560px]" style={{ background: passo.tint }}>
          {/* círculos decorativos nas 4 cores, girando devagar */}
          <svg viewBox="0 0 200 200" className="apn-orbit pointer-events-none absolute -top-16 -right-16 size-72 opacity-60" aria-hidden>
            <circle cx="100" cy="100" r="80" fill="none" stroke="var(--g-blue)" strokeWidth="1.5" strokeDasharray="40 210" />
            <circle cx="100" cy="100" r="80" fill="none" stroke="var(--g-red)" strokeWidth="1.5" strokeDasharray="40 210" strokeDashoffset="-62" />
            <circle cx="100" cy="100" r="80" fill="none" stroke="var(--g-yellow)" strokeWidth="1.5" strokeDasharray="40 210" strokeDashoffset="-124" />
            <circle cx="100" cy="100" r="80" fill="none" stroke="var(--g-green)" strokeWidth="1.5" strokeDasharray="40 210" strokeDashoffset="-186" />
          </svg>
          <div className="relative flex items-center gap-3">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-white shadow-sm" style={{ color: passo.c }}>
              <Icon className="size-6" aria-hidden />
            </span>
            <div>
              <p className="text-[13px] font-medium" style={{ color: passo.c }}>
                Passo {ativo + 1} de {JORNADA.length}
              </p>
              <p className="text-[20px] leading-tight font-semibold sm:text-[22px]">{passo.t}</p>
              <p key={`d-${ativo}`} className="apn-step-in mt-0.5 text-[14.5px] leading-snug text-[var(--ink-2)]">{passo.d}</p>
            </div>
          </div>
          <div key={ativo} className="apn-step relative flex flex-1 items-center justify-center py-6">
            <PassoTela i={ativo} />
          </div>
          <div className="relative flex gap-1.5" aria-hidden>
            {JORNADA.map((p, k) => (
              <span key={p.t} className="h-1.5 flex-1 rounded-full transition-colors duration-500" style={{ background: k <= ativo ? p.c : "rgba(32,33,36,0.1)" }} />
            ))}
          </div>
        </div>
      </In>
    </Frame>
  );
}

/* ════════════════════ 5. pesquisa de demanda ════════════════════ */

const SUGESTOES = ["implante dentário preço", "implante dentário dói", "implante dentário quanto tempo dura", "implante dentário em campinas", "implante dentário vale a pena"];

export function Demanda({ on }: SlideProps) {
  const { typed, done } = useTyping("implante dentário", on, { delay: 800, speed: 70 });
  const impr = useCount(140, on, { delay: 1400 });
  return (
    <Frame>
      <div>
        <Title className={T}>Antes de escrever, o sistema pergunta ao Google</Title>
        <Lead>
          Nenhum artigo nasce de achismo. O CMS consulta, em tempo real, como as pessoas estão digitando no Google, o que já faz o site do cliente aparecer no Search Console e o que está em alta no Google Trends. A pauta sai de procura real.
        </Lead>
        <In d={260} className="mt-7 flex flex-wrap gap-2">
          <Chip tone="blue" icon={<Search className="size-3.5" aria-hidden />}>Sugestões do Google</Chip>
          <Chip tone="green" icon={<BarChart3 className="size-3.5" aria-hidden />}>Google Search Console</Chip>
          <Chip tone="yellow" icon={<TrendingUp className="size-3.5" aria-hidden />}>Google Trends</Chip>
        </In>
      </div>
      <div className="grid gap-4">
        <In d={200}>
          <Card className="overflow-hidden">
            <div className="flex h-14 items-center gap-3 px-5">
              <Search className="size-5 text-[var(--muted)]" aria-hidden />
              <span className="text-[17px]">
                {typed}
                <span className="apn-caret" />
              </span>
            </div>
            <ul className="border-t border-[var(--line)] py-2">
              {SUGESTOES.map((s, i) => (
                <li
                  key={s}
                  className={cx("flex items-center gap-3 px-5 py-2 text-[15px] transition-all duration-500", done ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0")}
                  style={{ transitionDelay: `${i * 120}ms` }}
                >
                  <Search className="size-4 text-[#9aa0a6]" aria-hidden />
                  <span>
                    {typed}
                    <b className="font-semibold">{s.slice(typed.length)}</b>
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        </In>
        <In d={380} className="grid grid-cols-2 gap-4">
          <Card className="p-4">
            <p className="text-[13px] text-[var(--muted)]">Search Console</p>
            <p className="mt-1 text-[28px] leading-none font-bold text-[var(--g-green)]">{impr}</p>
            <p className="mt-1 text-[13px] leading-snug text-[var(--muted)]">aparições no mês para uma busca na posição 9: quase na primeira página</p>
            <svg viewBox="0 0 120 30" className="mt-2 h-8 w-full" aria-hidden>
              <path d="M0 26 L20 24 L40 25 L60 18 L80 14 L100 8 L120 3" fill="none" stroke="var(--g-green)" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </Card>
          <Card className="p-4">
            <p className="text-[13px] text-[var(--muted)]">Google Trends</p>
            <svg viewBox="0 0 120 50" className="mt-2 h-14 w-full" aria-hidden>
              <path d="M0 40 C15 38 20 30 30 33 S50 20 60 26 S80 8 92 14 S110 4 120 6" fill="none" stroke="var(--g-blue)" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
            <p className="text-[13px] leading-snug text-[var(--muted)]">Curva de 12 meses no estado do cliente, a um clique de cada pauta</p>
          </Card>
        </In>
      </div>
    </Frame>
  );
}

/* ════════════════════ 6. notas SEO e GEO ════════════════════ */

function Ring({ label, color, on }: { label: string; color: string; on: boolean }) {
  const v = useCount(100, on, { delay: 600, duration: 1600 });
  const r = 46;
  const len = 2 * Math.PI * r;
  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 110 110" className="apn-ring size-[132px] sm:size-[160px]" aria-hidden>
        <circle cx="55" cy="55" r={r} fill="none" stroke="var(--soft-2)" strokeWidth="9" />
        <circle
          className="val"
          cx="55"
          cy="55"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={len}
          strokeDashoffset={on ? 0 : len}
          transform="rotate(-90 55 55)"
        />
        <text x="55" y="63" textAnchor="middle" fontSize="28" fontWeight="700" fill="var(--ink)">
          {v}
        </text>
      </svg>
      <p className="mt-2 text-[16px] font-semibold">{label}</p>
    </div>
  );
}

const CHECKS = [
  "Resposta direta de 40 a 60 palavras no primeiro parágrafo",
  "Palavra-chave no título, no começo do texto e na descrição",
  "Perguntas frequentes como as pessoas digitam",
  "Fontes oficiais citadas com dado verificável",
  "Dados estruturados para o Google e para as IAs",
  "Empresa, serviço e cidade bem identificados no texto",
];

export function Notas({ on }: SlideProps) {
  return (
    <Frame>
      <div>
        <Title className={T}>Nota 100 em SEO e GEO em cada artigo</Title>
        <Lead>
          Cada artigo passa por um checklist automático: SEO para ranquear no Google e GEO para ser citado pelas IAs. Se algum item falha, o próprio sistema reescreve o trecho até fechar a nota. Nada vai ao ar pela metade.
        </Lead>
        <In as="ul" d={260} className="mt-7 grid gap-2.5">
          {CHECKS.map((c, i) => (
            <li key={c} className="flex items-start gap-2.5 text-[15.5px] text-[var(--ink-2)]">
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[var(--g-green)]" style={{ transitionDelay: `${i * 80}ms` }} aria-hidden />
              {c}
            </li>
          ))}
        </In>
      </div>
      <In d={200}>
        <Card className="flex flex-wrap items-center justify-center gap-8 p-8 sm:gap-12 sm:p-10">
          <Ring label="SEO" color="var(--g-blue)" on={on} />
          <Ring label="GEO" color="var(--g-green)" on={on} />
          <p className="w-full text-center text-[14px] text-[var(--muted)]">SEO: aparecer no Google. GEO: ser a fonte citada por ChatGPT, Gemini e pelo resumo com IA do Google.</p>
        </Card>
      </In>
    </Frame>
  );
}

/* ════════════════════ 7. sincronismo ════════════════════ */

export function Sincronismo({ on }: SlideProps) {
  const split = useAfter(on, 1100);
  const saidas = [
    { label: "Blog no site", sub: "Artigo completo com FAQ", icon: Globe, c: "var(--g-blue)", t: "var(--t-blue)" },
    { label: "Google Empresas", sub: "Novidade com busca local", icon: Store, c: "var(--g-red)", t: "var(--t-red)" },
    { label: "Instagram", sub: "Carrossel e story", icon: Camera, c: "#e37400", t: "var(--t-yellow)" },
    { label: "LinkedIn", sub: "Post para decisores", icon: BriefcaseBusiness, c: "#0a66c2", t: "var(--t-blue)" },
  ];
  return (
    <Frame>
      <div>
        <Title className={T}>Um artigo vira quatro publicações</Title>
        <Lead>
          O sincronismo é o coração do sistema. Quando o artigo entra no ar, o CMS adapta o texto para cada canal: uma novidade no Google Empresas com o termo que mais se busca na sua cidade, um carrossel com as cores da sua marca, um post para o LinkedIn. Mesma mensagem, formato certo em cada lugar.
        </Lead>
      </div>
      <In d={200}>
        <div className="relative grid gap-4">
          <Card className={cx("relative z-10 mx-auto w-full max-w-[360px] p-4 transition-all duration-700", split ? "scale-95 opacity-90" : "")}>
            <div className="flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-xl bg-[#fdeee9] text-[var(--ob)]">
                <FileText className="size-5" aria-hidden />
              </span>
              <div>
                <p className="text-[13px] text-[var(--muted)]">Artigo aprovado</p>
                <p className="text-[15.5px] leading-snug font-semibold">Quanto custa abrir uma empresa em 2027</p>
              </div>
            </div>
          </Card>
          <div className="grid grid-cols-2 gap-3">
            {saidas.map((s, i) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.label}
                  className={cx("rounded-[20px] border border-[var(--line)] bg-white p-4 transition-all duration-700", split ? "translate-y-0 opacity-100" : "-translate-y-10 opacity-0")}
                  style={{ transitionDelay: `${i * 130}ms` }}
                >
                  <span className="flex size-10 items-center justify-center rounded-xl" style={{ background: s.t, color: s.c }}>
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <p className="mt-2.5 text-[15px] font-semibold">{s.label}</p>
                  <p className="text-[13px] text-[var(--muted)]">{s.sub}</p>
                  <p className="mt-2 flex items-center gap-1 text-[12.5px] font-medium text-[var(--g-green)]">
                    <Check className="size-3.5" aria-hidden /> Publicado
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </In>
    </Frame>
  );
}

/* ════════════════════ 8. Google Empresas ════════════════════ */

export function GoogleEmpresas({ on }: SlideProps) {
  return (
    <Frame>
      <div>
        <Title className={T}>Google Empresas vivo e completo</Title>
        <Lead>
          Perfil parado perde posição no mapa. O CMS publica novidades toda semana a partir dos artigos, acompanha impressões, ligações, rotas e cliques no site, e guia a equipe por um checklist de otimização até o perfil ficar completo.
        </Lead>
        <In as="ul" d={260} className="mt-7 grid gap-3 sm:grid-cols-2">
          {[
            { i: Bell, t: "Novidades semanais automáticas" },
            { i: CheckCircle2, t: "Checklist de otimização do perfil" },
            { i: Star, t: "Avaliações acompanhadas" },
            { i: BarChart3, t: "Desempenho no painel" },
          ].map(({ i: Icon, t }) => (
            <li key={t} className="flex items-center gap-3 rounded-2xl bg-[var(--soft)] px-4 py-3 text-[15px]">
              <Icon className="size-5 text-[var(--g-red)]" aria-hidden />
              {t}
            </li>
          ))}
        </In>
      </div>
      <In d={200}>
        <PhotoPhone src="/img/apn/loja.webp" alt="Dona de loja de decoração na porta da loja">
        <Phone>
          <div className="px-4 pb-5">
            <p className="text-[18px] font-semibold">Sua empresa</p>
            <p className="flex items-center gap-1 text-[13px] text-[var(--muted)]">
              5,0
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-3 fill-[var(--g-yellow)] text-[var(--g-yellow)]" aria-hidden />
              ))}
              Loja de decoração
            </p>
            <div className="mt-3 grid grid-cols-4 gap-1.5 text-center text-[11px] text-[#174ea6]">
              {[
                { i: PhoneCall, t: "Ligar" },
                { i: Navigation, t: "Rotas" },
                { i: Globe, t: "Site" },
                { i: MessageCircle, t: "Mensagem" },
              ].map(({ i: Icon, t }) => (
                <span key={t} className="flex flex-col items-center gap-1 rounded-xl bg-[var(--t-blue)] py-2">
                  <Icon className="size-4" aria-hidden />
                  {t}
                </span>
              ))}
            </div>
            <div className={cx("mt-4 rounded-2xl border border-[var(--line)] p-3 transition-all duration-700", on ? "opacity-100" : "opacity-0")} style={{ transitionDelay: "900ms" }}>
              <p className="text-[11.5px] text-[var(--muted)]">Novidade publicada pelo OutBox CMS</p>
              <div className="mt-2 h-24 rounded-xl bg-[linear-gradient(135deg,#fce8e6,#fef7e0)]" />
              <p className="mt-2 text-[13px] leading-snug">Procurando loja de decoração em Campinas? Veja 7 ideias para decorar a sala gastando pouco.</p>
              <span className="mt-2 inline-block rounded-full bg-[var(--g-blue)] px-3 py-1 text-[12px] font-medium text-white">Saiba mais</span>
            </div>
          </div>
        </Phone>
        </PhotoPhone>
      </In>
    </Frame>
  );
}

/* ════════════════════ 9. automações ════════════════════ */

const DIAS = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];

export function Automacoes({ on }: SlideProps) {
  const msg = useAfter(on, 1900);
  return (
    <Frame>
      <div>
        <Title className={T}>Automação que trabalha enquanto você atende</Title>
        <Lead>
          Você define quantos artigos por mês, em quais dias e em que horário. O sistema escolhe a pauta, escreve, gera a capa e manda para aprovação no Telegram. Um toque em Aprovar e tudo vai ao ar no horário marcado, no site e nos canais.
        </Lead>
        <In as="ul" d={260} className="mt-7 grid gap-2.5 text-[15.5px] text-[var(--ink-2)]">
          {["Agenda por cliente: dias, horário e quantidade", "Capa gerada com a identidade visual do cliente", "Aprovar, pedir ajuste ou cancelar em um toque", "Programa diário de posts para o Instagram"].map((t) => (
            <li key={t} className="flex items-start gap-2.5">
              <Check className="mt-0.5 size-5 shrink-0 text-[var(--g-blue)]" aria-hidden />
              {t}
            </li>
          ))}
        </In>
      </div>
      <In d={200} className="grid gap-4">
        <div className="relative">
          <Photo src="/img/apn/padaria.webp" alt="Dono de padaria no balcão olhando o celular" className="aspect-[16/9] w-full" />
        </div>
        <Card className="p-5">
          <p className="flex items-center gap-2 text-[14px] font-medium text-[var(--muted)]">
            <CalendarDays className="size-4 text-[var(--g-blue)]" aria-hidden /> Agenda da semana
          </p>
          <div className="mt-3 grid grid-cols-7 gap-1.5">
            {DIAS.map((d, i) => {
              const filled = [1, 3, 5].includes(i);
              return (
                <div key={d} className="text-center">
                  <p className="text-[12px] text-[var(--muted)]">{d}</p>
                  <div
                    className={cx("mt-1.5 h-16 rounded-xl transition-all duration-500", filled && on ? "bg-[var(--t-blue)]" : "bg-[var(--soft)]")}
                    style={{ transitionDelay: `${700 + i * 120}ms` }}
                  >
                    {filled ? (
                      <span className={cx("block pt-2 text-[11px] font-medium text-[#174ea6] transition-opacity duration-500", on ? "opacity-100" : "opacity-0")} style={{ transitionDelay: `${900 + i * 120}ms` }}>
                        9h
                        <FileText className="mx-auto mt-1 size-4" aria-hidden />
                      </span>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
        <Card className={cx("p-4 transition-all duration-700", msg ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0")}>
          <p className="flex items-center gap-2 text-[13px] text-[var(--muted)]">
            <Send className="size-4 text-[#229ed9]" aria-hidden /> Telegram, agora
          </p>
          <p className="mt-2 text-[15px] leading-snug">
            <b>Novo artigo pronto:</b> “Pão de fermentação natural: por que dura mais”. Nota SEO 100, GEO 100. Vai ao ar amanhã às 9h.
          </p>
          <div className="mt-3 flex gap-2">
            <span className="rounded-full bg-[var(--g-green)] px-4 py-1.5 text-[13px] font-medium text-white">Aprovar</span>
            <span className="rounded-full bg-[var(--soft-2)] px-4 py-1.5 text-[13px] font-medium">Pedir ajuste</span>
          </div>
        </Card>
      </In>
    </Frame>
  );
}

/* ════════════════════ 10. área do cliente ════════════════════ */

export function AreaCliente({ on }: SlideProps) {
  const pick = useAfter(on, 2000);
  return (
    <Frame>
      <div>
        <Title className={T}>Sua empresa no controle, pelo celular</Title>
        <Lead>
          Cada cliente tem a própria área, com login individual. Ali ele aprova artigos, pede ajustes, acompanha o que foi publicado e sugere temas. Ao sugerir, o sistema compara o tema com o que as pessoas buscam no Google e propõe versões com mais chance de serem encontradas.
        </Lead>
        <In d={260} className="mt-7 flex flex-wrap gap-2">
          <Chip tone="blue">Para aprovar</Chip>
          <Chip tone="green">Publicados</Chip>
          <Chip tone="yellow">Sugerir temas</Chip>
          <Chip tone="ink">Funciona como app no celular</Chip>
        </In>
      </div>
      <In d={200}>
        <PhotoPhone src="/img/apn/clinica.webp" alt="Dentista aprovando um artigo pelo celular na recepção da clínica">
        <Phone>
          <div className="px-4 pb-5">
            <p className="text-[12px] text-[var(--muted)]">Sugerir temas</p>
            <p className="mt-1 text-[15px] font-semibold">Escolha a versão do tema</p>
            {[
              { t: "Clareamento dental: quanto custa em 2026", r: "É assim que as pessoas perguntam quando estão decidindo" },
              { t: "Clareamento dental dói? O que esperar", r: "Dúvida comum antes de marcar a consulta" },
            ].map((s, i) => (
              <div
                key={s.t}
                className={cx("mt-2.5 rounded-2xl border p-3 transition-all duration-500", i === 0 && pick ? "border-[var(--g-blue)] bg-[var(--t-blue)]" : "border-[var(--line)]")}
              >
                <p className="text-[13.5px] leading-snug font-semibold">{s.t}</p>
                <p className="mt-1 text-[12px] text-[var(--muted)]">{s.r}</p>
                {i === 0 ? (
                  <p className="mt-2 flex items-center gap-1 rounded-lg bg-[var(--t-green)] px-2 py-1 text-[11.5px] text-[#0d652d]">
                    <TrendingUp className="size-3" aria-hidden /> O Google sugere essa busca
                  </p>
                ) : null}
              </div>
            ))}
            <span className={cx("mt-3 block rounded-full bg-[var(--ink)] py-2.5 text-center text-[13px] font-medium text-white transition-opacity", pick ? "opacity-100" : "opacity-40")}>Enviar tema escolhido</span>
          </div>
        </Phone>
        </PhotoPhone>
      </In>
    </Frame>
  );
}

/* ════════════════════ 11. gestão ════════════════════ */

export function Gestao({ on }: SlideProps) {
  const artigos = useCount(14, on);
  const posts = useCount(37, on);
  const sites = useCount(20, on);
  const barras = [3, 5, 2, 7, 4, 6, 8, 5, 9, 7, 10, 8];
  return (
    <Frame>
      <div>
        <Title className={T}>Gestão com números de verdade</Title>
        <Lead>
          O painel mostra, por cliente e por canal, o que foi ao ar, o que está agendado, o que espera aprovação e como cada canal evoluiu. A equipe da OutBox enxerga a operação inteira, e você recebe a prova do trabalho, não promessa.
        </Lead>
        <In d={260} className="mt-7 grid grid-cols-3 gap-3">
          {[
            { v: artigos, l: "artigos no ar em novembro", c: "var(--g-blue)" },
            { v: posts, l: "posts no Instagram em 30 dias", c: "#e37400" },
            { v: sites, l: "sites de clientes no sistema", c: "var(--g-green)" },
          ].map((k) => (
            <div key={k.l} className="rounded-2xl bg-[var(--soft)] p-4">
              <p className="text-[32px] leading-none font-bold" style={{ color: k.c }}>
                {k.v}
              </p>
              <p className="mt-1.5 text-[13px] leading-snug text-[var(--muted)]">{k.l}</p>
            </div>
          ))}
        </In>
        <In d={340} as="p" className="mt-3 text-[12.5px] text-[var(--muted)]">
          Números do painel do OutBox CMS, somando os clientes da OutBox.
        </In>
      </div>
      <In d={200}>
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <p className="text-[15px] font-semibold">O que foi ao ar, por canal</p>
            <span className="flex gap-2 text-[12px] text-[var(--muted)]">
              <span className="flex items-center gap-1"><i className="size-2 rounded-full bg-[var(--g-blue)]" />Blog</span>
              <span className="flex items-center gap-1"><i className="size-2 rounded-full bg-[var(--g-red)]" />Google</span>
              <span className="flex items-center gap-1"><i className="size-2 rounded-full bg-[var(--g-yellow)]" />Instagram</span>
            </span>
          </div>
          <div className="mt-5 flex h-44 items-end gap-1.5">
            {barras.map((b, i) => (
              <div key={i} className="flex flex-1 flex-col justify-end gap-0.5">
                <span className="apn-grow block rounded-t bg-[var(--g-yellow)]" style={{ height: `${b * 5}px`, "--d": i * 60 } as CSSProperties} />
                <span className="apn-grow block bg-[var(--g-red)]" style={{ height: `${Math.max(1, b - 4) * 4}px`, "--d": i * 60 + 100 } as CSSProperties} />
                <span className="apn-grow block rounded-b bg-[var(--g-blue)]" style={{ height: `${(b % 4) * 5 + 4}px`, "--d": i * 60 + 200 } as CSSProperties} />
              </div>
            ))}
          </div>
          <div className="mt-5 grid grid-cols-3 gap-2 text-[13px]">
            {[
              { t: "Artigos para aprovar", v: "5", c: "var(--ob)" },
              { t: "Posts para aprovar", v: "0", c: "var(--g-blue)" },
              { t: "Ajustes pedidos", v: "0", c: "var(--g-green)" },
            ].map((x) => (
              <div key={x.t} className="rounded-xl bg-[var(--soft)] px-3 py-2">
                <p className="text-[var(--muted)]">{x.t}</p>
                <p className="text-[20px] font-bold" style={{ color: x.c }}>
                  {x.v}
                </p>
              </div>
            ))}
          </div>
        </Card>
      </In>
    </Frame>
  );
}

/* ════════════════════ 12. diagnóstico e sites ════════════════════ */

export function Diagnostico({ on }: SlideProps) {
  const scores = [
    { l: "Desempenho", c: "var(--g-green)" },
    { l: "Acessibilidade", c: "var(--g-green)" },
    { l: "Boas práticas", c: "var(--g-green)" },
    { l: "SEO", c: "var(--g-green)" },
  ];
  return (
    <Frame>
      <div>
        <Title className={T}>Diagnóstico completo em minutos</Title>
        <Lead>
          O CMS gera um relatório do site e da presença no Google de qualquer empresa: velocidade, SEO, preparo para as IAs e o Perfil da Empresa. Cada problema já vem com a correção. É o mesmo padrão que a OutBox usa nos sites que entrega: nota máxima no PageSpeed do Google.
        </Lead>
      </div>
      <In d={200}>
        <Card className="p-6">
          <p className="flex items-center gap-2 text-[14px] text-[var(--muted)]">
            <Gauge className="size-4 text-[var(--g-green)]" aria-hidden /> PageSpeed Insights, site entregue pela OutBox
          </p>
          <div className="mt-5 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {scores.map((s, i) => (
              <ScoreDial key={s.l} label={s.l} color={s.c} on={on} delay={600 + i * 150} />
            ))}
          </div>
          <div className="mt-6 grid gap-2">
            {[
              { p: "Sem resposta direta no topo da página", f: "Resposta de 40 a 60 palavras adicionada" },
              { p: "Perfil do Google sem novidades há 60 dias", f: "Novidades semanais ativadas" },
            ].map((x, i) => (
              <div key={x.p} className={cx("grid gap-1 rounded-xl bg-[var(--soft)] p-3 text-[13.5px] transition-all duration-700 sm:grid-cols-2", on ? "opacity-100" : "opacity-0")} style={{ transitionDelay: `${1400 + i * 300}ms` }}>
                <span className="flex items-start gap-1.5 text-[#a50e0e]">
                  <X className="mt-0.5 size-4 shrink-0" aria-hidden /> {x.p}
                </span>
                <span className="flex items-start gap-1.5 text-[#0d652d]">
                  <Check className="mt-0.5 size-4 shrink-0" aria-hidden /> {x.f}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </In>
    </Frame>
  );
}

function ScoreDial({ label, color, on, delay }: { label: string; color: string; on: boolean; delay: number }) {
  const v = useCount(100, on, { delay, duration: 1400 });
  const r = 30;
  const len = 2 * Math.PI * r;
  return (
    <div className="flex flex-col items-center text-center">
      <svg viewBox="0 0 72 72" className="size-[72px]" aria-hidden>
        <circle cx="36" cy="36" r={r} fill="var(--t-green)" stroke="var(--t-green)" strokeWidth="5" />
        <circle
          cx="36"
          cy="36"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={len}
          strokeDashoffset={len - (len * v) / 100}
          transform="rotate(-90 36 36)"
        />
        <text x="36" y="42" textAnchor="middle" fontSize="18" fontWeight="700" fill="#0d652d">
          {v}
        </text>
      </svg>
      <p className="mt-1.5 text-[13px] text-[var(--muted)]">{label}</p>
    </div>
  );
}

/* ════════════════════ 13. comparação ════════════════════ */

const COMPARA = [
  { a: "Pauta escolhida no achismo", b: "Pauta com procura real no Google e no Search Console" },
  { a: "Texto genérico, igual ao do concorrente", b: "Texto no tom da marca, com fontes oficiais" },
  { a: "SEO conferido quando dá tempo", b: "Nota 100 em SEO e GEO antes de publicar" },
  { a: "Cada canal feito à mão, um por vez", b: "Um artigo vira blog, Google, Instagram e LinkedIn" },
  { a: "Aprovação por e-mail e planilha", b: "Aprovação em um toque, no celular" },
  { a: "Relatório quando você pede", b: "Painel aberto, com tudo o que foi ao ar" },
];

export function Comparacao({ on }: SlideProps) {
  return (
    <div className="mx-auto flex min-h-full w-full max-w-[1240px] flex-col justify-center px-5 pt-6 pb-10 sm:px-10 lg:py-10">
      <Title className={T}>O que muda em relação ao jeito comum</Title>
      <In d={200} className="mt-8 overflow-hidden rounded-[24px] border border-[var(--line)]">
        <div className="grid grid-cols-2 bg-[var(--soft)] text-[14px] font-semibold sm:text-[15px]">
          <p className="px-4 py-3 text-[var(--muted)] sm:px-6">Marketing de busca comum</p>
          <p className="flex items-center gap-2 px-4 py-3 text-[var(--ob-ink)] sm:px-6">
            <span className="size-2 rounded-full bg-[var(--ob)]" /> Com o OutBox CMS
          </p>
        </div>
        {COMPARA.map((r, i) => (
          <div
            key={r.a}
            className={cx("grid grid-cols-2 border-t border-[var(--line)] text-[14px] leading-snug transition-all duration-500 sm:text-[16px]", on ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0")}
            style={{ transitionDelay: `${500 + i * 110}ms` }}
          >
            <p className="flex items-start gap-2 px-4 py-3.5 text-[var(--muted)] sm:px-6">
              <X className="mt-0.5 size-4 shrink-0 text-[#9aa0a6]" aria-hidden />
              {r.a}
            </p>
            <p className="flex items-start gap-2 bg-[#fffaf8] px-4 py-3.5 font-medium text-[var(--ink)] sm:px-6">
              <Check className="mt-0.5 size-4 shrink-0 text-[var(--g-green)]" aria-hidden />
              {r.b}
            </p>
          </div>
        ))}
      </In>
    </div>
  );
}

/* ════════════════════ 14. resultados ════════════════════ */

export function Resultados({ on }: SlideProps) {
  const itens = [
    { i: Search, c: "var(--g-blue)", t: "var(--t-blue)", h: "Mais buscas levando ao seu site", p: "Artigos para o que as pessoas realmente digitam, publicados com constância." },
    { i: MapPin, c: "var(--g-red)", t: "var(--t-red)", h: "Mais presença no mapa", p: "Perfil completo e ativo, com novidades na busca local da sua cidade." },
    { i: Sparkles, c: "var(--g-green)", t: "var(--t-green)", h: "Citado pelas IAs", p: "Conteúdo no formato que ChatGPT, Gemini e o Google usam como fonte." },
    { i: MousePointerClick, c: "#e37400", t: "var(--t-yellow)", h: "Mais contatos", p: "Ligações, rotas, mensagens e cliques no site acompanhados no painel." },
  ];
  return (
    <Frame className="lg:grid-cols-[1.05fr_1fr]">
      <div>
        <Title className={T}>Os resultados que o sistema gera</Title>
        <Lead>Constância e qualidade são o que o Google recompensa. O OutBox CMS entrega as duas, todo mês, sem depender de alguém lembrar.</Lead>
        <div className="mt-7 grid gap-3 sm:grid-cols-2">
          {itens.map((x, k) => {
            const Icon = x.i;
            return (
              <In key={x.h} d={300 + k * 130}>
                <div className="flex h-full gap-3 rounded-[20px] bg-[var(--soft)] p-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl" style={{ background: x.t, color: x.c }}>
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-[16px] leading-snug font-semibold">{x.h}</span>
                    <span className="mt-1 block text-[14px] leading-snug text-[var(--muted)]">{x.p}</span>
                  </span>
                </div>
              </In>
            );
          })}
        </div>
      </div>
      <In d={200} className="relative">
        <Photo src="/img/apn/showroom.webp" alt="Empresária fechando negócio com um casal de clientes" className="aspect-[4/3] w-full lg:aspect-[4/5] lg:max-h-[580px]" />
        <div className={cx("relative mx-3 -mt-16 rounded-[20px] bg-white p-4 text-[14.5px] leading-snug text-[var(--ink-2)] shadow-[0_20px_50px_-24px_rgba(32,33,36,0.5)] transition-all duration-700 sm:mx-6 lg:absolute lg:right-6 lg:bottom-6 lg:left-6 lg:mx-0 lg:mt-0", on ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0")} style={{ transitionDelay: "1100ms" }}>
          <p className="flex items-center gap-2 text-[13px] font-medium text-[var(--g-green)]">
            <TrendingUp className="size-4" aria-hidden /> Exemplo real do Search Console
          </p>
          <p className="mt-1">A busca “diferença entre site e landing page” passou de 0 para 15 aparições em um mês num site da OutBox, e virou pauta.</p>
        </div>
      </In>
    </Frame>
  );
}

/* ════════════════════ 15. próximas atualizações ════════════════════ */

const ROADMAP = [
  { i: Radar, c: "var(--g-green)", t: "Monitor de citações em IA", p: "Saber quando ChatGPT e Gemini citam a sua empresa." },
  { i: MapPin, c: "var(--g-red)", t: "Ranking no mapa por bairro", p: "Sua posição no Google Maps em cada região da cidade." },
  { i: Star, c: "var(--g-yellow)", t: "Respostas às avaliações", p: "Respostas sugeridas pela IA, aprovadas por você." },
  { i: Search, c: "var(--g-blue)", t: "Termos do Perfil da Empresa", p: "As palavras que levam clientes ao seu perfil viram pauta." },
  { i: Video, c: "var(--g-red)", t: "Vídeos curtos dos artigos", p: "Reels e Shorts gerados a partir do conteúdo aprovado." },
  { i: MessageCircle, c: "var(--g-green)", t: "Aprovação pelo WhatsApp", p: "Aprovar e acompanhar sem sair da conversa." },
  { i: FileText, c: "var(--g-blue)", t: "Relatório mensal automático", p: "Resumo do mês enviado para você, pronto para compartilhar." },
  { i: Lightbulb, c: "var(--g-yellow)", t: "Curva do Google Trends na pauta", p: "Picos de procura do ano direto no planejamento." },
];

export function Futuro({ on }: SlideProps) {
  return (
    <div className="mx-auto flex min-h-full w-full max-w-[1240px] flex-col justify-center px-5 pt-6 pb-10 sm:px-10 lg:py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <Title className={T}>O que vem por aí</Title>
        <In d={200}>
          <Chip tone="ob" icon={<Bot className="size-3.5" aria-hidden />}>
            Atualizações contínuas
          </Chip>
        </In>
      </div>
      <Lead>O OutBox CMS evolui continuamente. Estas são as próximas frentes em desenvolvimento.</Lead>
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {ROADMAP.map((r, i) => {
          const Icon = r.i;
          return (
            <div
              key={r.t}
              className={cx("rounded-[20px] border border-dashed border-[var(--line)] bg-white p-4 transition-all duration-500", on ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0")}
              style={{ transitionDelay: `${450 + i * 90}ms` }}
            >
              <Icon className="size-6" style={{ color: r.c }} aria-hidden />
              <p className="mt-3 text-[16px] leading-snug font-semibold">{r.t}</p>
              <p className="mt-1 text-[14px] leading-snug text-[var(--muted)]">{r.p}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ════════════════════ 16. investimento (planos do site, mesma fonte da página Google Empresas) ════════════════════ */

const ORDEM_PLANOS = ["essencial", "crescimento", "autoridade"] as const;

export function Investimento({ on }: SlideProps) {
  const planos = ORDEM_PLANOS.map((id) => GE_PLANOS.find((p) => p.id === id)!);
  const wa = (texto: string) => `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(`Olá, Felipe! Vi a apresentação do OutBox CMS e quero o ${texto}.`)}`;
  return (
    <div className="mx-auto flex min-h-full w-full max-w-[1240px] flex-col justify-center px-5 pt-4 pb-10 sm:px-10 lg:py-4">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <Title className="text-[34px] sm:text-[42px] lg:text-[46px]">Escolha o plano da sua empresa</Title>
        <In d={200} className="flex flex-wrap gap-2">
          {GE_ITENS_COMUNS.map((t) => (
            <Chip key={t} tone="ink" icon={<Check className="size-3.5 text-[var(--g-green)]" aria-hidden />}>
              {t}
            </Chip>
          ))}
        </In>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3 lg:items-start">
        {planos.map((p, k) => {
          const d = p.destaque;
          return (
            <div
              key={p.id}
              className={cx(
                "relative flex flex-col rounded-[28px] p-5 transition-all duration-700",
                d ? "bg-[var(--ink)] text-white shadow-[0_30px_60px_-30px_rgba(32,33,36,0.7)] max-lg:order-first max-lg:mt-3" : "border border-[var(--line)] bg-white",
                on ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
              )}
              style={{ transitionDelay: `${450 + k * 140}ms` }}
            >
              {d ? (
                <span className="absolute -top-3 left-6 rounded-full bg-[var(--ob)] px-3 py-1 text-[12.5px] font-semibold text-black">Recomendado</span>
              ) : null}
              <p className={cx("text-[14px]", d ? "text-white/70" : "text-[var(--muted)]")}>{p.perfil}</p>
              <p className="mt-1 text-[22px] font-bold">{p.nome}</p>
              <p className="mt-3 flex items-baseline gap-1">
                <span className="text-[36px] leading-none font-bold tracking-tight">{formatarReais(p.preco)}</span>
                <span className={cx("text-[15px]", d ? "text-white/70" : "text-[var(--muted)]")}>/mês</span>
              </p>
              <p className={cx("mt-2 text-[14.5px]", d ? "text-white/80" : "text-[var(--ink-2)]")}>
                <b className="font-semibold">{p.artigos} artigos por mês</b>, cerca de {formatarReais(p.porArtigo)} por artigo
              </p>
              <p className={cx("mt-3 text-[14.5px] leading-snug", d ? "text-white/75" : "text-[var(--muted)]")}>{p.resumo}</p>
              {d ? (
                <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1.5 text-[13.5px]">
                  {GE_ITENS_AUTORIDADE.map((t) => (
                    <li key={t} className="flex items-start gap-2">
                      <Check className="mt-0.5 size-4 shrink-0 text-[var(--g-yellow)]" aria-hidden />
                      {t}
                    </li>
                  ))}
                </ul>
              ) : null}
              <a
                href={wa(`${p.nome} (${p.artigos} artigos por mês)`)}
                target="_blank"
                rel="noreferrer"
                className={cx(
                  "mt-auto inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-5 pt-0 text-[15px] font-medium transition-colors",
                  d ? "mt-5 bg-[var(--ob)] text-black hover:bg-[#ff6a47]" : "mt-5 bg-[var(--soft-2)] text-[var(--ink)] hover:bg-[var(--line)]",
                )}
              >
                <MessageCircle className="size-4" aria-hidden />
                Quero o {p.nome.replace("Plano ", "")}
              </a>
            </div>
          );
        })}
      </div>

      <In d={900} className="mt-4 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <div className="flex flex-col gap-3 rounded-[24px] bg-[var(--t-blue)] p-4 sm:flex-row sm:items-start sm:gap-6 sm:p-5">
          <div className="shrink-0">
            <p className="text-[14px] text-[#174ea6]">Implantação, uma vez só</p>
            <p className="text-[32px] leading-tight font-bold text-[#0b3d91]">{formatarReais(GE_IMPLANTACAO.valor)}</p>
            <p className="mt-1 max-w-[30ch] text-[13.5px] text-[#174ea6]">{GE_IMPLANTACAO.pagamento}</p>
          </div>
          <ul className="grid gap-1 text-[13.5px] leading-snug text-[#0b3d91]">
            {GE_IMPLANTACAO.inclui.map((t) => (
              <li key={t} className="flex items-start gap-2">
                <Check className="mt-0.5 size-4 shrink-0" aria-hidden />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-[24px] bg-[var(--soft)] p-4 text-[13.5px] leading-snug text-[var(--ink-2)] sm:p-5">
          <p className="text-[15px] font-semibold text-[var(--ink)]">Formas de pagamento e contrato</p>
          <p className="mt-1.5">{GE_CONDICOES.pagamento}</p>
          <p className="mt-1.5">{GE_CONDICOES.contrato}</p>
          <p className="mt-1.5">Troca de plano de um mês para o outro, para subir ou descer.</p>
        </div>
      </In>
    </div>
  );
}

/* ════════════════════ 16. fechamento ════════════════════ */

export function Fechamento({ on }: SlideProps) {
  const wa = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent("Olá, Felipe! Vi a apresentação do OutBox CMS e quero conversar.")}`;
  return (
    <Frame>
      <div>
        <Title className="text-[40px] sm:text-[56px] lg:text-[68px]">Seu próximo cliente já está procurando</Title>
        <Lead>
          O OutBox CMS foi pensado por Felipe Melo para resolver um problema simples: empresas boas que não aparecem no Google. Hoje ele cuida da presença de 20 marcas, todos os dias, com método, tecnologia e prova de resultado.
        </Lead>
        <In d={300} className="mt-8 flex flex-wrap gap-3">
          <a
            href={wa}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-full bg-[var(--ob)] px-6 text-[16px] font-medium text-black transition-colors hover:bg-[#ff6a47]"
          >
            <MessageCircle className="size-5" aria-hidden />
            Falar com o Felipe no WhatsApp
          </a>
          <a href="/" className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-full bg-[var(--soft-2)] px-6 text-[16px] font-medium text-[var(--ink)] transition-colors hover:bg-[var(--line)]">
            <Globe className="size-5" aria-hidden />
            outboxgroup.com.br
          </a>
        </In>
      </div>
      <In d={200} className="relative mx-auto w-full max-w-[460px]">
        <div aria-hidden className="absolute -inset-5 rounded-[40px] bg-[radial-gradient(circle_at_30%_20%,rgba(241,85,50,0.22),transparent_60%),radial-gradient(circle_at_80%_80%,rgba(26,115,232,0.18),transparent_55%)] blur-2xl" />
        <div className="apn-photo relative aspect-[4/5] w-full shadow-[0_40px_80px_-40px_rgba(32,33,36,0.6)]">
          <Image src="/img/felipe-retrato.jpg" alt="Felipe Melo, fundador da OutBox" fill sizes="(min-width: 1024px) 460px, 92vw" className="object-cover" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
          <div className="absolute right-6 bottom-6 left-6 text-white">
            <p className="text-[26px] leading-tight font-bold">Felipe Melo</p>
            <p className="mt-1 text-[15px] text-white/80">Fundador da OutBox e idealizador do OutBox CMS</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Atendimento próximo", "IA com método", "Resultado medido"].map((t) => (
                <span key={t} className="rounded-full bg-white/15 px-3 py-1 text-[12.5px] backdrop-blur">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className={cx("absolute -top-4 -right-3 rounded-[20px] bg-white px-4 py-3 text-center shadow-[0_16px_40px_-18px_rgba(32,33,36,0.5)] transition-all duration-700", on ? "scale-100 opacity-100" : "scale-75 opacity-0")} style={{ transitionDelay: "900ms" }}>
          <span className="block text-[30px] leading-none font-bold text-[var(--ob)]">15</span>
          <span className="mt-1 block text-[12px] text-[var(--muted)]">anos de estrada</span>
        </div>
      </In>
    </Frame>
  );
}

/* ════════════════════ final: mensagem ════════════════════ */

export function Mensagem({ on }: SlideProps) {
  return (
    <div className="relative flex min-h-[calc(100dvh-150px)] w-full flex-col items-center justify-center overflow-hidden px-5 py-10 text-center sm:px-10">
      {/* as quatro cores do Google flutuando ao fundo */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {[
          { c: "var(--g-blue)", x: "6%", y: "10%", s: 340, d: "0s" },
          { c: "var(--g-red)", x: "70%", y: "2%", s: 300, d: "-3s" },
          { c: "var(--g-yellow)", x: "74%", y: "58%", s: 360, d: "-6s" },
          { c: "var(--g-green)", x: "2%", y: "60%", s: 320, d: "-9s" },
        ].map((b) => (
          <span
            key={b.c}
            className="apn-blob absolute rounded-full opacity-[0.14] blur-[90px]"
            style={{ left: b.x, top: b.y, width: b.s, height: b.s, background: b.c, animationDelay: b.d }}
          />
        ))}
      </div>
      <In d={0} className="relative">
        <span className="flex justify-center gap-2" aria-hidden>
          {["blue", "red", "yellow", "green"].map((c, k) => (
            <i key={c} className={cx("size-3 rounded-full transition-transform duration-500", on ? "scale-100" : "scale-0")} style={{ background: `var(--g-${c})`, transitionDelay: `${200 + k * 90}ms` }} />
          ))}
        </span>
      </In>
      <div className="relative mt-8 flex flex-col items-center">
        <Title as="h2" bar={false} className="max-w-[16ch] text-[44px] sm:text-[64px] lg:text-[84px]">
          Quem é encontrado é escolhido
        </Title>
      </div>
      <Lead className="mx-auto max-w-[48ch] text-center" d={500}>
        Todos os dias, alguém na sua cidade procura exatamente o que você faz. O seu trabalho merece ser encontrado. A partir de hoje, a OutBox cuida para que seja.
      </Lead>
      <In d={800} className="relative mt-10 flex flex-col items-center gap-3">
        <Image src="/brand/outbox-horizontal-preto.svg" alt="OutBox" width={170} height={42} className="h-9 w-auto" />
        <p className="flex items-center gap-2.5 text-[15px] text-[var(--muted)]">
          <Image src={FOTO_MINI} alt="" width={36} height={36} className="size-9 rounded-full object-cover" />
          Obrigado pela atenção. Felipe Melo e equipe OutBox
        </p>
      </In>
    </div>
  );
}

export const SLIDES = [
  { id: "capa", nav: "Capa", C: Capa },
  { id: "busca", nav: "A busca mudou", C: BuscaMudou },
  { id: "sistema", nav: "Um sistema, todos os canais", C: Hub },
  { id: "jornada", nav: "Como cada artigo nasce", C: Jornada },
  { id: "demanda", nav: "Pesquisa de demanda", C: Demanda },
  { id: "notas", nav: "Nota 100 em SEO e GEO", C: Notas },
  { id: "sincronismo", nav: "Sincronismo entre canais", C: Sincronismo },
  { id: "google-empresas", nav: "Google Empresas", C: GoogleEmpresas },
  { id: "automacao", nav: "Automações", C: Automacoes },
  { id: "area-do-cliente", nav: "Área do cliente", C: AreaCliente },
  { id: "gestao", nav: "Gestão e painel", C: Gestao },
  { id: "diagnostico", nav: "Diagnóstico", C: Diagnostico },
  { id: "comparacao", nav: "O que muda", C: Comparacao },
  { id: "resultados", nav: "Resultados", C: Resultados },
  { id: "futuro", nav: "Próximas atualizações", C: Futuro },
  { id: "contato", nav: "Quem criou e contato", C: Fechamento },
  { id: "investimento", nav: "Planos e investimento", C: Investimento },
  { id: "mensagem", nav: "Mensagem final", C: Mensagem },
] as const;
