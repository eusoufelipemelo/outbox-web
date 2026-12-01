import { semanaDoDia } from "./trilha";

const CORES = ["#1a73e8", "#d93025", "#f9ab00", "#188038"];

/**
 * O aro da lupa do logo, dividido nos 30 dias. Cada dia feito acende na cor
 * da sua semana; o dia de hoje aparece em azul claro.
 */
export default function Anel({ feitos, atual, tamanho = 120 }: { feitos: Set<number>; atual: number; tamanho?: number }) {
  const r = 50;
  const c = 2 * Math.PI * r;
  const fatia = c / 30;
  const vao = 2.4;
  return (
    <div className="gsm-anel" style={{ width: tamanho, height: tamanho }}>
      <svg width={tamanho} height={tamanho} viewBox="0 0 120 120" aria-hidden="true">
        {Array.from({ length: 30 }, (_, i) => {
          const n = i + 1;
          const cor = feitos.has(n) ? CORES[semanaDoDia(n)] : n === atual ? "#aecbfa" : "#e3e5e8";
          return (
            <circle
              key={n}
              cx="60"
              cy="60"
              r={r}
              fill="none"
              stroke={cor}
              strokeWidth="11"
              strokeDasharray={`${fatia - vao} ${c - fatia + vao}`}
              strokeDashoffset={-i * fatia}
              transform="rotate(-90 60 60)"
            />
          );
        })}
      </svg>
      <div className="gsm-anel__centro">
        <b>{feitos.size}</b>
        <span>de 30 dias</span>
      </div>
    </div>
  );
}
