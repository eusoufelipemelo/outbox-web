import type { Metadata } from "next";
import ListaTextos from "@/components/gsm/app/ListaTextos";
import { POSTS } from "@/components/gsm/app/conteudo/posts";
import { membroAtual } from "@/lib/gsm/sessao";
import Voltar from "../Voltar";

export const metadata: Metadata = { title: "52 modelos de post" };

const MESES = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
const mesDaSemana = (s: number) => MESES[Math.min(11, Math.floor(((s - 1) * 7) / 30.44))];

function semanaDoAno() {
  const agora = new Date();
  const inicio = new Date(agora.getFullYear(), 0, 1);
  return Math.min(52, Math.max(1, Math.ceil(((agora.getTime() - inicio.getTime()) / 864e5 + 1) / 7)));
}

export default async function PaginaPosts() {
  const membro = (await membroAtual())!;
  const semana = semanaDoAno();
  const itens = POSTS.map((p) => ({
    id: p.semana,
    grupo: mesDaSemana(p.semana),
    rotulo: p.semana === semana ? `Semana ${p.semana}, é a desta semana` : `Semana ${p.semana}`,
    titulo: p.tema,
    uso: p.objetivo,
    texto: p.texto,
    nota: `Foto: ${p.foto} Botão do post: ${p.botao}.`,
  }));
  return (
    <>
      <Voltar />
      <h1 className="gsm-am-titulo">52 modelos de post</h1>
      <p className="gsm-am-sub">Um por semana. Troque os [campos entre colchetes], junte uma foto real e publique como novidade no seu Perfil da Empresa.</p>
      <ListaTextos itens={itens} todosRotulo="O ano todo" marcaveis={{ chave: "posts", inicial: membro.extras.posts ?? [] }} inicialAberto={semana} filtroInicial={mesDaSemana(semana)} />
    </>
  );
}
