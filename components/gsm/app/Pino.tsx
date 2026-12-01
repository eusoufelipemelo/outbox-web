import { Check } from "lucide-react";

export default function Pino({ n, feito, atual }: { n: number; feito: boolean; atual: boolean }) {
  return (
    <span className={`gsm-pino${feito ? " is-feito" : atual ? " is-atual" : ""}`} aria-hidden="true">
      {feito ? <Check strokeWidth={3} /> : n}
    </span>
  );
}
