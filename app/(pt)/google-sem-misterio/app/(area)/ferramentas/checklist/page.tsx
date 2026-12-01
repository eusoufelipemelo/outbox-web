import type { Metadata } from "next";
import Checklist from "@/components/gsm/app/Checklist";
import OfertaSite from "@/components/gsm/app/OfertaSite";
import { CHECKLIST } from "@/components/gsm/app/conteudo/checklist";
import { membroAtual } from "@/lib/gsm/sessao";
import Voltar from "../Voltar";

export const metadata: Metadata = { title: "Checklist nota 100" };

export default async function PaginaChecklist() {
  const membro = (await membroAtual())!;
  return (
    <>
      <Voltar />
      <h1 className="gsm-am-titulo">Checklist nota 100</h1>
      <p className="gsm-am-sub">Os critérios de SEO e GEO que a OutBox usa nos clientes. Marque o que já está certo no seu negócio.</p>
      <Checklist itens={CHECKLIST} inicial={membro.extras.checklist ?? []} antesDoSite={<OfertaSite />} />
    </>
  );
}
