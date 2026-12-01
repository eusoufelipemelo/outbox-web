import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { SITE } from "@/lib/site";
import { createAdminClient } from "@/lib/supabase/server";
import { APN_COOKIE, ehJornada, JORNADAS, limparOrigem, type Jornada } from "@/lib/leads";

export const runtime = "nodejs";

type Payload = {
  nome?: string;
  email?: string;
  servico?: string;
  mensagem?: string;
  videochamada?: boolean;
  /** Página de onde veio o contato (ex.: "felipemelo"). Padrão: "site". */
  origem?: string;
  empresa?: string;
  telefone?: string;
  /** Idioma da página de onde o contato veio (en). Português quando vazio. */
  idioma?: string;
  /** Jornada do formulário: projeto, consultoria, mentoria-individual ou mentoria-grupo. */
  jornada?: string;
  /** Campos próprios de cada jornada (empresa, segmento, desafio...), já com o rótulo em português. */
  campos?: Record<string, string>;
  /** UTM e página de entrada da visita, guardados no navegador. */
  visita?: Record<string, string>;
  /** Aceite obrigatório para os formulários das jornadas. */
  consentimento?: boolean;
  /** Aceite opcional, nunca pré-marcado, para receber novidades. */
  novidades?: boolean;
  /** Página onde o formulário foi enviado. */
  pagina?: string;
  /** Campo isca contra robôs: se vier preenchido, é spam. */
  website?: string;
};

const RATE = new Map<string, { count: number; reset: number }>();

/** Limite simples: 5 envios a cada 10 minutos por IP. */
function rateLimited(ip: string) {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const entry = RATE.get(ip);

  if (!entry || now > entry.reset) {
    RATE.set(ip, { count: 1, reset: now + windowMs });
    return false;
  }
  entry.count += 1;
  return entry.count > 5;
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      "desconhecido";

    if (rateLimited(ip)) {
      return NextResponse.json(
        { error: "Muitas tentativas. Aguarde alguns minutos." },
        { status: 429 }
      );
    }

    const body = (await request.json()) as Payload;

    // Armadilha para robôs
    if (body.website) {
      return NextResponse.json({ ok: true });
    }

    const nome = (body.nome ?? "").trim();
    const email = (body.email ?? "").trim();
    const servico = (body.servico ?? "").trim();
    const mensagem = (body.mensagem ?? "").trim();
    const videochamada = Boolean(body.videochamada);
    const origem = (body.origem ?? "").trim().slice(0, 40) || "site";
    const empresa = (body.empresa ?? "").trim().slice(0, 160);
    const telefone = (body.telefone ?? "").trim().slice(0, 40);
    const comercial = origem === "felipemelo";
    const jornada: Jornada | null = ehJornada(body.jornada) ? body.jornada : null;
    const visita = limparOrigem(body.visita);
    const pagina = typeof body.pagina === "string" ? body.pagina.slice(0, 160) : "";
    // Campos extras: só texto curto, no máximo 15, sem rótulo vazio.
    const campos = Object.entries(body.campos && typeof body.campos === "object" ? body.campos : {})
      .filter(([k, v]) => k && typeof v === "string" && v.trim())
      .slice(0, 15)
      .map(([k, v]) => [k.slice(0, 60), String(v).trim().slice(0, 1500)] as [string, string]);
    const IDIOMAS: Record<string, string> = { en: "Inglês" };
    const idioma = IDIOMAS[(body.idioma ?? "").trim()] ?? null;

    if (!nome || !email || !servico) {
      return NextResponse.json(
        { error: "Preencha nome, e-mail e tipo de serviço." },
        { status: 400 }
      );
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "E-mail inválido." }, { status: 400 });
    }
    if (jornada && body.consentimento !== true) {
      return NextResponse.json({ error: "Confirme que concorda com o uso dos dados para responder ao seu contato." }, { status: 400 });
    }

    // O que vai para o banco e para o e-mail além dos campos de sempre.
    const extras: [string, string][] = [
      ...campos,
      ...(jornada ? [["Aceite para contato", "Sim"] as [string, string]] : []),
      ...(jornada ? [["Quer receber novidades", body.novidades === true ? "Sim" : "Não"] as [string, string]] : []),
      ...(pagina ? [["Página do envio", pagina] as [string, string]] : []),
      ...Object.entries(visita).map(([k, v]) => [`Origem: ${k}`, v] as [string, string]),
    ];

    let saved = false;
    let mailed = false;

    // 1) Guarda o lead no Supabase para nada se perder
    try {
      const admin = createAdminClient();
      if (admin) {
        const { error } = await admin.from("leads").insert({
          nome,
          email,
          servico,
          mensagem:
            [
              idioma && `Idioma do site: ${idioma}`,
              empresa && `Empresa: ${empresa}`,
              telefone && `Telefone: ${telefone}`,
              ...extras.map(([k, v]) => `${k}: ${v}`),
              mensagem,
            ]
              .filter(Boolean)
              .join("\n") || null,
          videochamada,
          // A jornada vira a origem do lead: dá para filtrar consultoria, mentoria e projeto.
          origem: jornada ?? origem,
        });
        saved = !error;
      }
    } catch {
      // Segue para o e-mail mesmo se o banco falhar
    }

    // 2) Envia o e-mail para o Felipe
    const host = process.env.SMTP_HOST;
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;

    if (host && user && pass) {
      const port = Number(process.env.SMTP_PORT ?? 587);
      const transporter = nodemailer.createTransport({
        host,
        port,
        secure: port === 465,
        auth: { user, pass },
        connectionTimeout: 15_000,
        greetingTimeout: 15_000,
        socketTimeout: 20_000,
      });

      const linhas = comercial
        ? [
            ["Nome", nome],
            ["E-mail", email],
            ["Empresa", empresa || "(não informada)"],
            ["Telefone", telefone || "(não informado)"],
            ["Assunto", servico],
            ["Mensagem", mensagem || "(não informada)"],
          ]
        : [
            ...(jornada ? [["Jornada", JORNADAS[jornada].rotulo]] : []),
            ["Nome", nome],
            ["E-mail", email],
            ...(telefone ? [["WhatsApp", telefone]] : []),
            ...(empresa ? [["Empresa", empresa]] : []),
            [jornada && jornada !== "projeto" ? "Interesse" : "Serviço", servico],
            ...(jornada === "projeto" || !jornada ? [["Videochamada", videochamada ? "Sim, quer agendar" : "Não"]] : []),
            ...(idioma ? [["Idioma do site", `${idioma} (responder neste idioma)`]] : []),
            ...extras,
            ["Mensagem", mensagem || "(não informada)"],
          ];

      const html = `
        <div style="font-family:system-ui,-apple-system,Segoe UI,sans-serif;background:#f5f7f9;padding:28px">
          <div style="max-width:560px;margin:0 auto;background:#fff;border-radius:16px;overflow:hidden;border:1px solid #e6e9ec">
            <div style="background:#0a0a0a;padding:22px 26px">
              <span style="color:#fff;font-size:18px;font-weight:600">${comercial ? "Contato comercial pela página Felipe Melo" : jornada ? JORNADAS[jornada].rotulo : "Novo contato pelo site"}</span>
              ${
                videochamada
                  ? '<span style="display:inline-block;margin-left:10px;background:#F15532;color:#fff;font-size:12px;padding:4px 10px;border-radius:99px">Quer videochamada</span>'
                  : ""
              }
            </div>
            <table style="width:100%;border-collapse:collapse">
              ${linhas
                .map(
                  ([k, v]) => `
                <tr>
                  <td style="padding:14px 26px;border-bottom:1px solid #eef1f4;color:#6b6f76;font-size:13px;width:130px;vertical-align:top">${k}</td>
                  <td style="padding:14px 26px;border-bottom:1px solid #eef1f4;color:#0a0a0a;font-size:15px">${escapeHtml(
                    String(v)
                  ).replace(/\n/g, "<br/>")}</td>
                </tr>`
                )
                .join("")}
            </table>
            <div style="padding:20px 26px;background:#fafbfc">
              <a href="mailto:${escapeHtml(email)}"
                 style="display:inline-block;background:#F15532;color:#fff;text-decoration:none;padding:12px 22px;border-radius:99px;font-size:14px;font-weight:500">
                Responder para ${escapeHtml(nome)}
              </a>
            </div>
          </div>
        </div>`;

      await transporter.sendMail({
        from: comercial ? `"Página Felipe Melo" <${process.env.SMTP_FROM || user}>` : `"Site OutBox" <${process.env.SMTP_FROM || user}>`,
        to: SITE.email,
        replyTo: `"${nome}" <${email}>`,
        subject: `${comercial ? "Contato comercial" : jornada ? JORNADAS[jornada].assunto : "Novo lead"}: ${nome} · ${servico}${
          videochamada ? " · quer videochamada" : ""
        }${idioma ? ` · ${idioma}` : ""}${visita.utm_content ? ` · ${visita.utm_content}` : ""}`,
        text: linhas.map(([k, v]) => `${k}: ${v}`).join("\n"),
        html,
      });

      mailed = true;
    }

    if (!saved && !mailed) {
      return NextResponse.json(
        {
          error:
            "O envio ainda não está configurado no servidor. Fale com a gente pelo WhatsApp.",
        },
        { status: 503 }
      );
    }

    const resposta = NextResponse.json({ ok: true, saved, mailed });
    // Quem pediu a apresentação do OutBox CMS fica liberado para abrir /apn-cms neste navegador.
    if (jornada === "apn-cms") {
      resposta.cookies.set(APN_COOKIE, "1", { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax", secure: true });
    }
    return resposta;
  } catch {
    return NextResponse.json(
      { error: "Não foi possível enviar agora." },
      { status: 500 }
    );
  }
}
