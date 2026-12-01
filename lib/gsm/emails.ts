import "server-only";
import { enviarEmail, escapeHtml } from "@/lib/email";
import { SITE } from "@/lib/site";
import { GSM } from "@/components/gsm/conteudo";
import { DIAS_1 } from "@/components/gsm/app/conteudo/dias-1";

const REMETENTE = "Google Sem Mistério";
export const URL_APP = `${SITE.url}/google-sem-misterio/app`;
const IMG = `${SITE.url}/img/gsm/email`;
const WHATSAPP = `https://wa.me/${GSM.whatsapp}?text=${encodeURIComponent("Olá, Felipe! Sou aluno do Google Sem Mistério e tenho uma dúvida.")}`;

/* E-mails em tabelas e estilos na linha: é o que funciona no Gmail, no
   Outlook e no Mail do iPhone. Imagens em PNG/JPG (WebP e SVG falham em
   alguns programas de e-mail). */

const FONTE = "font-family:Arial,Helvetica,sans-serif";

/** Logo do método: a lupa colorida e o nome, como no app. */
const logo = `
  <table role="presentation" cellspacing="0" cellpadding="0" border="0"><tr>
    <td style="vertical-align:middle;padding-right:10px"><img src="${IMG}/simbolo-96.png" width="40" height="40" alt="" style="display:block;border:0"></td>
    <td style="vertical-align:middle;${FONTE};line-height:1.15">
      <span style="display:block;font-size:18px;font-weight:700;color:#202124">Google Sem Mistério</span>
      <span style="display:block;font-size:12px;color:#5f6368">SEO + GEO em até 30 dias</span>
    </td>
  </tr></table>`;

/** Moldura clara, nas cores do Google, igual ao app. */
function moldura(corpo: string, rodapeExtra = "") {
  const barra = ["#1a73e8", "#d93025", "#f9ab00", "#188038"]
    .map((c) => `<td style="height:4px;line-height:4px;font-size:0;background:${c}">&nbsp;</td>`)
    .join("");
  return `
  <div style="${FONTE};background:#f1f3f4;padding:24px 12px">
    <div style="max-width:520px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"><tr>${barra}</tr></table>
      <div style="padding:24px 26px 28px;color:#202124;font-size:16px;line-height:1.55">
        <div style="margin:0 0 22px">${logo}</div>
        ${corpo}
      </div>
      ${rodapeExtra}
      <div style="padding:16px 26px;border-top:1px solid #dadce0;color:#5f6368;font-size:12.5px;line-height:1.5">
        ${escapeHtml(SITE.name)}. Produto independente, sem vínculo com o Google.
      </div>
    </div>
  </div>`;
}

export function htmlCodigo(codigo: string) {
  return moldura(`
    <h1 style="margin:0 0 10px;font-size:22px;font-weight:500;line-height:1.3">Seu código para entrar</h1>
    <p style="margin:0 0 20px">Digite este código no app. Ele vale por 15 minutos.</p>
    <p style="margin:0 0 20px;padding:16px 0;text-align:center;background:#e8f0fe;border-radius:14px;font-size:34px;letter-spacing:8px;font-weight:700;color:#174ea6">${codigo}</p>
    <p style="margin:0 0 22px"><a href="${URL_APP}/entrar" style="display:inline-block;background:#1a73e8;color:#ffffff;text-decoration:none;padding:12px 22px;border-radius:999px;font-weight:700">Abrir o app</a></p>
    <p style="margin:0 0 6px;color:#5f6368;font-size:14px">Ou acesse: <a href="${URL_APP}" style="color:#174ea6">outboxgroup.com.br/google-sem-misterio/app</a></p>
    <p style="margin:0;color:#5f6368;font-size:14px">Se não foi você quem pediu, ignore este e-mail. Ninguém entra sem o código.</p>`);
}

export async function enviarCodigo(email: string, codigo: string) {
  const html = htmlCodigo(codigo);
  const texto = `Seu código para entrar no Google Sem Mistério: ${codigo}\nEle vale por 15 minutos.\nAbrir o app: ${URL_APP}\nSe não foi você quem pediu, ignore este e-mail.`;
  return enviarEmail({ para: email, assunto: `${codigo} é o seu código do Google Sem Mistério`, html, texto, remetente: REMETENTE });
}

export function htmlBoasVindas(email: string, nome: string | null) {
  const ola = nome ? `Olá, ${escapeHtml(nome.split(" ")[0])}!` : "Olá!";
  const dia1 = DIAS_1.find((d) => d.n === 1);

  const primeiroPasso = dia1
    ? `
    <div style="margin:0 0 24px;padding:18px 18px 16px;border-radius:14px;background:#e8f0fe">
      <p style="margin:0 0 4px;font-size:13.5px;font-weight:700;color:#174ea6">Seu primeiro passo: dia 1, ${dia1.minutos} minutos</p>
      <p style="margin:0 0 6px;font-size:17px;font-weight:700;color:#202124">${escapeHtml(dia1.titulo)}</p>
      <p style="margin:0;font-size:15px;color:#3c4043">${escapeHtml(dia1.resumo)} São 10 perguntas de sim ou não, e no dia 28 você refaz para ver quanto subiu.</p>
    </div>`
    : "";

  const assinatura = `
    <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:26px 0 0"><tr>
      <td style="vertical-align:middle;padding-right:14px"><img src="${IMG}/felipe-144.jpg" width="56" height="56" alt="Felipe Melo" style="display:block;border:0;border-radius:50%"></td>
      <td style="vertical-align:middle;${FONTE};line-height:1.35">
        <span style="display:block;font-size:15px;font-weight:700;color:#202124">Felipe Melo</span>
        <span style="display:block;font-size:13.5px;color:#5f6368">Criador do método e fundador da OutBox Group</span>
      </td>
    </tr></table>`;

  const whatsapp = `
    <div style="padding:18px 26px 22px;background:#f8f9fa;border-top:1px solid #dadce0">
      <p style="margin:0 0 12px;font-size:14.5px;color:#3c4043;line-height:1.5">Ficou com dúvida em alguma tarefa? Responda este e-mail ou fale direto comigo no WhatsApp.</p>
      <a href="${WHATSAPP}" style="display:inline-block;background:#137333;color:#ffffff;text-decoration:none;padding:11px 20px;border-radius:999px;font-weight:700;font-size:15px">Falar no WhatsApp</a>
    </div>`;

  return moldura(
    `
    <h1 style="margin:0 0 10px;font-size:22px;font-weight:500;line-height:1.3">${ola} Seu acesso está liberado.</h1>
    <p style="margin:0 0 18px">A partir de hoje, o app mostra uma tarefa por dia para o seu negócio aparecer no Google, no Maps e nas respostas das IAs.</p>
    <p style="margin:0 0 22px">Para entrar, use este e-mail: <b>${escapeHtml(email)}</b>. Você recebe um código na hora, sem senha para lembrar.</p>
    <p style="margin:0 0 26px"><a href="${URL_APP}" style="display:inline-block;background:#1a73e8;color:#ffffff;text-decoration:none;padding:13px 24px;border-radius:999px;font-weight:700">Abrir o app</a></p>
    ${primeiroPasso}
    <p style="margin:0;color:#5f6368;font-size:14px">Dica: depois de entrar, adicione o app à tela inicial do celular para abrir com um toque.</p>
    ${assinatura}`,
    whatsapp,
  );
}

export async function enviarBoasVindas(email: string, nome: string | null) {
  const html = htmlBoasVindas(email, nome);
  const dia1 = DIAS_1.find((d) => d.n === 1);
  const texto = [
    `${nome ? `Olá, ${nome.split(" ")[0]}!` : "Olá!"} Seu acesso ao Google Sem Mistério está liberado.`,
    `Entre em ${URL_APP} com o e-mail ${email}. Você recebe um código na hora, sem senha.`,
    dia1 ? `Seu primeiro passo: dia 1, ${dia1.titulo} (${dia1.minutos} minutos).` : "",
    `Dúvidas? Responda este e-mail ou chame no WhatsApp: ${WHATSAPP}`,
    "Felipe Melo, criador do método e fundador da OutBox Group",
  ]
    .filter(Boolean)
    .join("\n\n");
  return enviarEmail({ para: email, assunto: "Seu acesso ao Google Sem Mistério está liberado", html, texto, remetente: REMETENTE });
}
