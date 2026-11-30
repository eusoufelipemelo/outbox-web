import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/legal/LegalPage";
import { CMS_ATUALIZADO_EM } from "@/lib/legal";
import { SITE } from "@/lib/site";

/* URL de instruções de exclusão de dados exigida pela Meta (app OutBox CMS) e
   citada na política do OutBox CMS. */

export const metadata: Metadata = {
  title: "Exclusão de dados do OutBox CMS",
  description:
    "Como desconectar suas contas do Google, do Instagram e do LinkedIn do OutBox CMS e pedir a exclusão de todos os seus dados.",
  alternates: { canonical: "/exclusao-de-dados" },
};

const assunto = encodeURIComponent("Exclusão de dados do OutBox CMS");

export default function ExclusaoDeDados() {
  return (
    <LegalPage
      titulo="Exclusão de dados do OutBox CMS"
      resumo="Você pode desconectar suas contas na hora e pedir que a gente apague todos os seus dados. Veja como fazer cada um."
      atualizadoEm={CMS_ATUALIZADO_EM}
    >
      <p>
        <a href="#english">Read these instructions in English</a>
      </p>

      <h2>Pedir a exclusão de todos os dados</h2>
      <ol>
        <li>
          Mande um e-mail para{" "}
          <a href={`mailto:${SITE.email}?subject=${assunto}`}>{SITE.email}</a> com o assunto
          &ldquo;Exclusão de dados do OutBox CMS&rdquo;, a partir do e-mail da sua conta.
        </li>
        <li>
          Informe o nome da empresa e, se quiser, o nome de usuário do Instagram ou a conta
          Google conectada.
        </li>
        <li>
          Em até 30 dias apagamos as chaves de acesso, os dados das contas conectadas, o
          conteúdo e a sua conta no sistema, e confirmamos por e-mail. Só mantemos o que a
          lei obrigar, como documentos fiscais.
        </li>
      </ol>
      <p>
        Também atendemos pelo WhatsApp {SITE.phoneDisplay}.
      </p>

      <h2>Desconectar uma conta agora mesmo</h2>
      <p>Você não precisa esperar a gente para cortar o acesso do sistema:</p>
      <ul>
        <li>
          <strong>Instagram:</strong> no app, abra Configurações e privacidade → Permissões
          do site → Apps e sites, e remova o &ldquo;OutBox CMS&rdquo;.
        </li>
        <li>
          <strong>Google:</strong> acesse{" "}
          <a href="https://myaccount.google.com/connections">
            myaccount.google.com/connections
          </a>
          , escolha &ldquo;OutBox CMS&rdquo; e remova o acesso.
        </li>
        <li>
          <strong>LinkedIn:</strong> em Configurações → Privacidade dos dados → Serviços
          permitidos, remova o OutBox CMS.
        </li>
      </ul>
      <p>
        Quando o acesso é removido, o sistema para de publicar na conta e a chave guardada
        deixa de funcionar. Para saber o que guardamos e por quanto tempo, veja a{" "}
        <Link href="/privacidade-cms">Política de Privacidade do OutBox CMS</Link>.
      </p>

      <hr />

      <h2 id="english">OutBox CMS data deletion instructions (English)</h2>
      <h3>Request deletion of all your data</h3>
      <ol>
        <li>
          Email <a href={`mailto:${SITE.email}?subject=${assunto}`}>{SITE.email}</a> with the
          subject &ldquo;OutBox CMS data deletion&rdquo; from the email address of your
          account.
        </li>
        <li>Tell us the business name and, optionally, the connected Instagram username or Google account.</li>
        <li>
          Within 30 days we delete the access tokens, data from connected accounts, content
          and your system account, and confirm by email. We only keep what the law requires,
          such as tax records.
        </li>
      </ol>
      <h3>Disconnect an account right away</h3>
      <ul>
        <li>
          <strong>Instagram:</strong> Settings and privacy → Website permissions → Apps and
          websites → remove &ldquo;OutBox CMS&rdquo;.
        </li>
        <li>
          <strong>Google:</strong> go to myaccount.google.com/connections, select
          &ldquo;OutBox CMS&rdquo; and remove access.
        </li>
        <li>
          <strong>LinkedIn:</strong> Settings → Data privacy → Permitted services → remove
          OutBox CMS.
        </li>
      </ul>
      <p>
        See the <Link href="/privacidade-cms#english">OutBox CMS Privacy Policy</Link> for
        what we store and for how long.
      </p>
    </LegalPage>
  );
}
