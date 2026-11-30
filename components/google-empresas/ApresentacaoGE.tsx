import Image from "next/image";
import { Check } from "lucide-react";
import FormularioLead, { type CampoLead } from "@/components/site/FormularioLead";
import { Revelar } from "@/components/ui/revelar";
import { getT } from "@/lib/i18n/server";

/* Planos e valores saíram da página: ficam dentro da apresentação do OutBox CMS,
   liberada para quem deixa nome, WhatsApp e e-mail. O lead cai na tabela "leads"
   (jornada apn-cms) e no e-mail do Felipe, e o navegador fica liberado para /apn-cms. */

const CAMPOS: CampoLead[] = [
  { nome: "nome", rotulo: "Nome", tipo: "texto", obrigatorio: true, autoComplete: "name", meia: true },
  { nome: "telefone", rotulo: "WhatsApp", tipo: "tel", obrigatorio: true, autoComplete: "tel", placeholder: "(00) 00000-0000", meia: true },
  { nome: "email", rotulo: "E-mail", tipo: "email", obrigatorio: true, autoComplete: "email" },
];

const DENTRO = [
  "Como o sistema pesquisa o que o seu cliente busca no Google",
  "Artigos com nota 100 em SEO e GEO, publicados no site e no Perfil da Empresa",
  "Automação, aprovação pelo celular e painel de resultados",
  "Os 3 planos, o investimento de implantação e as formas de pagamento",
];

export default function ApresentacaoGE({ tituloClasse }: { tituloClasse: string }) {
  const { t } = getT();
  return (
    <section id="apresentacao" className="cv-auto relative scroll-mt-24 py-20 md:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="glow glow--brand absolute left-1/2 top-1/3 h-[560px] w-[760px] -translate-x-1/2 opacity-70" />
      </div>
      <div className="container-outbox relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <Revelar>
            <span className="pill">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[var(--color-brand)]" />
              {t("Planos e valores")}
            </span>
            <h2 className={`mt-6 ${tituloClasse}`}>{t("Receba a apresentação completa, com os planos e o investimento.")}</h2>
            <p className="mt-5 max-w-[56ch] text-[17px] leading-relaxed text-white/85">
              {t("Deixe seus dados e abra na hora a apresentação do OutBox CMS, o sistema da OutBox que cuida do seu blog e do seu Perfil da Empresa no Google. Lá dentro estão:")}
            </p>
            <ul className="mt-6 grid gap-3">
              {DENTRO.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15.5px] leading-relaxed text-white/85">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand)]/15">
                    <Check className="h-3.5 w-3.5 text-[var(--color-brand)]" strokeWidth={3} aria-hidden />
                  </span>
                  {t(item)}
                </li>
              ))}
            </ul>
            <div className="relative mt-10 hidden max-w-[520px] sm:block">
              <div aria-hidden className="absolute -inset-3 rounded-[28px] bg-[var(--color-brand)]/15 blur-2xl" />
              <div className="relative overflow-hidden rounded-[22px] border border-white/12 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)] [transform:perspective(1200px)_rotateY(6deg)_rotateX(2deg)]">
                <Image
                  src="/apn-cms-og.png"
                  alt={t("Capa da apresentação do OutBox CMS")}
                  width={1200}
                  height={630}
                  sizes="(min-width: 1024px) 520px, 90vw"
                  className="h-auto w-full"
                />
              </div>
            </div>
          </Revelar>

          <Revelar atraso={0.08}>
            <div className="card-dark relative p-6 md:p-8">
              <p className="font-display text-[22px] text-white">{t("Abrir a apresentação")}</p>
              <p className="mt-1.5 mb-6 text-[14.5px] text-[var(--color-fg-muted)]">
                {t("Leva menos de um minuto. A apresentação abre logo depois do envio.")}
              </p>
              <FormularioLead
                jornada="apn-cms"
                campos={CAMPOS}
                servicoPadrao="Apresentação do OutBox CMS (Google Empresas)"
                botao="Ver a apresentação com os planos"
                destino="/apn-cms"
              />
            </div>
          </Revelar>
        </div>
      </div>
    </section>
  );
}
