import { htmlBoasVindas, htmlCodigo } from "@/lib/gsm/emails";
import { SITE } from "@/lib/site";

/** Prévia dos e-mails, só no computador de quem desenvolve (nunca no ar). */
export async function GET(request: Request) {
  if (process.env.NODE_ENV === "production") return new Response("Não encontrado", { status: 404 });
  const tipo = new URL(request.url).searchParams.get("tipo");
  const origem = new URL(request.url).origin;
  // Na prévia, as imagens vêm do computador (ainda podem não estar publicadas).
  const html = (tipo === "codigo" ? htmlCodigo("482913") : htmlBoasVindas("ana@exemplo.com", "Ana Souza")).replaceAll(`${SITE.url}/img/`, `${origem}/img/`);
  return new Response(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="margin:0;background:#f1f3f4">${html}</body>`, {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
