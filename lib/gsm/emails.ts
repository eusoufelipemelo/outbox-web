import "server-only";
import { enviarEmail, escapeHtml } from "@/lib/email";
import { SITE } from "@/lib/site";

const REMETENTE = "Google Sem Mistério";
export const URL_APP = `${SITE.url}/google-sem-misterio/app`;

/** Moldura clara, nas cores do Google, igual ao app. */
function moldura(corpo: string) {
  const barra = ["#1a73e8", "#d93025", "#f9ab00", "#188038"]
    .map((c) => `<td style="height:4px;background:${c}"></td>`)
    .join("");
  return `
  <div style="font-family:Arial,Helvetica,sans-serif;background:#f1f3f4;padding:24px 12px">
    <div style="max-width:520px;margin:0 auto;background:#fff;border-radius:16px;overflow:hidden">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr>${barra}</tr></table>
      <div style="padding:28px 26px;color:#202124;font-size:16px;line-height:1.55">
        <p style="margin:0 0 18px;font-size:15px;color:#5f6368">Google Sem Mistério</p>
        ${corpo}
      </div>
      <div style="padding:16px 26px;border-top:1px solid #dadce0;color:#5f6368;font-size:12.5px;line-height:1.5">
        ${escapeHtml(SITE.name)}. Produto independente, sem vínculo com o Google.
      </div>
    </div>
  </div>`;
}

export function htmlCodigo(codigo: string) {
  return moldura(`
    <h1 style="margin:0 0 10px;font-size:22px;font-weight:500">Seu código para entrar</h1>
    <p style="margin:0 0 20px">Digite este código no app. Ele vale por 15 minutos.</p>
    <p style="margin:0 0 20px;font-size:34px;letter-spacing:8px;font-weight:700;color:#174ea6">${codigo}</p>
    <p style="margin:0;color:#5f6368;font-size:14px">Se não foi você quem pediu, ignore este e-mail. Ninguém entra sem o código.</p>`);
}

export async function enviarCodigo(email: string, codigo: string) {
  const html = htmlCodigo(codigo);
  const texto = `Seu código para entrar no Google Sem Mistério: ${codigo}\nEle vale por 15 minutos. Se não foi você quem pediu, ignore este e-mail.`;
  return enviarEmail({ para: email, assunto: `${codigo} é o seu código do Google Sem Mistério`, html, texto, remetente: REMETENTE });
}

export function htmlBoasVindas(email: string, nome: string | null) {
  const ola = nome ? `Olá, ${escapeHtml(nome.split(" ")[0])}!` : "Olá!";
  return moldura(`
    <h1 style="margin:0 0 10px;font-size:22px;font-weight:500">${ola} Seu acesso está liberado.</h1>
    <p style="margin:0 0 18px">A partir de hoje, o app mostra uma tarefa por dia para o seu negócio aparecer no Google, no Maps e nas respostas das IAs.</p>
    <p style="margin:0 0 22px">Para entrar, use este e-mail: <b>${escapeHtml(email)}</b>. Você recebe um código na hora, sem senha para lembrar.</p>
    <p style="margin:0 0 22px"><a href="${URL_APP}" style="display:inline-block;background:#1a73e8;color:#fff;text-decoration:none;padding:13px 22px;border-radius:999px;font-weight:600">Abrir o app</a></p>
    <p style="margin:0;color:#5f6368;font-size:14px">Dica: depois de entrar, adicione o app à tela inicial do celular para abrir com um toque.</p>`);
}

export async function enviarBoasVindas(email: string, nome: string | null) {
  const html = htmlBoasVindas(email, nome);
  const texto = `${nome ? `Olá, ${nome.split(" ")[0]}!` : "Olá!"} Seu acesso ao Google Sem Mistério está liberado.\nEntre em ${URL_APP} com o e-mail ${email}. Você recebe um código na hora, sem senha.`;
  return enviarEmail({ para: email, assunto: "Seu acesso ao Google Sem Mistério está liberado", html, texto, remetente: REMETENTE });
}
