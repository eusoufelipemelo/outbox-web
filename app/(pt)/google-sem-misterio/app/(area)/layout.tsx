import Link from "next/link";
import { redirect } from "next/navigation";
import { Simbolo } from "@/components/gsm/Logo";
import Abas from "@/components/gsm/app/Abas";
import PuxarAtualizar from "@/components/gsm/app/PuxarAtualizar";
import { ROTA_APP, estadoTrilha } from "@/components/gsm/app/trilha";
import { progressoDoMembro } from "@/lib/gsm/banco";
import { membroAtual } from "@/lib/gsm/sessao";

export const dynamic = "force-dynamic";

export default async function LayoutArea({ children }: { children: React.ReactNode }) {
  const membro = await membroAtual();
  if (!membro) redirect(`${ROTA_APP}/entrar`);
  const { atual } = estadoTrilha(await progressoDoMembro(membro.id));

  return (
    <>
      <header className="gsm-am-topo">
        <Link href={ROTA_APP} className="gsm-am-topo__marca">
          <Simbolo tamanho={30} />
          Sem Mistério
        </Link>
        {atual <= 30 ? (
          <Link href={`${ROTA_APP}/dia/${atual}`} className="gsm-am-topo__dia">
            Dia {atual} de 30
          </Link>
        ) : (
          <span className="gsm-am-topo__dia">Trilha concluída</span>
        )}
      </header>
      <PuxarAtualizar />
      <main className="gsm-am-corpo">{children}</main>
      <Abas />
    </>
  );
}
