import Image from "next/image";
import { Marquee } from "@/components/ui/marquee";
import { TESTIMONIALS } from "@/lib/site";

/* Depoimentos no mesmo palco 3D do site da OutBox, em modo claro.
   Componente de servidor: os cartões chegam prontos no HTML. A animação só
   começa no primeiro gesto da pessoa (classe anim-ok do site). */

type Depoimento = (typeof TESTIMONIALS)[number];

function Cartao({ quote, name, role, avatar }: Depoimento) {
  return (
    <figure className="gsm-dep3d__cartao">
      <span aria-hidden="true" className="gsm-dep3d__aspas">
        &rdquo;
      </span>
      <blockquote>{quote}</blockquote>
      <figcaption>
        <Image src={avatar} alt="" width={38} height={38} />
        <span>
          <b>{name}</b>
          <span>{role}</span>
        </span>
      </figcaption>
    </figure>
  );
}

const colunas = [
  TESTIMONIALS.filter((_, i) => i % 3 === 0),
  TESTIMONIALS.filter((_, i) => i % 3 === 1),
  TESTIMONIALS.filter((_, i) => i % 3 === 2),
  [...TESTIMONIALS].reverse(),
];

export default function Depoimentos3D() {
  return (
    <section className="gsm-dep3d" aria-labelledby="gsm-dep-titulo">
      <div className="gsm-wrap">
        <div className="gsm-dep3d__cabeca">
          <p className="gsm-chip">Quem já trabalhou com a OutBox</p>
          <h2 id="gsm-dep-titulo">O resultado quem conta são eles.</h2>
          <div className="gsm-cores gsm-cores--centro" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
      </div>

      <div className="gsm-dep3d__palco" aria-hidden="true">
        <div className="gsm-dep3d__plano">
          {colunas.map((coluna, i) => (
            <Marquee key={i} vertical pauseOnHover reverse={i % 2 === 1} repeat={coluna.length >= 4 ? 2 : 3} className="[--duration:46s] [--gap:1rem]">
              {coluna.map((d) => (
                <Cartao key={`${i}-${d.name}`} {...d} />
              ))}
            </Marquee>
          ))}
        </div>
      </div>

      <div className="gsm-sr">
        <h3>Depoimentos de clientes da OutBox</h3>
        <ul>
          {TESTIMONIALS.map((d) => (
            <li key={d.name}>
              <blockquote>{d.quote}</blockquote>
              <cite>
                {d.name}, {d.role}
              </cite>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
