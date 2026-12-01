import "server-only";

/**
 * Buscador de demanda: o que o Google completa quando alguém digita o seu
 * serviço. Fonte gratuita (autocompletar do Google), sem volume de busca:
 * mostramos as sugestões reais, nunca números inventados.
 */

type Grupo = { titulo: string; explicacao: string; itens: string[] };

const CACHE = new Map<string, { em: number; dados: string[] }>();
const VALIDADE = 12 * 60 * 60 * 1000;

async function sugestoes(q: string): Promise<string[]> {
  const chave = q.toLowerCase();
  const c = CACHE.get(chave);
  if (c && Date.now() - c.em < VALIDADE) return c.dados;
  try {
    const url = `https://suggestqueries.google.com/complete/search?client=firefox&hl=pt-BR&gl=br&ie=utf-8&oe=utf-8&q=${encodeURIComponent(q)}`;
    const r = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" }, signal: AbortSignal.timeout(4000) });
    if (!r.ok) return [];
    const j = (await r.json()) as [string, string[]];
    const dados = Array.isArray(j?.[1]) ? j[1].filter((s) => typeof s === "string").slice(0, 10) : [];
    CACHE.set(chave, { em: Date.now(), dados });
    if (CACHE.size > 2000) CACHE.delete(CACHE.keys().next().value as string);
    return dados;
  } catch {
    return [];
  }
}

const limpa = (s: string) => s.replace(/\s+/g, " ").trim().slice(0, 60);

export async function pesquisarDemanda(servicoBruto: string, cidadeBruta: string): Promise<Grupo[]> {
  const servico = limpa(servicoBruto).toLowerCase();
  const cidade = limpa(cidadeBruta).toLowerCase();
  if (!servico) return [];

  const consultas: { grupo: number; q: string }[] = [
    { grupo: 0, q: servico },
    { grupo: 1, q: cidade ? `${servico} em ${cidade}` : `${servico} em` },
    { grupo: 1, q: cidade ? `${servico} ${cidade}` : "" },
    { grupo: 2, q: `${servico} perto de mim` },
    { grupo: 3, q: `como ${servico}` },
    { grupo: 3, q: `qual ${servico}` },
    { grupo: 3, q: `quanto custa ${servico}` },
    { grupo: 3, q: `${servico} é` },
  ].filter((c) => c.q);

  const respostas = await Promise.all(consultas.map((c) => sugestoes(c.q)));
  const grupos: Grupo[] = [
    { titulo: "O que mais aparece", explicacao: `O Google completa assim quando alguém digita “${servico}”.`, itens: [] },
    { titulo: cidade ? `Com a sua cidade` : "Com uma cidade", explicacao: "Buscas de quem já sabe onde quer comprar. Ótimas para o título do perfil e dos textos.", itens: [] },
    { titulo: "Perto de mim", explicacao: "Quem busca assim quer resolver agora. Perfil completo e horário certo fazem diferença.", itens: [] },
    { titulo: "Perguntas que as pessoas fazem", explicacao: "Cada pergunta pode virar um texto, um post ou uma pergunta frequente.", itens: [] },
  ];
  const vistos = new Set<string>();
  respostas.forEach((lista, i) => {
    const g = grupos[consultas[i].grupo];
    for (const s of lista) {
      const k = s.toLowerCase();
      if (k === consultas[i].q.toLowerCase() || vistos.has(k)) continue;
      vistos.add(k);
      g.itens.push(s);
    }
  });
  return grupos.map((g) => ({ ...g, itens: g.itens.slice(0, 12) })).filter((g) => g.itens.length);
}
