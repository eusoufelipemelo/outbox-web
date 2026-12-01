import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Entrar from "@/components/gsm/app/Entrar";
import { ROTA_APP } from "@/components/gsm/app/trilha";
import { membroAtual } from "@/lib/gsm/sessao";
import { GSM } from "@/components/gsm/conteudo";

export const metadata: Metadata = { title: "Entrar" };
export const dynamic = "force-dynamic";

export default async function PaginaEntrar() {
  if (await membroAtual()) redirect(ROTA_APP);
  return <Entrar whatsapp={GSM.whatsapp} />;
}
