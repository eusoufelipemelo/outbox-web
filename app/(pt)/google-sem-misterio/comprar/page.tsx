import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/gsm/Logo";
import FormCompra from "@/components/gsm/FormCompra";
import { SeloGarantia } from "@/components/gsm/Telas";
import { GSM } from "@/components/gsm/conteudo";
import { googleSans } from "@/components/gsm/fonte";
import "@/components/gsm/gsm.css";
import "@/components/gsm/cookies.css";
import FonteCookies from "@/components/gsm/FonteCookies";

export const metadata: Metadata = {
  title: "Comprar o Google Sem Mistério",
  robots: { index: false, follow: false },
};

type Props = { searchParams: Promise<{ teste?: string }> };

const LEVA = [
  "App com a trilha de 30 dias, uma tarefa por dia",
  "Buscador de demanda, 52 posts, 30 comandos de IA e checklist nota 100",
  "1 ano de acesso, com as atualizações do método",
];

export default async function Comprar({ searchParams }: Props) {
  const { teste } = await searchParams;
  const eTeste = teste === "1";
  const preco = eTeste ? "R$ 1,00" : `R$ ${GSM.preco}`;

  return (
    <div className={`${googleSans.variable} gsm-lp`}>
      <header className="gsm-compra__topo">
        <div className="gsm-wrap">
          <Link href={GSM.rota} aria-label="Voltar para a página do Google Sem Mistério"><Logo /></Link>
        </div>
      </header>
      <main className="gsm-wrap gsm-compra">
        <div className="gsm-compra__texto">
          <h1>Falta pouco para começar</h1>
          <p className="gsm-lead">Preencha os seus dados. Em seguida você paga com Pix ou cartão, e o acesso ao app chega no seu e-mail na hora.</p>
          {eTeste ? <p className="gsm-form__erro">Compra de teste de R$ 1,00. Só funciona com o painel do site aberto e logado; fora isso, cobra o valor normal.</p> : null}
        </div>

        <section className="gsm-compra__resumo" aria-label="Resumo do pedido">
          <div className="gsm-compra__produto">
            <div>
              <b>{GSM.nome}</b>
              <span>{GSM.subtitulo}, com app</span>
            </div>
            <SeloGarantia tamanho={72} />
          </div>
          <ul>
            {LEVA.map((t) => <li key={t}>{t}</li>)}
          </ul>
          <div className="gsm-compra__preco">
            <span>Total no Pix</span>
            <b>{preco}</b>
          </div>
          <p className="gsm-compra__cond">
            <b>{preco} é o valor à vista, somente no Pix.</b> {eTeste ? "No cartão, com juros." : `Ou em até ${GSM.parcela.vezes}x de ${GSM.parcela.valor} no cartão de crédito, com juros.`} Garantia de 7 dias.
          </p>
        </section>

        <section className="gsm-compra__form" aria-label="Seus dados">
          <FormCompra teste={eTeste} />
          <p className="gsm-compra__seguro">Pagamento seguro pela InfinitePay. Na próxima tela você escolhe Pix ou cartão.</p>
        </section>
      </main>
      <FonteCookies familia={googleSans.style.fontFamily} />
    </div>
  );
}
