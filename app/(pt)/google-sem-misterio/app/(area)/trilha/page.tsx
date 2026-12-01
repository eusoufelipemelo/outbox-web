import type { Metadata } from "next";
import Link from "next/link";
import Pino from "@/components/gsm/app/Pino";
import { DIAS, ROTA_APP, estadoTrilha, semanaDoDia } from "@/components/gsm/app/trilha";
import { SEMANAS } from "@/components/gsm/conteudo";
import { progressoDoMembro } from "@/lib/gsm/banco";
import { membroAtual } from "@/lib/gsm/sessao";

export const metadata: Metadata = { title: "Trilha" };

export default async function Trilha() {
  const membro = (await membroAtual())!;
  const { feitos, atual } = estadoTrilha(await progressoDoMembro(membro.id));

  return (
    <>
      <h1 className="gsm-am-titulo">Trilha de 30 dias</h1>
      <p className="gsm-am-sub">Um passo por dia, no seu ritmo. Você pode abrir qualquer dia.</p>

      {SEMANAS.map((s, i) => {
        const dias = DIAS.filter((d) => semanaDoDia(d.n) === i);
        const feitosSemana = dias.filter((d) => feitos.has(d.n)).length;
        return (
          <section key={s.titulo} className={`gsm-semana-bloco gsm-s${i + 1}`} aria-labelledby={`gsm-sem-${i}`}>
            <div className="gsm-semana-bloco__cabeca">
              <h2 id={`gsm-sem-${i}`}>Semana {i + 1}: {s.titulo}</h2>
              <span>{feitosSemana} de {dias.length}</span>
            </div>
            <p className="gsm-semana-bloco__objetivo">{s.objetivo}</p>
            <ol className="gsm-dias">
              {dias.map((d) => {
                const feito = feitos.has(d.n);
                const eAtual = d.n === atual;
                return (
                  <li key={d.n}>
                    <Link href={`${ROTA_APP}/dia/${d.n}`} className={`gsm-dia-linha${eAtual ? " is-atual" : ""}`} aria-current={eAtual ? "step" : undefined}>
                      <Pino n={d.n} feito={feito} atual={eAtual} />
                      <span className="gsm-dia-linha__titulo">
                        <span className="gsm-sr">Dia {d.n}{feito ? ", feito" : eAtual ? ", é o de hoje" : ""}: </span>
                        {d.titulo}
                      </span>
                      <span className="gsm-dia-linha__min">{d.minutos} min</span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </section>
        );
      })}
    </>
  );
}
