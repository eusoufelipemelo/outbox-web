import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { LEGAL_LINKS, SITE, whatsappLink } from "@/lib/site";
import { getT } from "@/lib/i18n/server";
import VoltarAoTopo from "@/components/site/VoltarAoTopo";
import { ROTA_REGIAO, SEDE } from "@/lib/regiao";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  const { t, href, locale } = getT();

  return (
    <footer className="relative overflow-hidden border-t border-white/8 pt-20 pb-10">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="glow glow--brand absolute -bottom-52 left-1/2 h-[520px] w-[720px] -translate-x-1/2 opacity-70" />
      </div>

      <div className="container-outbox relative z-10">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          {/* Marca */}
          <div>
            <VoltarAoTopo rotulo={t("Voltar ao topo")}>
              <Image
                src="/brand/outbox-horizontal-branco.svg"
                alt="OutBox Soluções Digitais"
                width={227}
                height={56}
                className="h-[56px] w-auto"
              />
            </VoltarAoTopo>
            <p className="mt-6 max-w-[38ch] leading-relaxed text-[var(--color-fg-muted)]">
              {t("Sistemas, sites, marcas e apresentações que colocam a sua empresa na frente. Feito com estratégia, tecnologia e capricho.")}
            </p>

            <div className="mt-7 flex gap-3">
              <a
                href={SITE.instagramBrand}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("Instagram da OutBox Group, {perfil}", { perfil: SITE.instagramBrandHandle })}
                className="group flex cursor-pointer items-center gap-2.5 min-h-11 rounded-full border border-white/12 px-4 py-2.5 text-[13.5px] text-white/80 transition-colors duration-300 hover:border-[var(--color-brand)]/50 hover:text-white"
              >
                <InstagramIcon className="h-4 w-4 text-[var(--color-brand)]" />
                {SITE.instagramBrandHandle}
              </a>
              <a
                href={SITE.instagramPersonal}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("Instagram do Felipe Melo, {perfil}", { perfil: SITE.instagramPersonalHandle })}
                className="group flex cursor-pointer items-center gap-2.5 min-h-11 rounded-full border border-white/12 px-4 py-2.5 text-[13.5px] text-white/80 transition-colors duration-300 hover:border-[var(--color-brand)]/50 hover:text-white"
              >
                <InstagramIcon className="h-4 w-4 text-[var(--color-brand)]" />
                {SITE.instagramPersonalHandle}
              </a>
            </div>
          </div>

          {/* Navegação */}
          <nav aria-label={t("Rodapé")}>
            <h2 className="font-display text-[15px] uppercase tracking-widest text-[var(--color-fg-subtle)]">
              {t("Navegar")}
            </h2>
            <ul className="mt-3 flex flex-col">
              {[
                { href: "/servicos", label: "Serviços" },
                { href: "/consultoria-empresarial", label: "Consultoria Empresarial" },
                { href: "/mentoria", label: "Mentorias" },
                { href: "/#processo", label: "Processo" },
                { href: "/#sobre", label: "Sobre" },
                { href: "/cases", label: "Cases" },
                { href: "/google-empresas", label: "Google Empresas" },
                { href: "/blog", label: "Blog" },
                { href: "/#contato", label: "Contato" },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={href(l.href)}
                    className="inline-flex min-h-11 min-w-11 cursor-pointer items-center text-[15px] text-[var(--color-fg-muted)] transition-colors duration-200 hover:text-[var(--color-brand)]"
                  >
                    {t(l.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contato */}
          <div>
            <h2 className="font-display text-[15px] uppercase tracking-widest text-[var(--color-fg-subtle)]">
              {t("Contato")}
            </h2>
            <ul className="mt-3 flex flex-col gap-1">
              <li>
                <a
                  href={whatsappLink(undefined, t)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-11 cursor-pointer items-center gap-3 text-[15px] text-[var(--color-fg-muted)] transition-colors duration-200 hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[var(--color-brand)]" />
                  {SITE.phoneDisplay}
                  <span className="text-[13px] text-[var(--color-fg-subtle)]">WhatsApp</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${SITE.telefoneSedeE164}`}
                  className="group flex min-h-11 cursor-pointer items-center gap-3 text-[15px] text-[var(--color-fg-muted)] transition-colors duration-200 hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[var(--color-brand)]" />
                  {SITE.telefoneSede}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="group flex min-h-11 cursor-pointer items-center gap-3 break-all text-[15px] text-[var(--color-fg-muted)] transition-colors duration-200 hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[var(--color-brand)]" />
                  {SITE.email}
                </a>
              </li>
              <li className="flex min-h-11 items-start gap-3 py-2.5 text-[15px] text-[var(--color-fg-muted)]">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[var(--color-brand)]" />
                {/* Nome, endereço e telefone iguais em todo lugar ajudam o SEO local. */}
                <address className="not-italic leading-relaxed">
                  {SITE.endereco.rua}, {SITE.endereco.bairro}
                  <br />
                  {SITE.endereco.cidade}, <span className="whitespace-nowrap">{SITE.endereco.cep}</span>
                  {locale === "pt" && (
                    <Link
                      href={ROTA_REGIAO}
                      className="mt-1 block text-white/80 underline-offset-4 transition-colors hover:text-[var(--color-brand-soft)] hover:underline"
                    >
                      Atendimento em {SEDE.cidade} e região
                    </Link>
                  )}
                </address>
              </li>
            </ul>

            <Link
              href={href("/#contato")}
              className="borda-viva group mt-7 inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-white px-5 py-3 text-[14.5px] font-medium text-black transition-all duration-300 hover:shadow-[0_12px_30px_rgba(255,255,255,0.14)]"
            >
              {t("Começar projeto")}
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={2.4}
              />
            </Link>
          </div>
        </div>

        {/* Links legais */}
        <nav
          aria-label={t("Documentos legais")}
          className="mt-12 flex flex-wrap justify-center gap-x-6 border-t border-white/8 pt-6 text-[13.5px]"
        >
          {LEGAL_LINKS.map((l) => (
            <Link
              key={l.href}
              href={href(l.href)}
              className="inline-flex min-h-11 min-w-11 cursor-pointer items-center text-[var(--color-fg-muted)] transition-colors duration-200 hover:text-[var(--color-brand)]"
            >
              {t(l.label)}
            </Link>
          ))}
        </nav>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 text-[13.5px] text-[var(--color-fg-subtle)] sm:flex-row">
          <p className="text-center sm:text-left">
            © {year} {SITE.name}. {t("Todos os direitos reservados.")}
            <br className="sm:hidden" />
            <span className="sm:ml-2">{SITE.razaoSocial}, CNPJ {SITE.cnpj}</span>
          </p>
          <p>
            {t("Desenvolvido por")}{" "}
            <a
              href={href("/")}
              className="inline-flex min-h-11 cursor-pointer items-center text-white/70 transition-colors hover:text-[var(--color-brand)]"
            >
              OutBox Soluções Digitais
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
