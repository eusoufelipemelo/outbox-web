import type { Metadata } from "next";
import ListaTextos from "@/components/gsm/app/ListaTextos";
import { ROTEIROS } from "@/components/gsm/app/conteudo/avaliacoes";
import Voltar from "../Voltar";

export const metadata: Metadata = { title: "Roteiros de avaliação" };

export default function PaginaAvaliacoes() {
  const itens = ROTEIROS.map((r, i) => ({
    id: i + 1,
    grupo: r.tipo === "pedir" ? "Pedir avaliação" : "Responder avaliação",
    rotulo: r.tipo === "pedir" ? "Pedir avaliação" : "Responder avaliação",
    titulo: r.situacao,
    texto: r.texto,
    nota: r.dica,
  }));
  return (
    <>
      <Voltar />
      <h1 className="gsm-am-titulo">Roteiros de avaliação</h1>
      <p className="gsm-am-sub">Mensagens prontas para pedir avaliações no WhatsApp e respostas para cada tipo de avaliação. Troque os [campos entre colchetes].</p>
      <ListaTextos itens={itens} />
    </>
  );
}
