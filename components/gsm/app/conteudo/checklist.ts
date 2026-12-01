import type { ItemChecklist } from "./tipos";

/** Checklist nota 100: os critérios de SEO e GEO que a OutBox confere nos clientes. */
export const CHECKLIST: ItemChecklist[] = [
  // ───────────── Perfil da Empresa ─────────────
  {
    grupo: "Perfil da Empresa",
    texto: "O Perfil da Empresa está verificado e você é o proprietário",
    como: "Abra business.google.com com a sua conta e veja se o perfil aparece como verificado. Se pedir verificação, siga o passo a passo do dia 2.",
  },
  {
    grupo: "Perfil da Empresa",
    texto: "O nome do perfil é o nome real do negócio, sem palavra-chave ou cidade a mais",
    como: "Compare com a fachada e com os documentos. Trocar \"Padaria Silva\" por \"Padaria Silva Pão Quente Centro\" fere as regras do Google e pode suspender o perfil.",
  },
  {
    grupo: "Perfil da Empresa",
    texto: "A categoria principal descreve o que você mais vende",
    como: "Em Editar perfil, confira a categoria principal. Ela deve ser o serviço que mais traz clientes, não tudo o que você faz.",
  },
  {
    grupo: "Perfil da Empresa",
    texto: "As categorias secundárias cobrem os outros serviços importantes, sem exagero",
    como: "Adicione só categorias de serviços que você realmente oferece. Categoria sem relação com o negócio confunde o Google e o cliente.",
  },
  {
    grupo: "Perfil da Empresa",
    texto: "A descrição tem até 750 caracteres, sem links, preços ou promoções",
    como: "Leia a descrição e veja se ela diz o que você faz, para quem e onde, logo nas primeiras frases. O comando 1 escreve uma nova dentro das regras.",
  },
  {
    grupo: "Perfil da Empresa",
    texto: "A lista de serviços ou produtos está completa, com uma descrição curta em cada um",
    como: "Em Editar serviços, confira se nada importante ficou de fora. O comando 2 monta a lista com descrições de até 300 caracteres.",
  },
  {
    grupo: "Perfil da Empresa",
    texto: "O endereço ou a área atendida estão corretos",
    como: "Quem recebe clientes mostra o endereço e confere o alfinete no mapa. Quem só atende na casa do cliente esconde o endereço e informa a área de atendimento.",
  },
  {
    grupo: "Perfil da Empresa",
    texto: "O horário normal está certo e há horário especial nos feriados",
    como: "Confira o horário da semana e cadastre o horário especial antes de cada feriado ou data diferente. Horário errado faz o cliente perder a viagem.",
  },
  {
    grupo: "Perfil da Empresa",
    texto: "Telefone, WhatsApp e link do site ou do agendamento funcionam",
    como: "Pelo celular, toque em cada botão do seu perfil como se fosse um cliente e veja se tudo abre e chama o número certo.",
  },
  {
    grupo: "Perfil da Empresa",
    texto: "O perfil tem pelo menos 10 fotos reais e recentes do negócio",
    como: "Fachada, ambiente, equipe e trabalho feito, tiradas por você. Nada de banco de imagens: o cliente quer ver como é de verdade. O comando 6 dá o roteiro.",
  },
  {
    grupo: "Perfil da Empresa",
    texto: "Há pelo menos uma novidade publicada nos últimos 30 dias",
    como: "Veja a data do último post no perfil. Os 52 modelos de post do app garantem uma novidade por semana.",
  },

  // ───────────── Site ou página ─────────────
  {
    grupo: "Site ou página",
    texto: "O site abre com HTTPS, com o cadeado ao lado do endereço",
    como: "Abra o site no celular e veja se o endereço começa com https e não aparece aviso de \"não seguro\". Se ainda não tem site, pule este grupo e volte quando tiver.",
  },
  {
    grupo: "Site ou página",
    texto: "O site abre rápido no celular",
    como: "Teste o endereço em pagespeed.web.dev e olhe o resultado de celular. Nota em vermelho ou laranja é sinal para pedir melhorias a quem cuida do site.",
  },
  {
    grupo: "Site ou página",
    texto: "Cada página tem um título próprio, com a palavra principal e a cidade, em até 60 caracteres",
    como: "O título é a linha azul que aparece no Google. Pesquise site:seusite.com.br no Google para ver os títulos de todas as páginas de uma vez.",
  },
  {
    grupo: "Site ou página",
    texto: "Cada página tem uma meta descrição própria, de até 155 caracteres",
    como: "É o texto cinza embaixo do título no Google. Se estiver vazio ou repetido em várias páginas, use o comando 12 e peça a quem cuida do site para trocar.",
  },
  {
    grupo: "Site ou página",
    texto: "Cada página tem um único título principal (H1)",
    como: "O H1 é o título grande do topo da página. Deve haver só um, com o assunto da página. Peça a quem cuida do site para conferir.",
  },
  {
    grupo: "Site ou página",
    texto: "Os endereços das páginas são legíveis",
    como: "Prefira algo como seusite.com.br/conserto-de-freio-marilia em vez de seusite.com.br/p?id=123. Letras minúsculas, sem acento e com hífens.",
  },
  {
    grupo: "Site ou página",
    texto: "Existe uma página de contato com endereço, telefone, horário e mapa",
    como: "A página deve ter os mesmos dados do Perfil da Empresa e o mapa do Google incorporado, além do botão de WhatsApp funcionando no celular.",
  },
  {
    grupo: "Site ou página",
    texto: "O site tem os dados estruturados do negócio (LocalBusiness)",
    como: "É um código invisível que entrega ao Google e às IAs, de forma organizada, nome, endereço, telefone e horário. Peça a quem cuida do seu site e confira em search.google.com/test/rich-results.",
  },
  {
    grupo: "Site ou página",
    texto: "O site está cadastrado no Google Search Console",
    como: "O Search Console é a ferramenta gratuita do Google que mostra como o site aparece nas buscas. O dia 13 explica como cadastrar e enviar o mapa do site.",
  },

  // ───────────── Conteúdo (SEO) ─────────────
  {
    grupo: "Conteúdo (SEO)",
    texto: "Cada texto responde uma pergunta real que o cliente faz",
    como: "A pergunta deve vir do autocompletar do Google, das perguntas da semana 2 ou do seu atendimento, não de um palpite.",
  },
  {
    grupo: "Conteúdo (SEO)",
    texto: "O título do texto tem a palavra principal e a cidade, em até 60 caracteres",
    como: "Exemplo: \"Quanto custa um bolo de aniversário em Marília\". Conte os caracteres antes de publicar.",
  },
  {
    grupo: "Conteúdo (SEO)",
    texto: "A primeira frase responde a pergunta de forma direta",
    como: "Leia só a primeira frase: ela já resolve a dúvida? Se começar com enrolação, reescreva. É esse trecho que o Google e as IAs mais aproveitam.",
  },
  {
    grupo: "Conteúdo (SEO)",
    texto: "O texto tem subtítulos claros que separam as partes",
    como: "Quem lê passando o olho deve entender o texto só pelos subtítulos. Use perguntas ou etapas como subtítulo.",
  },
  {
    grupo: "Conteúdo (SEO)",
    texto: "Os artigos têm pelo menos 600 palavras, com exemplos práticos do seu dia a dia",
    como: "Cole o texto em um contador de palavras. Casos reais do seu atendimento valem mais do que frases genéricas.",
  },
  {
    grupo: "Conteúdo (SEO)",
    texto: "O texto termina com 3 a 5 perguntas frequentes e uma chamada com o nome do negócio e a cidade",
    como: "As perguntas vêm com respostas diretas, e a chamada final convida o leitor a entrar em contato. O comando 13 cria as perguntas.",
  },
  {
    grupo: "Conteúdo (SEO)",
    texto: "O conteúdo é original e foi revisado por você",
    como: "Nada copiado de concorrentes e nada colado da IA sem ler. Confira se o texto soa como você fala com o cliente.",
  },
  {
    grupo: "Conteúdo (SEO)",
    texto: "Nenhum dado do texto foi inventado",
    como: "Preços, prazos, números e regras foram conferidos por você. Se a IA marcou algo com [CONFIRMAR], complete ou apague antes de publicar.",
  },

  // ───────────── IAs (GEO) ─────────────
  {
    grupo: "IAs (GEO)",
    texto: "Nome, endereço e telefone estão escritos iguais em todo lugar",
    como: "Compare o Perfil da Empresa, o site, o Instagram, o Facebook, o WhatsApp Business e os guias da cidade. Até uma abreviação diferente, como \"R.\" e \"Rua\", vale padronizar.",
  },
  {
    grupo: "IAs (GEO)",
    texto: "Existe um texto \"sobre nós\" que diz quem você é, o que faz e onde atende",
    como: "A primeira frase deve ser direta, como \"[Negócio] é [tipo de negócio] em [bairro], [cidade]\". O comando 23 escreve as versões para site e redes.",
  },
  {
    grupo: "IAs (GEO)",
    texto: "Os serviços têm o mesmo nome no perfil, no site e nas redes",
    como: "Se no perfil é \"limpeza de pele\" e no site é \"higienização facial\", escolha um nome principal e use em todo lugar, citando o outro no texto.",
  },
  {
    grupo: "IAs (GEO)",
    texto: "As perguntas que os clientes fazem às IAs têm resposta publicada por você",
    como: "Use o comando 24 para listar as perguntas e confira se cada uma tem resposta no site, nas perguntas frequentes ou nas novidades do perfil.",
  },
  {
    grupo: "IAs (GEO)",
    texto: "O negócio é citado em outros sites confiáveis da região",
    como: "Associação comercial, guias locais, parceiros e imprensa do bairro contam. O comando 26 ajuda a montar a lista e as mensagens.",
  },
  {
    grupo: "IAs (GEO)",
    texto: "Você já perguntou às IAs o que elas sabem sobre o seu negócio",
    como: "Use o comando 25 no ChatGPT, no Gemini e no Claude. Anote o que veio errado e corrija na fonte: perfil, site, redes ou guias.",
  },

  // ───────────── Avaliações ─────────────
  {
    grupo: "Avaliações",
    texto: "Você respondeu 100% das avaliações, inclusive as antigas e as negativas",
    como: "No perfil, abra Avaliações e filtre pelas sem resposta. Responda em poucos dias, sempre com educação, usando os roteiros do app.",
  },
  {
    grupo: "Avaliações",
    texto: "Você pede avaliação a todo cliente, não só aos que pareceram satisfeitos",
    como: "Escolher a quem pedir para ter só notas altas vai contra as regras do Google. Faça do pedido um hábito no fim de cada atendimento.",
  },
  {
    grupo: "Avaliações",
    texto: "Você nunca oferece desconto, brinde ou vantagem em troca de avaliação",
    como: "O Google proíbe avaliações com incentivo e pode removê-las. Peça a opinião sincera, sem pedir nota específica.",
  },
  {
    grupo: "Avaliações",
    texto: "O link de avaliação está salvo e pronto para enviar no WhatsApp",
    como: "No Perfil da Empresa, toque em Pedir avaliações e copie o link. Salve nas respostas rápidas do WhatsApp Business.",
  },
  {
    grupo: "Avaliações",
    texto: "As respostas não expõem dados pessoais nem detalhes do atendimento",
    como: "Não cite diagnóstico, valor pago ou qualquer dado do cliente. Em saúde, não confirme que a pessoa é paciente.",
  },
  {
    grupo: "Avaliações",
    texto: "Avaliações falsas ou ofensivas foram denunciadas pelo canal oficial",
    como: "No Perfil da Empresa, abra a avaliação e use a opção de denunciar. Enquanto isso, deixe uma resposta curta e educada, sem discutir.",
  },
];
