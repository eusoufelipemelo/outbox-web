import { GSM } from "@/components/gsm/conteudo";

/** Dias da trilha em que ter um site faz diferença: lá aparece a oferta da OutBox. */
export const DIAS_COM_SITE = [6, 13, 18, 19];

const LINK = `https://wa.me/${GSM.whatsapp}?text=${encodeURIComponent(
  "Olá! Sou aluno do Google Sem Mistério, ainda não tenho site e quero um orçamento com o desconto de aluno.",
)}`;

/** Aviso para quem não tem site: a OutBox faz, com condição especial para alunos. */
export default function OfertaSite({ compacta = false }: { compacta?: boolean }) {
  return (
    <aside className={`gsm-oferta-site${compacta ? " gsm-oferta-site--compacta" : ""}`} aria-labelledby="gsm-oferta-site-titulo">
      <span className="gsm-oferta-site__selo">Condição de aluno</span>
      <h2 id="gsm-oferta-site-titulo">Ainda não tem site? A OutBox faz para você.</h2>
      <p>
        Alunos do Google Sem Mistério têm orçamento diferenciado, <b>com até 50% de desconto</b>. O site fica pronto <b>em até 3 dias</b> depois que você envia o briefing, já no padrão de SEO e GEO do método.
      </p>
      <a className="gsm-am-btn gsm-am-btn--verde gsm-am-btn--cheio" href={LINK} target="_blank" rel="noopener">
        Pedir orçamento no WhatsApp
      </a>
    </aside>
  );
}
