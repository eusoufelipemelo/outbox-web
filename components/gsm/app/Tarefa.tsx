"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Passo } from "./conteudo/tipos";
import { ROTA_APP } from "./trilha";

type Props = {
  dia: number;
  passos: Passo[];
  anotacao: { rotulo: string; exemplo: string } | null;
  inicial: { passos: number[]; anotacao: string; feito: boolean };
  proximo: number | null;
  ferramenta: { href: string; rotulo: string } | null;
  extras: ReactNode;
};

async function salvar(corpo: Record<string, unknown>) {
  const r = await fetch("/api/gsm/progresso", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(corpo) });
  if (r.status === 401) {
    window.location.href = `${ROTA_APP}/entrar`;
    throw new Error("sessao");
  }
  if (!r.ok) throw new Error("falhou");
}

export default function Tarefa({ dia, passos, anotacao, inicial, proximo, ferramenta, extras }: Props) {
  const router = useRouter();
  const [marcados, setMarcados] = useState<number[]>(inicial.passos);
  const [texto, setTexto] = useState(inicial.anotacao);
  const [feito, setFeito] = useState(inicial.feito);
  const [status, setStatus] = useState("");
  const [erro, setErro] = useState("");
  const [ocupado, setOcupado] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const ultimo = useRef(inicial.anotacao);

  async function alternar(i: number) {
    const novo = marcados.includes(i) ? marcados.filter((x) => x !== i) : [...marcados, i];
    setMarcados(novo);
    setErro("");
    try {
      await salvar({ dia, passos: novo });
    } catch {
      setErro("Não salvou o passo. Confira a internet e toque de novo.");
    }
  }

  // A anotação salva sozinha 1 segundo depois que a pessoa para de digitar.
  useEffect(() => {
    if (texto === ultimo.current) return;
    if (timer.current) clearTimeout(timer.current);
    setStatus("Salvando...");
    timer.current = setTimeout(async () => {
      try {
        await salvar({ dia, anotacao: texto });
        ultimo.current = texto;
        setStatus("Salvo");
      } catch {
        setStatus("Não salvou. Confira a internet.");
      }
    }, 1000);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [texto, dia]);

  async function concluir(valor: boolean) {
    setOcupado(true);
    setErro("");
    try {
      await salvar({ dia, feito: valor, ...(valor ? { passos: passos.map((_, i) => i) } : {}) });
      if (valor) setMarcados(passos.map((_, i) => i));
      setFeito(valor);
      router.refresh();
    } catch {
      setErro("Não salvou. Confira a internet e tente de novo.");
    } finally {
      setOcupado(false);
    }
  }

  const todos = marcados.length >= passos.length;

  return (
    <>
      <section className="gsm-am-secao" aria-labelledby="gsm-passos">
        <h2 id="gsm-passos" className="gsm-am-secao__titulo">Passo a passo</h2>
        <ol className="gsm-passos">
          {passos.map((p, i) => {
            const ok = marcados.includes(i);
            return (
              <li key={i}>
                <label className={`gsm-passo${ok ? " is-feito" : ""}`}>
                  <input type="checkbox" checked={ok} onChange={() => alternar(i)} />
                  <span className="gsm-passo__texto">
                    <span>{p.texto}</span>
                    {p.detalhe ? <span className="gsm-passo__detalhe">{p.detalhe}</span> : null}
                  </span>
                </label>
              </li>
            );
          })}
        </ol>
        {ferramenta ? (
          <Link href={ferramenta.href} className="gsm-am-btn gsm-am-btn--claro gsm-am-btn--cheio" style={{ marginTop: 14 }}>
            {ferramenta.rotulo}
          </Link>
        ) : null}
      </section>

      {extras}

      {anotacao ? (
        <section className="gsm-am-secao gsm-anotacao" aria-labelledby="gsm-anotacao">
          <h2 id="gsm-anotacao" className="gsm-am-secao__titulo">{anotacao.rotulo}</h2>
          <textarea id="gsm-anotacao-campo" aria-labelledby="gsm-anotacao" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder={anotacao.exemplo} />
          <p className="gsm-anotacao__rodape" aria-live="polite">{status || "Fica salvo no app. Só você vê."}</p>
        </section>
      ) : null}

      <div className="gsm-concluir">
        {erro ? <p className="gsm-aviso-erro" role="alert">{erro}</p> : null}
        {feito ? (
          <>
            <div className="gsm-concluir__feito" role="status">
              <b>Dia {dia} feito</b>
              <span>{proximo ? `Amanhã tem o dia ${proximo}. Se tiver tempo, pode adiantar.` : "Você completou os 30 dias."}</span>
            </div>
            {proximo ? (
              <Link href={`${ROTA_APP}/dia/${proximo}`} className="gsm-am-btn gsm-am-btn--cheio">Ir para o dia {proximo}</Link>
            ) : (
              <Link href={`${ROTA_APP}/conta#certificado`} className="gsm-am-btn gsm-am-btn--verde gsm-am-btn--cheio">Ver meu certificado</Link>
            )}
            <button type="button" className="gsm-desfazer" onClick={() => concluir(false)} disabled={ocupado}>Desmarcar este dia</button>
          </>
        ) : (
          <button type="button" className={`gsm-am-btn gsm-am-btn--cheio${todos ? " gsm-am-btn--verde" : ""}`} onClick={() => concluir(true)} disabled={ocupado}>
            {ocupado ? "Salvando..." : "Marcar dia como feito"}
          </button>
        )}
      </div>
    </>
  );
}
