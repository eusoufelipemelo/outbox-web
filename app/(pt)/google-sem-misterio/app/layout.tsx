import type { Metadata, Viewport } from "next";
import { googleSans } from "@/components/gsm/fonte";
import "@/components/gsm/app/app.css";
import "@/components/gsm/cookies.css";
import FonteCookies from "@/components/gsm/FonteCookies";

export const metadata: Metadata = {
  title: { default: "Google Sem Mistério", template: "%s | Google Sem Mistério" },
  description: "Área de membros do Google Sem Mistério.",
  robots: { index: false, follow: false },
  appleWebApp: { capable: true, title: "Sem Mistério", statusBarStyle: "default" },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function LayoutApp({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${googleSans.variable} gsm-appm`}>
      {children}
      <FonteCookies familia={googleSans.style.fontFamily} />
    </div>
  );
}
