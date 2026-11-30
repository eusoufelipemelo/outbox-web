/* Logo do Google Sem Mistério: lupa com o aro nas quatro cores e um "certo"
   dentro (o mistério resolvido). O símbolo também é o favicon da página. */

export function Simbolo({ tamanho = 36, className = "" }: { tamanho?: number; className?: string }) {
  return (
    <svg className={className} width={tamanho} height={tamanho} viewBox="0 0 64 64" aria-hidden="true">
      <g fill="none" strokeWidth="7">
        <circle cx="27" cy="27" r="18" stroke="#1a73e8" strokeDasharray="28.27 84.82" transform="rotate(-90 27 27)" />
        <circle cx="27" cy="27" r="18" stroke="#d93025" strokeDasharray="28.27 84.82" strokeDashoffset="-28.27" transform="rotate(-90 27 27)" />
        <circle cx="27" cy="27" r="18" stroke="#f9ab00" strokeDasharray="28.27 84.82" strokeDashoffset="-56.55" transform="rotate(-90 27 27)" />
        <circle cx="27" cy="27" r="18" stroke="#188038" strokeDasharray="28.27 84.82" strokeDashoffset="-84.82" transform="rotate(-90 27 27)" />
      </g>
      <path d="M41.5 41.5 56 56" stroke="#202124" strokeWidth="8" strokeLinecap="round" />
      <path d="m19 27.5 5.5 5.5L35.5 22" fill="none" stroke="#202124" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`gsm-logo ${className}`}>
      <Simbolo tamanho={38} />
      <span className="gsm-logo__texto">
        <span className="gsm-logo__nome">Google Sem Mistério</span>
        <span className="gsm-logo__sub">SEO + GEO · um método OutBox</span>
      </span>
    </span>
  );
}
