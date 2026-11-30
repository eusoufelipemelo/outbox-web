import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/legal/LegalPage";
import { CMS_ATUALIZADO_EM } from "@/lib/legal";
import { SITE } from "@/lib/site";

/* Política do OutBox CMS (cms.outboxgroup.com.br). É a política que aparece na
   tela de permissão do Google e no app da Meta, por isso tem a versão em inglês
   logo abaixo, para os revisores das duas plataformas. */

export const metadata: Metadata = {
  title: "Política de Privacidade do OutBox CMS",
  description:
    "Como o OutBox CMS, sistema da OutBox Group, usa os dados das contas do Google, do Instagram e do LinkedIn que as empresas conectam a ele.",
  alternates: { canonical: "/privacidade-cms" },
};

export default function PrivacidadeCms() {
  return (
    <LegalPage
      titulo="Política de Privacidade do OutBox CMS"
      resumo="O OutBox CMS publica conteúdo no Google, no Instagram e no LinkedIn em nome das empresas que o autorizam. Aqui está o que ele lê, o que guarda e o que nunca faz com esses dados."
      atualizadoEm={CMS_ATUALIZADO_EM}
    >
      <p>
        <a href="#english">Read this policy in English</a>
      </p>

      <h2>1. O que é o OutBox CMS</h2>
      <p>
        O OutBox CMS é o sistema da OutBox Group (razão social {SITE.razaoSocial}, CNPJ {SITE.cnpj}) que fica em{" "}
        <a href="https://cms.outboxgroup.com.br">cms.outboxgroup.com.br</a>. Com ele, a
        nossa equipe e as empresas clientes planejam, aprovam e publicam artigos de blog,
        novidades no Perfil da Empresa no Google, posts no Instagram e no LinkedIn.
      </p>
      <p>
        Esta política vale para quem usa o sistema e para as contas conectadas a ele. Os
        dados enviados pelos formulários do site seguem a{" "}
        <Link href="/privacidade">Política de Privacidade do site</Link>.
      </p>

      <h2>2. O que coletamos</h2>
      <h3>Conta no sistema</h3>
      <p>
        Nome, e-mail e, se você preencher, telefone, cargo e foto. Guardamos também os
        artigos, imagens, temas enviados e aprovações feitas dentro do sistema.
      </p>

      <h3>Conta Google (quando você conecta)</h3>
      <ul>
        <li>
          <strong>Identificação:</strong> o e-mail da conta Google, para mostrar qual
          conta está conectada.
        </li>
        <li>
          <strong>Perfil da Empresa no Google</strong> (permissão{" "}
          <em>business.manage</em>): a lista de contas e locais que você administra, as
          informações desses perfis, as avaliações e as métricas de desempenho. Com a sua
          autorização, o sistema publica novidades no perfil e responde avaliações.
        </li>
        <li>
          <strong>Google Search Console</strong> (permissão <em>webmasters.readonly</em>,
          somente leitura): a lista de sites e os dados de busca de cada um (termos
          buscados, cliques, impressões e posição), para sugerir pautas que as pessoas
          procuram de verdade.
        </li>
      </ul>

      <h3>Conta profissional do Instagram (quando você conecta)</h3>
      <p>
        Pelo login de empresa do Instagram (permissões <em>instagram_business_basic</em> e{" "}
        <em>instagram_business_content_publish</em>), recebemos o identificador e o nome de
        usuário da conta e uma chave de acesso. Usamos isso só para publicar as imagens e
        legendas que a empresa aprovou. O sistema <strong>não lê</strong> mensagens
        diretas, seguidores nem comentários.
      </p>

      <h3>LinkedIn (quando você conecta)</h3>
      <p>
        O identificador do perfil, as páginas que você administra e os posts que o sistema
        publica nelas a seu pedido.
      </p>

      <h3>Dados técnicos</h3>
      <p>
        Registros de acesso e o endereço de IP, para segurança e para evitar abuso.
      </p>

      <h2>3. Para que usamos</h2>
      <ul>
        <li>Publicar no blog, no Google, no Instagram e no LinkedIn o que foi aprovado;</li>
        <li>Mostrar relatórios e o desempenho do conteúdo para a própria empresa;</li>
        <li>Sugerir pautas e melhorar textos com base no que o público busca.</li>
      </ul>
      <p>
        <strong>Não vendemos</strong> dados, não usamos para publicidade, não montamos
        perfil de comportamento e não usamos dados das contas conectadas para treinar
        modelos de inteligência artificial, nossos ou de terceiros.
      </p>

      <h2>4. Dados recebidos das APIs do Google</h2>
      <p>
        O uso e a transferência, para qualquer outro aplicativo, das informações recebidas
        das APIs do Google pelo OutBox CMS seguem a{" "}
        <a href="https://developers.google.com/terms/api-services-user-data-policy">
          Política de Dados do Usuário dos Serviços de API do Google
        </a>
        , incluindo os requisitos de Uso Limitado. Na prática:
      </p>
      <ul>
        <li>usamos esses dados só para os recursos descritos acima, que você vê no sistema;</li>
        <li>não transferimos esses dados a terceiros, exceto o necessário para o recurso funcionar, por exigência legal ou com o seu consentimento;</li>
        <li>ninguém da equipe lê esses dados, a não ser com a sua permissão, para investigar abuso ou falha de segurança, ou por obrigação legal;</li>
        <li>não usamos esses dados para publicidade nem os vendemos.</li>
      </ul>

      <h2>5. Inteligência artificial</h2>
      <p>
        Os textos são escritos com a ajuda de provedores de inteligência artificial
        (OpenRouter e Google Gemini) e as imagens com a Magnific. Enviamos a eles só o
        necessário para gerar o conteúdo pedido: o assunto, as informações da empresa e,
        quando houver, os termos de busca do Search Console da própria empresa. Nada é
        publicado sem passar pela aprovação de uma pessoa.
      </p>

      <h2>6. Onde os dados ficam</h2>
      <p>
        No banco de dados do <strong>Supabase</strong> e em servidor próprio administrado
        pela OutBox Group. As chaves de acesso do Google, do Instagram e do LinkedIn ficam{" "}
        <strong>cifradas</strong> (AES-256-GCM). Esses fornecedores podem processar dados
        fora do Brasil, sempre por conexão criptografada e só no necessário para o serviço
        funcionar.
      </p>

      <h2>7. Por quanto tempo guardamos</h2>
      <ul>
        <li>
          <strong>Chaves de acesso:</strong> enquanto a conta estiver conectada. Ao
          desconectar, elas são apagadas.
        </li>
        <li>
          <strong>Dados do Search Console:</strong> são consultados na hora. Guardamos só
          os termos usados como justificativa de uma pauta.
        </li>
        <li>
          <strong>Conteúdo e conta:</strong> durante o contrato e por até 90 dias depois do
          fim, salvo o que a lei obrigue a manter.
        </li>
      </ul>

      <h2>8. Como desconectar e excluir</h2>
      <p>
        Você pode desconectar qualquer conta a qualquer momento, no próprio sistema ou
        direto no Google, no Instagram e no LinkedIn. Para apagar todos os seus dados, veja
        as <Link href="/exclusao-de-dados">instruções de exclusão de dados</Link>.
      </p>

      <h2>9. Seus direitos</h2>
      <p>
        Você pode pedir confirmação, acesso, correção, portabilidade ou exclusão dos seus
        dados, além de revogar consentimentos. Explicamos como na página{" "}
        <Link href="/lgpd">LGPD e seus direitos</Link>.
      </p>

      <h2>10. Menores de idade</h2>
      <p>O OutBox CMS é feito para empresas e não se destina a menores de 18 anos.</p>

      <h2>11. Mudanças e contato</h2>
      <p>
        Se mudarmos algo relevante, atualizamos a data no topo desta página. Dúvidas ou
        pedidos: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. Respondemos em até 15
        dias.
      </p>

      <hr />

      <h2 id="english">OutBox CMS Privacy Policy (English)</h2>
      <p>Last updated: November 30, 2026.</p>

      <h3>1. What OutBox CMS is</h3>
      <p>
        OutBox CMS is a content management system operated by OutBox Group (Brazilian
        company registration CNPJ {SITE.cnpj}, legal name {SITE.razaoSocial}), available at cms.outboxgroup.com.br. Our team
        and our business clients use it to plan, approve and publish blog articles, Google
        Business Profile updates, and Instagram and LinkedIn posts on behalf of the
        businesses that authorize it.
      </p>

      <h3>2. Data we collect</h3>
      <ul>
        <li>
          <strong>System account:</strong> name, email and, optionally, phone, job title
          and photo, plus the articles, images, topics and approvals created in the system.
        </li>
        <li>
          <strong>Google account (when you connect it):</strong> your Google account email
          (to show which account is connected); with the <em>business.manage</em> scope, the
          Business Profile accounts and locations you manage, their profile information,
          reviews and performance metrics, so the system can publish updates and reply to
          reviews on your behalf; with the read-only <em>webmasters.readonly</em> scope, your
          Search Console sites and search data (queries, clicks, impressions and position),
          used to suggest content topics.
        </li>
        <li>
          <strong>Instagram professional account (when you connect it):</strong> through
          Instagram Business Login (<em>instagram_business_basic</em> and{" "}
          <em>instagram_business_content_publish</em>), the account ID, username and an access
          token, used only to publish the images and captions the business approved. We do
          not read direct messages, followers or comments.
        </li>
        <li>
          <strong>LinkedIn (when you connect it):</strong> your profile ID, the pages you
          administer and the posts the system publishes at your request.
        </li>
        <li>
          <strong>Technical data:</strong> access logs and IP address, for security and abuse
          prevention.
        </li>
      </ul>

      <h3>3. How we use it</h3>
      <p>
        Only to provide the features you see in the system: publishing approved content,
        showing reports to the business itself, and suggesting topics based on real search
        demand. We do not sell data, use it for advertising, build behavioral profiles, or
        use data from connected accounts to train artificial intelligence models, ours or
        anyone else&apos;s.
      </p>

      <h3>4. Google user data</h3>
      <p>
        OutBox CMS&apos;s use and transfer to any other app of information received from
        Google APIs will adhere to the{" "}
        <a href="https://developers.google.com/terms/api-services-user-data-policy">
          Google API Services User Data Policy
        </a>
        , including the Limited Use requirements. We use Google user data only to provide
        the user-facing features described above; we do not transfer it to third parties
        except as necessary to provide those features, to comply with the law, or with your
        consent; our staff does not read it unless you allow it, for security purposes or as
        required by law; and we never use it for advertising or sell it.
      </p>

      <h3>5. Artificial intelligence</h3>
      <p>
        Texts are drafted with AI providers (OpenRouter and Google Gemini) and images with
        Magnific. We send them only what is needed to create the requested content: the
        topic, business information and, when available, the business&apos;s own Search
        Console queries. Nothing is published without approval by a person.
      </p>

      <h3>6. Storage and security</h3>
      <p>
        Data is stored on Supabase and on a server managed by OutBox Group. Google,
        Instagram and LinkedIn access tokens are encrypted at rest (AES-256-GCM). All
        traffic uses HTTPS. Providers may process data outside Brazil, always over encrypted
        connections and only as needed to run the service.
      </p>

      <h3>7. Retention</h3>
      <p>
        Access tokens are kept while the account is connected and deleted when it is
        disconnected. Search Console data is fetched on demand; we keep only the queries
        cited as the reason for a suggested topic. Content and account data are kept during
        the contract and up to 90 days after it ends, except where the law requires longer.
      </p>

      <h3>8. Disconnecting and deleting your data</h3>
      <p>
        You can disconnect any account at any time, in the system or directly in Google,
        Instagram or LinkedIn. To delete all your data, follow the{" "}
        <Link href="/exclusao-de-dados#english">data deletion instructions</Link>.
      </p>

      <h3>9. Your rights and contact</h3>
      <p>
        Under Brazil&apos;s data protection law (LGPD) you may request access, correction,
        portability or deletion of your data and withdraw consent. OutBox CMS is intended for
        businesses and not for anyone under 18. Contact:{" "}
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. We reply within 15 days.
      </p>
    </LegalPage>
  );
}
