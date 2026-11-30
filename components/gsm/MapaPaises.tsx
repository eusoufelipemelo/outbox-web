import { MAPAS } from "./mapas";
import { PAISES } from "./conteudo";

/* Onde estão as empresas atendidas pela OutBox: um mapa pontilhado por país,
   nas cores do Google. SVG puro, leve e sem imagem para baixar. */

type Chave = keyof typeof MAPAS;

function Mapa({ pais, passo, raio }: { pais: Chave; passo: number; raio: number }) {
  const m = MAPAS[pais];
  const id = `gsm-pontos-${pais}`;
  return (
    <svg className="gsm-mapa__svg" viewBox={`0 0 ${m.w} ${m.h}`} aria-hidden="true" focusable="false">
      <defs>
        <pattern id={id} width={passo} height={passo} patternUnits="userSpaceOnUse">
          <circle cx={passo / 2} cy={passo / 2} r={raio} fill="currentColor" />
        </pattern>
      </defs>
      <path d={m.d} fill="currentColor" opacity="0.1" />
      <path d={m.d} fill={`url(#${id})`} />
      {m.pinos.map(([x, y]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
          <circle r={passo * 1.9} fill="currentColor" opacity="0.18" />
          <circle r={passo * 0.95} fill="#fff" />
          <circle r={passo * 0.6} fill="currentColor" />
        </g>
      ))}
    </svg>
  );
}

export default function MapaPaises() {
  const [brasil, ...fora] = PAISES;
  return (
    <ul className="gsm-mapa" aria-label="Empresas atendidas pela OutBox por país">
      <li className={`gsm-mapa__pais gsm-mapa__pais--grande gsm-mapa--${brasil.cor}`}>
        <Mapa pais={brasil.mapa} passo={9} raio={2.9} />
        <span className="gsm-mapa__texto">
          <b>{brasil.valor}</b>
          <span>{brasil.rotulo}</span>
        </span>
      </li>
      {fora.map((p) => (
        <li key={p.mapa} className={`gsm-mapa__pais gsm-mapa--${p.cor}`}>
          <span className="gsm-mapa__caixa">
            <Mapa pais={p.mapa} passo={p.passo} raio={p.passo * 0.32} />
          </span>
          <span className="gsm-mapa__texto">
            <b>{p.valor}</b>
            <span>{p.rotulo}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
