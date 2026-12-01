import type { Metadata } from "next";
import ListaTextos from "@/components/gsm/app/ListaTextos";
import { COMANDOS } from "@/components/gsm/app/conteudo/comandos";
import Voltar from "../Voltar";

export const metadata: Metadata = { title: "30 comandos de IA" };

export default function PaginaComandos() {
  const itens = COMANDOS.map((c) => ({ id: c.n, grupo: c.grupo, rotulo: `Comando ${c.n}: ${c.grupo}`, titulo: c.titulo, uso: c.uso, texto: c.texto }));
  return (
    <>
      <Voltar />
      <h1 className="gsm-am-titulo">30 comandos de IA</h1>
      <p className="gsm-am-sub">Copie, cole no ChatGPT, no Claude ou no Gemini e troque os [campos entre colchetes] pelos dados do seu negócio. Confira sempre o que a IA escrever antes de publicar.</p>
      <ListaTextos itens={itens} />
    </>
  );
}
