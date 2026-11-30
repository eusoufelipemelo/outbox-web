import type { Metadata, Viewport } from "next";
import Image from "next/image";
import localFont from "next/font/local";
import BuscaViva from "@/components/gsm/BuscaViva";
import Diagnostico from "@/components/gsm/Diagnostico";
import ListaEspera from "@/components/gsm/ListaEspera";
import { FAQ, GSM, LUGARES, MATERIAIS, SEMANAS } from "@/components/gsm/conteudo";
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
const TITULO = "Google Sem Mistério: SEO e GEO em 30 dias para o seu negócio";
const DESCRICAO =
  "Método de 30 dias para qualquer negócio aparecer no Google, no Google Maps e nas respostas das IAs. 15 minutos por dia, sem termos difíceis. Faça o diagnóstico grátis.";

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
    images: [{ url: GSM.og, width: 1200, height: 630, alt: "Google Sem Mistério: SEO e GEO em 30 dias" }],
  },
  twitter: { card: "summary_large_image", title: TITULO, description: DESCRICAO, images: [GSM.og] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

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
        availability: "https://schema.org/PreOrder",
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
            <span className="gsm-marca__nome">Google Sem Mistério</span>
            <span className="gsm-marca__por">um método OutBox</span>
          </a>
          <a href="#diagnostico" className="gsm-btn gsm-btn--secundario gsm-topo__cta">
            Diagnóstico grátis
          </a>
        </div>
      </header>

      <main>
        <section className="gsm-hero" aria-labelledby="gsm-titulo">
          <div className="gsm-wrap gsm-hero__grade">
            <div className="gsm-hero__texto">
              <p className="gsm-chip">SEO + GEO em 30 dias</p>
              <h1 id="gsm-titulo">Seu negócio aparecendo no Google, sem mistério.</h1>
              <p className="gsm-lead">
                Quando alguém da sua cidade procura o que você vende, quem aparece leva o cliente. Em 30 dias, com 15 minutos por dia, você arruma o
                seu perfil no Google, descobre o que as pessoas procuram e passa a aparecer também nas respostas das IAs.
              </p>
              <BuscaViva />
              <div className="gsm-hero__acoes">
                <a href="#diagnostico" className="gsm-btn gsm-btn--primary">
                  Fazer o diagnóstico grátis
                </a>
                <a href="#trilha" className="gsm-btn gsm-btn--secundario">
                  Ver os 30 dias
                </a>
              </div>
              <p className="gsm-hero__preco">{preco}, pagamento único. Pré-venda em breve.</p>
            </div>
            <figure className="gsm-hero__foto">
              <Image
                src="/img/gsm/padaria.webp"
                alt="Dona de padaria sorrindo no balcão enquanto vê no celular a localização do seu negócio"
                width={1200}
                height={1500}
                priority
                fetchPriority="high"
                sizes="(min-width: 1024px) 440px, (min-width: 640px) 60vw, 92vw"
              />
              <figcaption className="gsm-resultado-local">
                <span className="gsm-resultado-local__nome">Padaria Pão da Vila</span>
                <span className="gsm-resultado-local__nota">
                  4,9 <span aria-hidden="true">★★★★★</span> <span className="gsm-mudo">(128 avaliações)</span>
                </span>
                <span className="gsm-resultado-local__info">
                  <b>Aberto agora</b> · a 600 m de você
                </span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="gsm-secao gsm-secao--suave" aria-labelledby="gsm-lugares">
          <div className="gsm-wrap">
            <h2 id="gsm-lugares">Hoje o cliente procura em três lugares</h2>
            <Barra />
            <p className="gsm-lead gsm-lead--estreito">
              Não basta ter Instagram. Quem não aparece nesses três lugares fica de fora justamente quando a pessoa está pronta para comprar.
            </p>
            <ul className="gsm-lugares">
              {LUGARES.map((l, i) => (
                <li key={l.titulo}>
                  <span className={`gsm-lugares__icone gsm-lugares__icone--${i}`}>{ICONES[i]}</span>
                  <h3>
                    {l.titulo} <span className="gsm-mudo">({l.sigla})</span>
                  </h3>
                  <p>{l.texto}</p>
                </li>
              ))}
            </ul>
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
              <p className="gsm-mudo">Grátis, sem cadastro. A nota aparece aqui mesmo.</p>
            </div>
            <Diagnostico />
          </div>
        </section>

        <section id="trilha" className="gsm-secao gsm-secao--suave" aria-labelledby="gsm-trilha-titulo">
          <div className="gsm-wrap">
            <h2 id="gsm-trilha-titulo">Os 30 dias, um passo por dia</h2>
            <Barra />
            <p className="gsm-lead gsm-lead--estreito">Cada dia traz o passo a passo, o material pronto e um botão para marcar como feito.</p>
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

        <section className="gsm-secao" aria-labelledby="gsm-dentro-titulo">
          <div className="gsm-wrap gsm-dentro">
            <div>
              <h2 id="gsm-dentro-titulo">O que vem dentro</h2>
              <Barra />
              <ul className="gsm-materiais">
                {MATERIAIS.map((m) => (
                  <li key={m.titulo}>
                    <span className="gsm-check">
                      <Check />
                    </span>
                    <span>
                      <b>{m.titulo}.</b> {m.texto}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="gsm-amostras" aria-label="Exemplos do que você encontra na área de membros">
              <article className="gsm-tarefa">
                <div className="gsm-tarefa__meta">
                  <span className="gsm-etiqueta gsm-etiqueta--azul">Dia 08</span>
                  <span className="gsm-etiqueta">Cerca de 15 minutos</span>
                </div>
                <h3>Descubra o que o Google sugere</h3>
                <ul className="gsm-passos">
                  <li className="is-feito">Abra o Google no celular, sem fazer login</li>
                  <li className="is-feito">Digite “[seu serviço] em [sua cidade]”</li>
                  <li>Anote as 5 sugestões que aparecerem</li>
                </ul>
              </article>
              <div className="gsm-comando">
                <p className="gsm-comando__topo">Comando para o ChatGPT, Claude ou Gemini</p>
                <p className="gsm-comando__texto">
                  Escreva a descrição do Perfil da Empresa de uma <mark>padaria</mark> em <mark>Ourinhos, SP</mark>. Use até 750 caracteres, cite{" "}
                  <mark>pão de fermentação natural e bolos sob encomenda</mark> e termine convidando a pessoa a passar na loja.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="gsm-secao gsm-secao--suave" aria-labelledby="gsm-quem-titulo">
          <div className="gsm-wrap">
            <h2 id="gsm-quem-titulo">Feito para quem atende a sua cidade</h2>
            <Barra />
            <p className="gsm-lead gsm-lead--estreito">Comércio, clínica, oficina, salão, loja ou prestador de serviço: o caminho é o mesmo.</p>
            <ul className="gsm-fotos">
              <li>
                <Image src="/img/gsm/dentista.webp" alt="Dentista mostrando no celular para a recepcionista o perfil da clínica" width={1600} height={1200} sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 92vw" loading="lazy" />
                <p>Clínicas e profissionais de saúde</p>
              </li>
              <li>
                <Image src="/img/gsm/oficina.webp" alt="Mecânico na porta da oficina conferindo o celular" width={1200} height={1500} sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 92vw" loading="lazy" />
                <p>Oficinas e prestadores de serviço</p>
              </li>
              <li>
                <Image src="/img/gsm/salao.webp" alt="Dona de salão de beleza trabalhando no notebook antes de abrir" width={1600} height={1200} sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 92vw" loading="lazy" />
                <p>Salões, lojas e comércio local</p>
              </li>
            </ul>
          </div>
        </section>

        <section className="gsm-secao" aria-labelledby="gsm-autor-titulo">
          <div className="gsm-wrap gsm-autor">
            <Image src="/img/gsm/felipe-melo.webp" alt="Felipe Melo, fundador da OutBox Group, de terno azul" width={800} height={1000} sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 92vw" loading="lazy" className="gsm-autor__foto" />
            <div>
              <h2 id="gsm-autor-titulo">Quem criou o método</h2>
              <Barra />
              <p className="gsm-lead">
                Felipe Melo é fundador da OutBox Group, agência de tecnologia de Santa Cruz do Rio Pardo (SP). O Google Sem Mistério é o mesmo método que a
                OutBox aplica nos clientes com o OutBox CMS, o sistema que escreve artigos com nota 100 em SEO e GEO e publica no Google, agora em formato
                para você fazer sozinho.
              </p>
              <p className="gsm-autor__assinatura">
                <b>Felipe Melo</b>
                <span>Fundador da OutBox Group e criador do OutBox CMS</span>
              </p>
            </div>
          </div>
        </section>

        <section id="oferta" className="gsm-secao gsm-secao--azul" aria-labelledby="gsm-oferta-titulo">
          <div className="gsm-wrap gsm-oferta">
            <div className="gsm-oferta__info">
              <h2 id="gsm-oferta-titulo">Entre na lista da pré-venda</h2>
              <Barra />
              <p className="gsm-preco">
                {preco} <span>pagamento único</span>
              </p>
              <ul className="gsm-materiais gsm-materiais--compacto">
                <li><span className="gsm-check"><Check /></span><span>Acesso por 1 ano à área de membros, com as atualizações</span></li>
                <li><span className="gsm-check"><Check /></span><span>PIX ou cartão parcelado</span></li>
                <li><span className="gsm-check"><Check /></span><span>7 dias para desistir e receber o dinheiro de volta</span></li>
                <li><span className="gsm-check"><Check /></span><span>Quem está na lista recebe o link antes de todo mundo</span></li>
              </ul>
            </div>
            <div className="gsm-oferta__form">
              <ListaEspera />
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
        <div className="gsm-wrap gsm-rodape__in">
          <p>
            <b>Google Sem Mistério</b> é um produto independente da {SITE.name} ({SITE.razaoSocial}, CNPJ {SITE.cnpj}), sem vínculo com o Google. Google é
            marca registrada da Google LLC.
          </p>
          <nav aria-label="Links do rodapé" className="gsm-rodape__links">
            <a href="/">Site da OutBox</a>
            <a href="/privacidade">Privacidade</a>
            <a href="/termos">Termos de uso</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
