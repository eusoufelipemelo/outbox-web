import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { ROTA_APP } from "@/components/gsm/app/trilha";

export default function Voltar() {
  return <Link href={`${ROTA_APP}/ferramentas`} className="gsm-am-voltar"><ChevronLeft aria-hidden="true" />Ferramentas</Link>;
}
