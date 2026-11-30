import type { Metadata, Viewport } from "next";
import Image, { getImageProps } from "next/image";
import localFont from "next/font/local";
import BuscaViva from "@/components/gsm/BuscaViva";
import Diagnostico from "@/components/gsm/Diagnostico";
import Depoimentos3D from "@/components/gsm/Depoimentos3D";
import { Logo } from "@/components/gsm/Logo";
import WhatsFlutuante from "@/components/gsm/WhatsFlutuante";
import { CLIENTES, FAQ, GSM, LINK_COMPRA, LUGARES, NUMEROS, OFERTA, SEMANAS } from "@/components/gsm/conteudo";
import { AntesDepois, Celular, SeloGarantia, TelaBuscador, TelaHoje, TelaNota, TelaTarefa } from "@/components/gsm/Telas";
import { SITE } from "@/lib/site";
import "@/components/gsm/gsm.css";

/** Google Sans (OFL, Google Fonts), servida pelo próprio site. */
const googleSans = localFont({
  src: "../../fonts/GoogleSans-latin.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--gsm-font",
  display: "swap",
  fallback: ["Roboto", "Arial", "sans-serif"],
});

const URL_PAGINA = `${SITE.url}${GSM.rota}`;
const TITULO = "Google Sem Mistério: SEO e GEO em até 30 dias para o seu negócio";
const DESCRICAO =
  "Método com app para qualquer negócio aparecer no Google, no Google Maps e nas respostas das IAs. em até 30 dias, com 15 minutos por dia e sem termos difíceis. Faça o diagnóstico grátis.";

export const metadata: Metadata = {
  title: { absolute: TITULO },
  description: DESCRICAO,
  alternates: { canonical: URL_PAGINA },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: URL_PAGINA,
    siteName: SITE.name,
    title: TITULO,
    description: DESCRICAO,
    images: [{ url: GSM.og, width: 1200, height: 630, alt: "Google Sem Mistério: SEO e GEO em até 30 dias" }],
  },
  twitter: { card: "summary_large_image", title: TITULO, description: DESCRICAO, images: [GSM.og] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

const { props: fotoCapa } = getImageProps({ src: "/img/gsm/padaria-horizontal.webp", alt: "", width: 1600, height: 1067, sizes: "(min-width: 1280px) 720px, 56vw", quality: 75 });

const preco = GSM.preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

function JsonLd() {
  const dados = [
    {
      "@context": "https://schema.org",
      "@type": "Course",
      "@id": `${URL_PAGINA}#curso`,
      name: `${GSM.nome}: ${GSM.subtitulo}`,
      description: DESCRICAO,
      url: URL_PAGINA,
      inLanguage: "pt-BR",
      image: `${SITE.url}${GSM.og}`,
      provider: { "@type": "Organization", "@id": `${SITE.url}/#empresa`, name: SITE.name, url: SITE.url },
      creator: { "@type": "Person", name: "Felipe Melo", url: `${SITE.url}/felipemelo`, image: `${SITE.url}/img/gsm/felipe-melo.webp`, jobTitle: "Fundador da OutBox Group" },
      educationalLevel: "Iniciante",
      teaches: ["SEO local", "GEO (otimização para IAs)", "Perfil da Empresa no Google", "Pesquisa de demanda", "Conteúdo com IA"],
      timeRequired: "P30D",
      offers: {
        "@type": "Offer",
        price: GSM.preco,
        priceCurrency: "BRL",
        availability: "https://schema.org/InStock",
        url: `${URL_PAGINA}#oferta`,
        category: "Pagamento único",
      },
      hasCourseInstance: {
        "@type": "CourseInstance",
        courseMode: "Online",
        courseWorkload: "PT20M",
        courseSchedule: { "@type": "Schedule", repeatCount: 30, repeatFrequency: "Daily" },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.pergunta, acceptedAnswer: { "@type": "Answer", text: f.resposta } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "OutBox Group", item: SITE.url },
        { "@type": "ListItem", position: 2, name: GSM.nome, item: URL_PAGINA },
      ],
    },
  ];
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dados) }} />;
}

const Barra = () => (
  <div className="gsm-cores" aria-hidden="true">
    <i />
    <i />
    <i />
    <i />
  </div>
);

const Check = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m5 12 4.5 4.5L19 7" />
  </svg>
);

const ICONES = [
  // busca
  <svg key="b" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>,
  // pino
  <svg key="p" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>,
  // conversa
  <svg key="c" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 5h16v11H9l-5 4z" /><path d="M8 10h8M8 13h5" /></svg>,
];

export default function Page() {
  let dia = 0;
  return (
    <div className={`gsm-lp ${googleSans.variable}`}>
      <JsonLd />
      <header className="gsm-topo">
        <div className="gsm-wrap gsm-topo__in">
          <a href={GSM.rota} className="gsm-marca" aria-label="Google Sem Mistério, início">
            <Logo />
          </a>
          <a href="#oferta" className="gsm-btn gsm-btn--primary gsm-topo__cta">
            Quero o método
          </a>
        </div>
      </header>

      <main>
        <section className="gsm-hero" aria-labelledby="gsm-titulo">
          <div className="gsm-wrap gsm-hero__grade">
            <div className="gsm-hero__texto">
              <p className="gsm-chip">SEO + GEO em até 30 dias, com app</p>
              <h1 id="gsm-titulo">Seu negócio no Google, sem mistério.</h1>
              <p className="gsm-lead">
                O app que mostra, dia a dia, o que fazer para o seu negócio aparecer no Google, no Maps e nas respostas das IAs. 15 minutos por dia,
                sem termos difíceis.
              </p>
              <div className="gsm-hero__acoes">
                <a href="#oferta" className="gsm-btn gsm-btn--primary gsm-btn--grande">
                  Quero o app por {preco}
                </a>
                <a href="#diagnostico" className="gsm-btn gsm-btn--secundario gsm-btn--grande">
                  Fazer o diagnóstico grátis
                </a>
              </div>
              <ul className="gsm-confianca">
                <li>
                  <span className="gsm-confianca__icone gsm-confianca__icone--verde">7</span>7 dias de garantia
                </li>
                <li>
                  <span className="gsm-confianca__icone">15</span>minutos por dia
                </li>
                <li>
                  <span className="gsm-confianca__icone gsm-confianca__icone--azul">19</span>empresas já usam o método
                </li>
              </ul>
            </div>
            <div className="gsm-hero__visual">
              {/* No computador, a foto; no celular, só o app (a foto nem é baixada). */}
              <picture className="gsm-hero__foto">
                <source media="(min-width: 1024px)" srcSet={fotoCapa.srcSet} sizes={fotoCapa.sizes} />
                <img
                  src="data:image/gif;base64,R0lGODlhAQABAAAAACw="
                  alt="Dona de padaria sorrindo no balcão enquanto acompanha no celular o progresso do seu negócio"
                  width={1600}
                  height={1067}
                  fetchPriority="high"
                  decoding="async"
                />
              </picture>
              <Celular className="gsm-hero__cel" rotulo="Tela inicial do app Google Sem Mistério: dia 8 de 30, tarefa de hoje e nota 62 de 100">
                <TelaHoje />
              </Celular>
            </div>
          </div>
        </section>

        <section className="gsm-clientes" aria-labelledby="gsm-clientes-titulo">
          <div className="gsm-wrap">
            <div className="gsm-clientes__topo">
              <div>
                <p className="gsm-chip gsm-chip--verde">Método testado na prática</p>
                <h2 id="gsm-clientes-titulo">19 empresas já aparecem no Google com o método da OutBox</h2>
                <Barra />
                <p className="gsm-lead">
                  O Google Sem Mistério é o mesmo método que a OutBox aplica todos os dias com o OutBox CMS. Agora ele cabe no seu celular.
                </p>
              </div>
              <ul className="gsm-numeros">
                {NUMEROS.map((n) => (
                  <li key={n.rotulo}>
                    <b>{n.valor}</b>
                    <span>{n.rotulo}</span>
                  </li>
                ))}
              </ul>
            </div>
            <ul className="gsm-clientes__lista">
              {CLIENTES.map((c, k) => (
                <li key={c.nome}>
                  <span className={`gsm-clientes__sigla gsm-clientes__sigla--${k % 4}`} aria-hidden="true">
                    {c.nome.replace(/^(Dra?\. )/, "").split(/[\s&]+/).filter(Boolean).slice(0, 2).map((p) => p[0]).join("").toUpperCase()}
                  </span>
                  <span className="gsm-clientes__info">
                    <b>{c.nome}</b>
                    <span>{c.segmento}</span>
                    <span className="gsm-clientes__cidade">{c.cidade}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="gsm-secao" aria-labelledby="gsm-lugares">
          <div className="gsm-wrap gsm-lugares-grade">
            <div>
              <h2 id="gsm-lugares">Hoje o cliente procura em três lugares</h2>
              <Barra />
              <p className="gsm-lead">
                Quem não aparece nesses três lugares fica de fora justamente quando a pessoa está pronta para comprar. Instagram sozinho não resolve.
              </p>
              <ul className="gsm-lugares">
                {LUGARES.map((l, i) => (
                  <li key={l.titulo}>
                    <span className={`gsm-lugares__icone gsm-lugares__icone--${i}`}>{ICONES[i]}</span>
                    <div>
                      <h3>
                        {l.titulo} <span className="gsm-mudo">({l.sigla})</span>
                      </h3>
                      <p>{l.texto}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="gsm-lugares__demo">
              <BuscaViva />
              <p className="gsm-legenda">As sugestões do Google mostram as palavras exatas que o seu cliente usa. O app ensina a usar isso a seu favor.</p>
            </div>
          </div>
        </section>

        <section id="app" className="gsm-secao gsm-secao--suave" aria-labelledby="gsm-app-titulo">
          <div className="gsm-wrap">
            <div className="gsm-cabeca">
              <h2 id="gsm-app-titulo">Você leva o app que faz o trabalho com você</h2>
              <Barra />
              <p className="gsm-lead">
                Nada de curso parado ou e-book esquecido. O app diz o que fazer hoje, entrega o material pronto e mede a sua evolução até o dia 30.
              </p>
            </div>
            <ol className="gsm-telas">
              <li>
                <Celular rotulo="Tela Hoje: progresso do dia 8 de 30, dias feitos e tarefa de hoje">
                  <TelaHoje />
                </Celular>
                <h3>Uma tarefa por dia</h3>
                <p>Você abre e já sabe o que fazer. Leva de 15 a 30 minutos.</p>
              </li>
              <li>
                <Celular rotulo="Tela da tarefa do dia 8 com passos marcados">
                  <TelaTarefa />
                </Celular>
                <h3>Passo a passo de marcar</h3>
                <p>Cada passo explicado, com o porquê. Marcou, avançou.</p>
              </li>
              <li>
                <Celular rotulo="Buscador de demanda mostrando o que as pessoas procuram sobre pizzaria em Marília">
                  <TelaBuscador />
                </Celular>
                <h3>O que a sua cidade procura</h3>
                <p>O buscador mostra as buscas reais sobre o seu serviço, de graça.</p>
              </li>
              <li>
                <Celular rotulo="Diagnóstico com nota 38 no dia 1 e 86 no dia 30">
                  <TelaNota />
                </Celular>
                <h3>Sua evolução em números</h3>
                <p>Diagnóstico no dia 1 e no dia 30. Você vê o quanto melhorou.</p>
              </li>
            </ol>
            <div className="gsm-cta-faixa">
              <a href="#oferta" className="gsm-btn gsm-btn--primary gsm-btn--grande">
                Quero o app por {preco}
              </a>
              <span className="gsm-mudo">Pagamento único. Acesso por 1 ano.</span>
            </div>
          </div>
        </section>

        <section className="gsm-secao" aria-labelledby="gsm-ad-titulo">
          <div className="gsm-wrap">
            <div className="gsm-cabeca">
              <h2 id="gsm-ad-titulo">O que muda no seu perfil em até 30 dias</h2>
              <Barra />
              <p className="gsm-lead">É assim que o cliente vê o seu negócio quando procura no mapa. Fotos, avaliações, horário e novidades fazem ele escolher você.</p>
            </div>
            <AntesDepois />
            <p className="gsm-legenda gsm-legenda--centro">Exemplo ilustrativo de um perfil antes e depois de seguir o método.</p>
          </div>
        </section>

        <section className="gsm-secao gsm-secao--suave" aria-labelledby="gsm-como-titulo">
          <div className="gsm-wrap">
            <div className="gsm-cabeca">
              <h2 id="gsm-como-titulo">Como funciona</h2>
              <Barra />
            </div>
            <ol className="gsm-passos-como">
              <li>
                <span className="gsm-passos-como__num">1</span>
                <h3>Faça o diagnóstico</h3>
                <p>Em 2 minutos você descobre a sua nota de 0 a 100 e o que está faltando.</p>
              </li>
              <li>
                <span className="gsm-passos-como__num">2</span>
                <h3>Siga o app por até 30 dias</h3>
                <p>15 minutos por dia: perfil, pesquisa do que o cliente procura e conteúdo com IA.</p>
              </li>
              <li>
                <span className="gsm-passos-como__num">3</span>
                <h3>Seja encontrado</h3>
                <p>Seu negócio passa a aparecer no Google, no Maps e nas respostas das IAs. E você sabe manter.</p>
              </li>
            </ol>
          </div>
        </section>

        <section id="diagnostico" className="gsm-secao" aria-labelledby="gsm-diag-titulo">
          <div className="gsm-wrap gsm-diag-grade">
            <div className="gsm-diag-intro">
              <h2 id="gsm-diag-titulo">Descubra em 2 minutos se o Google te encontra</h2>
              <Barra />
              <p className="gsm-lead">
                Responda 10 perguntas de sim ou não sobre o seu negócio e receba uma nota de 0 a 100, com os três primeiros ajustes que fazem diferença.
              </p>
              <p className="gsm-mudo gsm-pequeno">Grátis, sem cadastro. A nota aparece aqui mesmo.</p>
            </div>
            <Diagnostico />
          </div>
        </section>

        <section id="trilha" className="gsm-secao gsm-secao--suave" aria-labelledby="gsm-trilha-titulo">
          <div className="gsm-wrap">
            <div className="gsm-cabeca">
              <h2 id="gsm-trilha-titulo">Até 30 dias, um passo por dia</h2>
              <Barra />
              <p className="gsm-lead">Tudo o que você vai fazer dentro do app, na ordem. Quem se dedica mais termina antes: o ritmo é seu.</p>
            </div>
            <ol className="gsm-semanas">
              {SEMANAS.map((s, w) => (
                <li key={s.titulo} className="gsm-semana">
                  <p className="gsm-semana__rotulo">Semana {w + 1}</p>
                  <h3>{s.titulo}</h3>
                  <p className="gsm-mudo">{s.objetivo}</p>
                  <ol className="gsm-dias">
                    {s.dias.map((d) => {
                      dia += 1;
                      return (
                        <li key={d}>
                          <span className="gsm-pino" aria-hidden="true">
                            {String(dia).padStart(2, "0")}
                          </span>
                          <span>
                            <span className="gsm-sr">Dia {dia}: </span>
                            {d}
                          </span>
                        </li>
                      );
                    })}
                  </ol>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <Depoimentos3D />

        <section className="gsm-secao gsm-secao--suave" aria-labelledby="gsm-autor-titulo">
          <div className="gsm-wrap gsm-autor">
            <Image src="/img/gsm/felipe-melo.webp" alt="Felipe Melo, fundador da OutBox Group, de terno azul" width={800} height={1000} sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 92vw" loading="lazy" className="gsm-autor__foto" />
            <div>
              <h2 id="gsm-autor-titulo">Quem criou o método</h2>
              <Barra />
              <p className="gsm-lead">
                Felipe Melo é fundador da OutBox Group, agência de tecnologia de Santa Cruz do Rio Pardo (SP). O Google Sem Mistério é o mesmo método que a
                OutBox aplica nos clientes com o OutBox CMS, o sistema que escreve artigos com nota 100 em SEO e GEO e publica no Google, agora em um app
                para você fazer sozinho.
              </p>
              <p className="gsm-autor__assinatura">
                <b>Felipe Melo</b>
                <span>Fundador da OutBox Group e criador do OutBox CMS</span>
              </p>
            </div>
          </div>
        </section>

        <section id="oferta" className="gsm-oferta-secao" aria-labelledby="gsm-oferta-titulo">
          <div className="gsm-wrap">
            <div className="gsm-oferta">
              <div className="gsm-oferta__esq">
                <p className="gsm-chip gsm-chip--branco">Acesso imediato depois do pagamento</p>
                <h2 id="gsm-oferta-titulo">Tudo o que você leva</h2>
                <ul className="gsm-pilha">
                  {OFERTA.map((o) => (
                    <li key={o.titulo}>
                      <span className="gsm-check">
                        <Check />
                      </span>
                      <span>
                        <b>{o.titulo}</b>
                        <span>{o.texto}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="gsm-oferta__dir">
                <div className="gsm-preco-box">
                  <SeloGarantia />
                  <p className="gsm-preco-box__de">Menos do que um mês de qualquer agência</p>
                  <p className="gsm-preco-box__valor">{preco}</p>
                  <p className="gsm-preco-box__cond">Pagamento único · PIX ou até 12x no cartão</p>
                  <p className="gsm-preco-box__garantia">
                    <b>Garantia de 7 dias.</b> Não gostou, devolvemos 100% do valor, sem perguntas.
                  </p>
                </div>
                <div className="gsm-oferta__compra">
                  <a href={LINK_COMPRA} className="gsm-btn gsm-btn--compra" target={GSM.checkout ? undefined : "_blank"} rel="noopener">
                    Comprar agora por {preco}
                  </a>
                  <p className="gsm-oferta__seguro">Pagamento seguro pelo InfinitePay. O acesso ao app chega no seu e-mail.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="gsm-secao" aria-labelledby="gsm-faq-titulo">
          <div className="gsm-wrap gsm-wrap--texto">
            <h2 id="gsm-faq-titulo">Perguntas frequentes</h2>
            <Barra />
            <div className="gsm-faq">
              {FAQ.map((f) => (
                <details key={f.pergunta}>
                  <summary>{f.pergunta}</summary>
                  <p>{f.resposta}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="gsm-rodape">
        <div className="gsm-wrap">
          <div className="gsm-rodape__grade">
            <div className="gsm-rodape__marca">
              <Logo />
              <p>O app que mostra, dia a dia, o que fazer para o seu negócio aparecer no Google, no Maps e nas respostas das IAs.</p>
            </div>
            <nav className="gsm-rodape__col" aria-label="O método">
              <p className="gsm-rodape__titulo">O método</p>
              <a href="#app">Como é o app</a>
              <a href="#diagnostico">Diagnóstico grátis</a>
              <a href="#trilha">Os 30 dias</a>
              <a href="#oferta">Comprar</a>
            </nav>
            <nav className="gsm-rodape__col" aria-label="OutBox">
              <p className="gsm-rodape__titulo">OutBox</p>
              <a href="/">Site da OutBox</a>
              <a href="/privacidade">Privacidade</a>
              <a href="/termos">Termos de uso</a>
            </nav>
            <div className="gsm-rodape__col">
              <p className="gsm-rodape__titulo">Fale com a gente</p>
              <a href={`https://wa.me/${GSM.whatsapp}`} target="_blank" rel="noopener">
                WhatsApp {SITE.phoneDisplay}
              </a>
              <span>{SITE.email}</span>
            </div>
          </div>
          <div className="gsm-rodape__base">
            <p>
              © {new Date().getFullYear()} {SITE.name}. CNPJ {SITE.cnpj}.
            </p>
            <p>Produto independente, sem vínculo com o Google. Google é marca registrada da Google LLC.</p>
          </div>
        </div>
      </footer>
      <WhatsFlutuante />
    </div>
  );
}
