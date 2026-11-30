import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Deck from "@/components/apn-cms/Deck";
import { SITE } from "@/lib/site";

/** Google Sans (OFL, Google Fonts), servida pelo próprio site: só nesta apresentação. */
const googleSans = localFont({
  src: "../../fonts/GoogleSans-latin.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-gsans",
  display: "swap",
  fallback: ["Arial", "sans-serif"],
});

const titulo = "OutBox CMS: seu negócio encontrado no Google todos os dias";
const descricao =
  "O sistema da OutBox que pesquisa o que seus clientes buscam, escreve artigos com nota 100 em SEO e GEO e publica no site, no Google Empresas, no Instagram e no LinkedIn. Veja como funciona.";

export const metadata: Metadata = {
  title: { absolute: "OutBox CMS | Apresentação" },
  description: descricao,
  alternates: { canonical: `${SITE.url}/apn-cms` },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: `${SITE.url}/apn-cms`,
    siteName: SITE.name,
    title: titulo,
    description: descricao,
    images: [{ url: "/apn-cms-og.png", width: 1200, height: 630, alt: "OutBox CMS: seu negócio encontrado no Google todos os dias" }],
  },
  twitter: { card: "summary_large_image", title: titulo, description: descricao, images: ["/apn-cms-og.png"] },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function Page() {
  return <Deck fontClass={googleSans.variable} />;
}
