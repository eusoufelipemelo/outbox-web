/**
 * Roda uma vez quando o servidor do site sobe (Next.js).
 * Mantém ativo o banco gratuito do Google Sem Mistério: o Supabase pausa
 * projetos gratuitos depois de alguns dias sem uso, então o servidor faz uma
 * consulta leve logo ao subir e depois a cada 12 horas.
 */
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  const url = process.env.GSM_SUPABASE_URL;
  const chave = process.env.GSM_SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !chave) return;

  const ping = () =>
    fetch(`${url}/rest/v1/gsm_membros?select=id&limit=1`, {
      headers: { apikey: chave, Authorization: `Bearer ${chave}` },
      signal: AbortSignal.timeout(15000),
    }).catch(() => null);

  setTimeout(ping, 60_000);
  setInterval(ping, 12 * 60 * 60 * 1000).unref?.();
}
