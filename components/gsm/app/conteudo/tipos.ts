/** Tipos do conteúdo da área de membros do Google Sem Mistério. */

/** Ferramentas do app que uma tarefa pode abrir. */
export type Ferramenta = "diagnostico" | "buscador" | "posts" | "comandos" | "checklist" | "avaliacoes";

export type Passo = {
  /** O que fazer, no imperativo e em uma frase curta ("Abra o Google sem fazer login"). */
  texto: string;
  /** Explicação opcional de 1 ou 2 frases, para quem travar no passo. */
  detalhe?: string;
};

export type Dia = {
  /** 1 a 30. */
  n: number;
  /** Igual ao título da trilha em SEMANAS (components/gsm/conteudo.ts). */
  titulo: string;
  /** Tempo estimado, de 10 a 30. */
  minutos: number;
  /** Uma frase: o que a pessoa vai conseguir hoje. */
  resumo: string;
  /** Por que isso importa, em 2 ou 3 frases simples. */
  porque: string;
  /** De 3 a 7 passos marcáveis, em ordem. */
  passos: Passo[];
  /** Ferramenta do app que ajuda nesta tarefa (abre um botão na tela). */
  ferramenta?: Ferramenta;
  /** Links oficiais úteis (só sites oficiais: Google, Meta, LinkedIn etc.). */
  links?: { rotulo: string; url: string }[];
  /** Texto pronto para copiar e adaptar (mensagem, descrição, resposta...). */
  modelo?: { titulo: string; texto: string };
  /** O erro mais comum neste dia, em 1 ou 2 frases. */
  cuidado?: string;
  /** Campo de anotação que fica salvo no app (ex.: "As 5 sugestões que apareceram"). */
  anotacao?: { rotulo: string; exemplo: string };
};

export type ModeloPost = {
  /** 1 a 52. */
  semana: number;
  /** Tema curto ("Bastidores do seu dia"). */
  tema: string;
  /** Quando usar ou objetivo, em 1 frase. */
  objetivo: string;
  /** O post pronto, com [campos entre colchetes] para trocar. Até 750 caracteres. */
  texto: string;
  /** Sugestão de foto para acompanhar. */
  foto: string;
  /** Botão sugerido do Perfil da Empresa. */
  botao: "Saiba mais" | "Ligar agora" | "Reservar" | "Pedir on-line" | "Comprar" | "Inscrever-se";
};

export type Comando = {
  /** 1 a 30. */
  n: number;
  /** Grupo: "Perfil da Empresa", "Pesquisa", "Conteúdo", "Avaliações", "IAs (GEO)", "Rotina". */
  grupo: string;
  titulo: string;
  /** Para que serve, em 1 frase. */
  uso: string;
  /** O comando pronto para colar na IA, com [campos entre colchetes]. */
  texto: string;
};

export type ItemChecklist = {
  /** "Perfil da Empresa", "Site ou página", "Conteúdo (SEO)", "IAs (GEO)", "Avaliações". */
  grupo: string;
  /** O critério, como uma afirmação verificável ("O título tem a palavra principal e a cidade"). */
  texto: string;
  /** Como conferir ou corrigir, em 1 ou 2 frases. */
  como: string;
};

export type Roteiro = {
  /** "Pedir avaliação" ou "Responder avaliação". */
  tipo: "pedir" | "responder";
  /** Situação ("Logo depois da venda", "Avaliação de 1 estrela com reclamação justa"). */
  situacao: string;
  /** O texto pronto, com [campos entre colchetes]. */
  texto: string;
  /** Observação de uso, opcional. */
  dica?: string;
};
