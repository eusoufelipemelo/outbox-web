import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/legal/LegalPage";
import { CMS_ATUALIZADO_EM } from "@/lib/legal";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Termos de Uso do OutBox CMS",
  description: "As regras para usar o OutBox CMS, o sistema de conteúdo e publicação da OutBox Group.",
  alternates: { canonical: "/termos-cms" },
};

export default function TermosCms() {
  return (
    <LegalPage
      titulo="Termos de Uso do OutBox CMS"
      resumo="As regras para usar o OutBox CMS e conectar a ele as contas da sua empresa no Google, no Instagram e no LinkedIn."
      atualizadoEm={CMS_ATUALIZADO_EM}
    >
      <p>
        <a href="#english">Read these terms in English</a>
      </p>

      <h2>1. O serviço</h2>
      <p>
        O OutBox CMS, em cms.outboxgroup.com.br, é operado pela OutBox Group (razão social {SITE.razaoSocial}, CNPJ{" "}
        {SITE.cnpj}). Ele ajuda empresas a planejar, aprovar e publicar conteúdo no blog, no
        Perfil da Empresa no Google, no Instagram e no LinkedIn. O acesso é liberado pela
        OutBox para a equipe e para empresas com contrato ativo.
      </p>

      <h2>2. Sua conta</h2>
      <p>
        Você é responsável pelo login e pela senha da sua conta e por avisar a gente se
        perceber qualquer uso que não reconheça. Cada acesso é pessoal.
      </p>

      <h2>3. Contas conectadas</h2>
      <p>
        Ao conectar uma conta do Google, do Instagram ou do LinkedIn, você confirma que tem
        autorização para administrá-la e permite que o sistema publique nela o conteúdo
        aprovado. Você pode desconectar a qualquer momento. O uso dessas plataformas
        continua sujeito aos termos de cada uma.
      </p>

      <h2>4. Conteúdo e aprovação</h2>
      <p>
        Os textos e imagens são preparados com ajuda de inteligência artificial e revisados
        por pessoas. A empresa aprova o que será publicado e é responsável pelas
        informações sobre o próprio negócio, como preços, serviços e promoções. Não
        publique, por meio do sistema, conteúdo ilegal, enganoso ou que viole direitos de
        terceiros.
      </p>

      <h2>5. Valores</h2>
      <p>
        Os valores, prazos e o que está incluído ficam no contrato ou na proposta aceita.
        Recursos extras com cobrança, como análises adicionais de tema, mostram o valor antes
        de serem usados.
      </p>

      <h2>6. Disponibilidade</h2>
      <p>
        Trabalhamos para manter o sistema no ar, mas ele depende de serviços de terceiros
        (Google, Meta, LinkedIn, provedores de IA e hospedagem) que podem mudar ou ficar
        fora do ar. Não garantimos posição em buscas nem resultados específicos.
      </p>

      <h2>7. Suspensão e encerramento</h2>
      <p>
        Podemos suspender o acesso em caso de uso indevido, risco de segurança ou fim do
        contrato. Ao encerrar, as contas conectadas são desconectadas e os dados seguem os
        prazos da <Link href="/privacidade-cms">Política de Privacidade do OutBox CMS</Link>.
      </p>

      <h2>8. Responsabilidade</h2>
      <p>
        A OutBox responde pelos danos que causar diretamente, nos limites da lei. Não
        respondemos por decisões das plataformas, como a remoção de um post pelo Instagram
        ou a suspensão de um perfil pelo Google.
      </p>

      <h2>9. Foro</h2>
      <p>
        Estes termos são regidos pelas leis brasileiras. Fica eleito o foro da comarca de
        Santa Cruz do Rio Pardo, São Paulo. Contato:{" "}
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
      </p>

      <hr />

      <h2 id="english">OutBox CMS Terms of Service (English)</h2>
      <p>Last updated: November 30, 2026.</p>
      <ol>
        <li>
          <strong>The service.</strong> OutBox CMS (cms.outboxgroup.com.br) is operated by
          OutBox Group (legal name {SITE.razaoSocial}, CNPJ {SITE.cnpj}). It helps businesses plan, approve and publish
          content on their blog, Google Business Profile, Instagram and LinkedIn. Access is
          granted by OutBox to its team and to businesses with an active contract.
        </li>
        <li>
          <strong>Your account.</strong> You are responsible for your login credentials and
          for telling us about any use you do not recognize.
        </li>
        <li>
          <strong>Connected accounts.</strong> By connecting a Google, Instagram or LinkedIn
          account you confirm you are authorized to manage it and allow the system to publish
          approved content to it. You can disconnect at any time. Each platform&apos;s own
          terms still apply.
        </li>
        <li>
          <strong>Content.</strong> Texts and images are drafted with AI and reviewed by
          people. The business approves what is published and is responsible for
          information about its own products and services. Do not use the system to publish
          illegal or misleading content or content that infringes third-party rights.
        </li>
        <li>
          <strong>Fees.</strong> Prices and scope are set in the contract or accepted
          proposal. Paid extras always show the price before use.
        </li>
        <li>
          <strong>Availability.</strong> The service depends on third parties (Google, Meta,
          LinkedIn, AI and hosting providers) and may be affected by their changes or
          outages. We do not guarantee search rankings or specific results.
        </li>
        <li>
          <strong>Suspension and termination.</strong> We may suspend access for misuse,
          security risk or end of contract. On termination, connected accounts are
          disconnected and data is handled as described in the{" "}
          <Link href="/privacidade-cms#english">OutBox CMS Privacy Policy</Link>.
        </li>
        <li>
          <strong>Liability and law.</strong> OutBox is liable for damages it directly
          causes, within legal limits, and not for platform decisions such as post removals
          or profile suspensions. These terms are governed by Brazilian law, with venue in
          Santa Cruz do Rio Pardo, São Paulo. Contact: {SITE.email}.
        </li>
      </ol>
    </LegalPage>
  );
}
