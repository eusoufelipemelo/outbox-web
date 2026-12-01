import type { Metadata } from "next";
import Buscador from "@/components/gsm/app/Buscador";
import Voltar from "../Voltar";

export const metadata: Metadata = { title: "Buscador de demanda" };

export default function PaginaBuscador() {
  return (
    <>
      <Voltar />
      <h1 className="gsm-am-titulo">Buscador de demanda</h1>
      <p className="gsm-am-sub">Digite o que você vende e a sua cidade. Mostramos o que o Google completa quando as pessoas pesquisam.</p>
      <Buscador />
    </>
  );
}
