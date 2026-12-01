import Image from "next/image";
import { FileText, Megaphone, MessageSquareHeart, Store } from "lucide-react";
import { GSM } from "./conteudo";

/*
 * "A OutBox faz por você": para quem prefere não seguir o método sozinho.
 * O elemento que encanta é a pilha de notificações chegando sobre a foto,
 * como na tela do celular: a equipe trabalhando enquanto o dono cuida do
 * negócio. A animação só começa no primeiro gesto da pessoa (classe anim-ok
 * do site), para não pesar no PageSpeed; sem ela, as notificações já
 * aparecem prontas.
 */

/** Mensagem do WhatsApp com a origem, para o Felipe saber de onde veio o contato. */
const MENSAGEM =
  "Olá, Felipe! Vi a página do Google Sem Mistério e prefiro que a OutBox faça tudo por mim. Quero uma proposta para o meu negócio. (Origem: GSM, faça por mim)";
const LINK = `https://wa.me/${GSM.whatsapp}?text=${encodeURIComponent(MENSAGEM)}`;

const NOTIFICACOES = [
  { cor: "azul", origem: "Perfil da Empresa", texto: "Novo post publicado no seu perfil", quando: "agora" },
  { cor: "amarelo", origem: "Avaliações", texto: "Avaliação de 5 estrelas respondida", quando: "8 min" },
  { cor: "verde", origem: "Seu site", texto: "Artigo com nota 100 publicado", quando: "1 h" },
  { cor: "vermelho", origem: "Instagram", texto: "Carrossel da semana publicado", quando: "3 h" },
] as const;

const ENTREGAS = [
  { Icone: Store, cor: "azul", titulo: "Perfil da Empresa no ponto", texto: "Categorias, serviços, descrição e fotos no padrão nota 100." },
  { Icone: Megaphone, cor: "vermelho", titulo: "Posts toda semana", texto: "Novidades no seu Perfil da Empresa e no Instagram, com imagem." },
  { Icone: FileText, cor: "amarelo", titulo: "Artigos que o Google entende", texto: "Textos nota 100 em SEO e GEO publicados no seu site." },
  { Icone: MessageSquareHeart, cor: "verde", titulo: "Avaliações respondidas", texto: "Cada cliente recebe uma resposta com cuidado e no seu tom." },
] as const;

function IconeWhats() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="currentColor">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 15.02L2 22l5.1-1.5A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3.03.9.9-2.95-.2-.31a8.2 8.2 0 1 1 6.83 3.69Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.56.12-.16.25-.64.8-.79.97-.14.16-.29.18-.54.06a6.7 6.7 0 0 1-3.32-2.9c-.25-.43.25-.4.72-1.33.08-.16.04-.3-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.41-.56-.42h-.48a.92.92 0 0 0-.66.31 2.8 2.8 0 0 0-.87 2.07 4.86 4.86 0 0 0 1.02 2.58 11.1 11.1 0 0 0 4.25 3.75c1.58.68 2.2.74 2.99.62.48-.07 1.46-.6 1.67-1.18.2-.58.2-1.08.14-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}

export default function FacaPorMim() {
  return (
    <section className="gsm-fpm" aria-labelledby="gsm-fpm-titulo">
      <div className="gsm-wrap gsm-fpm__grade">
        <div className="gsm-fpm__texto">
          <p className="gsm-chip gsm-chip--verde">Serviço completo da OutBox</p>
          <h2 id="gsm-fpm-titulo">Sem tempo para fazer? A OutBox faz por você.</h2>
          <p className="gsm-lead">
            A mesma equipe que criou o método cuida de tudo, todo mês. Você continua cuidando do seu negócio e acompanha os resultados pelo celular.
          </p>

          <ul className="gsm-fpm__entregas">
            {ENTREGAS.map(({ Icone, cor, titulo, texto }) => (
              <li key={titulo}>
                <span className={`gsm-fpm__icone gsm-fpm--${cor}`} aria-hidden="true">
                  <Icone />
                </span>
                <span>
                  <b>{titulo}</b>
                  <span>{texto}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="gsm-fpm__acao">
            <a href={LINK} target="_blank" rel="noopener" className="gsm-btn gsm-btn--compra gsm-fpm__botao">
              <IconeWhats />
              Quero que a OutBox faça por mim
            </a>
            <p>Você fala direto com o Felipe e recebe uma proposta para o seu negócio. Mais de 320 empresas já são atendidas pela OutBox.</p>
          </div>
        </div>

        <div className="gsm-fpm__palco">
          <div className="gsm-fpm__foto">
            <Image
              src="/img/gsm/faca-por-mim.webp"
              alt="Dona de loja de roupas sorrindo no balcão, com um café na mão, acompanhando no celular o trabalho da OutBox"
              width={1200}
              height={1500}
              sizes="(min-width: 1024px) 480px, 92vw"
              loading="lazy"
            />
          </div>
          <div className="gsm-fpm__ao-vivo" aria-hidden="true">
            <i />
            OutBox trabalhando no seu negócio
          </div>
          <ul className="gsm-fpm__notificacoes" aria-label="Exemplos do que a OutBox faz por você">
            {NOTIFICACOES.map((n, i) => (
              <li key={n.texto} style={{ ["--i" as string]: i }}>
                <span className={`gsm-fpm__app gsm-fpm--${n.cor}`} aria-hidden="true" />
                <span className="gsm-fpm__msg">
                  <span className="gsm-fpm__linha">
                    <b>OutBox</b>
                    <span>{n.quando}</span>
                  </span>
                  <span className="gsm-fpm__origem">{n.origem}</span>
                  <span>{n.texto}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
