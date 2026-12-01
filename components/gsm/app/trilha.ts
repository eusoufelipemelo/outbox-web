import { SEMANAS } from "@/components/gsm/conteudo";
import { DIAS_1 } from "./conteudo/dias-1";
import { DIAS_2 } from "./conteudo/dias-2";
import type { Dia } from "./conteudo/tipos";

/** Os 30 dias, em ordem. */
export const DIAS: Dia[] = [...DIAS_1, ...DIAS_2].sort((a, b) => a.n - b.n);

export const ROTA_APP = "/google-sem-misterio/app";

/** Semana (0 a 3) de cada dia, pelas listas da trilha da landing. */
export function semanaDoDia(n: number) {
  let fim = 0;
  for (let s = 0; s < SEMANAS.length; s++) {
    fim += SEMANAS[s].dias.length;
    if (n <= fim) return s;
  }
  return SEMANAS.length - 1;
}

export const classeSemana = (n: number) => `gsm-s${semanaDoDia(n) + 1}`;

export type EstadoTrilha = {
  feitos: Set<number>;
  /** O primeiro dia ainda não feito (31 quando terminou tudo). */
  atual: number;
};

export function estadoTrilha(progresso: { dia: number; feito_em: string | null }[]): EstadoTrilha {
  const feitos = new Set(progresso.filter((p) => p.feito_em).map((p) => p.dia));
  let atual = 1;
  while (atual <= 30 && feitos.has(atual)) atual++;
  return { feitos, atual };
}

export function primeiroNome(nome: string | null | undefined) {
  return nome?.trim().split(/\s+/)[0] ?? "";
}
