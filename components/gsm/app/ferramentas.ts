import type { Ferramenta } from "./conteudo/tipos";

export const FERRAMENTAS: { id: Ferramenta; rota: string; titulo: string; texto: string; acao: string; cor: string; fundo: string }[] = [
  { id: "buscador", rota: "ferramentas/buscador", titulo: "Buscador de demanda", texto: "O que as pessoas procuram sobre o seu serviço, na sua cidade.", acao: "Abrir o buscador de demanda", cor: "#174ea6", fundo: "#e8f0fe" },
  { id: "posts", rota: "ferramentas/posts", titulo: "52 modelos de post", texto: "Um por semana do ano, para o seu Perfil da Empresa.", acao: "Abrir os modelos de post", cor: "#b3261e", fundo: "#fce8e6" },
  { id: "comandos", rota: "ferramentas/comandos", titulo: "30 comandos de IA", texto: "Prontos para o ChatGPT, o Claude ou o Gemini.", acao: "Abrir os comandos de IA", cor: "#8a4b00", fundo: "#fef7e0" },
  { id: "checklist", rota: "ferramentas/checklist", titulo: "Checklist nota 100", texto: "Os critérios de SEO e GEO que a OutBox usa nos clientes.", acao: "Abrir o checklist nota 100", cor: "#0d652d", fundo: "#e6f4ea" },
  { id: "avaliacoes", rota: "ferramentas/avaliacoes", titulo: "Roteiros de avaliação", texto: "Para pedir avaliações e responder qualquer uma.", acao: "Abrir os roteiros de avaliação", cor: "#174ea6", fundo: "#e8f0fe" },
  { id: "diagnostico", rota: "diagnostico", titulo: "Diagnóstico de 0 a 100", texto: "Sua nota no dia 1 e no fim da trilha.", acao: "Fazer o diagnóstico", cor: "#b3261e", fundo: "#fce8e6" },
];
