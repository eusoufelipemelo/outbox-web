/** Conteúdo da landing do Google Sem Mistério (produto digital da OutBox). */

export const GSM = {
  nome: "Google Sem Mistério",
  subtitulo: "SEO + GEO em até 30 dias",
  rota: "/google-sem-misterio",
  preco: 197,
  og: "/google-sem-misterio-og.jpg?v=3",
  /** Link de pagamento do InfinitePay. Vazio: o botão de compra leva ao WhatsApp. */
  checkout: "",
  whatsapp: "5547996597775",
  mensagemWhatsapp: "Olá, Felipe! Vim pela página do Google Sem Mistério e quero comprar o método.",
} as const;

/** Para onde vão os botões de compra: o checkout, quando existir, ou o WhatsApp. */
export const LINK_COMPRA = GSM.checkout || `https://wa.me/${GSM.whatsapp}?text=${encodeURIComponent(GSM.mensagemWhatsapp)}`;

/** Buscas que a barra do topo mostra, com o trecho que o Google completa. */
export const BUSCAS: { digitado: string; sugestoes: string[] }[] = [
  { digitado: "padaria perto de mim", sugestoes: ["aberta agora", "com café da manhã", "que entrega"] },
  { digitado: "dentista em bauru", sugestoes: ["que atende convênio", "aberto sábado", "implante preço"] },
  { digitado: "eletricista", sugestoes: ["24 horas perto de mim", "residencial preço", "de confiança"] },
  { digitado: "salão de beleza", sugestoes: ["perto de mim aberto agora", "corte feminino", "manicure"] },
];

export const LUGARES = [
  {
    titulo: "No Google",
    sigla: "SEO",
    texto: "A busca de sempre. Aparece quem tem site e conteúdo respondendo o que a pessoa digitou.",
  },
  {
    titulo: "No mapa",
    sigla: "Perfil da Empresa",
    texto: "Quem procura “perto de mim” vê primeiro os perfis completos, com fotos, horário e avaliações.",
  },
  {
    titulo: "Nas IAs",
    sigla: "GEO",
    texto: "Cada vez mais gente pergunta ao ChatGPT ou ao Gemini. Eles indicam quem é citado e bem descrito na internet.",
  },
] as const;

export const SEMANAS = [
  {
    titulo: "Base no Google",
    objetivo: "Arrumar a vitrine antes de chamar gente.",
    dias: [
      "Diagnóstico com nota de 0 a 100",
      "Criar ou reivindicar o Perfil da Empresa",
      "Categoria certa e lista de serviços",
      "Descrição com as palavras que o cliente usa",
      "Fotos que vendem: o que fotografar e como",
      "Horários, atributos, links e WhatsApp",
      "Pedir as primeiras avaliações",
    ],
  },
  {
    titulo: "O que o cliente procura",
    objetivo: "Descobrir a demanda real, de graça.",
    dias: [
      "O método do autocompletar do Google",
      "Google Trends: o que sobe na sua região",
      "As perguntas que as pessoas fazem",
      "Montar o mapa com 20 temas",
      "Escolher os 4 temas do mês",
      "Search Console para quem tem site",
      "Responder todas as avaliações",
    ],
  },
  {
    titulo: "Conteúdo que o Google entende",
    objetivo: "Publicar com IA, no padrão de nota 100.",
    dias: [
      "Primeira novidade no Perfil da Empresa",
      "Comandos de IA para o primeiro texto",
      "Checklist da nota 100 em SEO e GEO",
      "Publicar no site, no blog ou no LinkedIn",
      "Perguntas frequentes que viram resposta nas IAs",
      "Transformar o texto em carrossel",
      "Segundo e terceiro conteúdos",
    ],
  },
  {
    titulo: "Rotina no piloto automático",
    objetivo: "Manter tudo vivo com pouco tempo.",
    dias: [
      "Calendário com os 52 posts do ano",
      "Deixar prontos os posts do mês",
      "Rotina semanal de 30 minutos",
      "Ler os números do seu perfil",
      "Aparecer nas IAs: dados iguais em tudo",
      "Parcerias e citações locais",
      "Refazer o diagnóstico e comparar",
      "Plano dos próximos 90 dias",
      "Certificado e próximo passo",
    ],
  },
] as const;

export const MATERIAIS = [
  { titulo: "Trilha de 30 dias", texto: "Uma tarefa por dia, de 15 a 30 minutos, com o progresso salvo." },
  { titulo: "Diagnóstico de presença", texto: "Uma nota de 0 a 100 no começo e no fim, para ver a evolução." },
  { titulo: "Buscador de demanda", texto: "Digite o seu serviço e a sua cidade e veja o que as pessoas procuram." },
  { titulo: "52 modelos de post", texto: "Um por semana do ano, para o seu Perfil da Empresa." },
  { titulo: "30 comandos de IA", texto: "Prontos para ChatGPT, Claude ou Gemini. É só trocar os campos." },
  { titulo: "Checklist nota 100", texto: "Os critérios de SEO e GEO que a OutBox usa nos clientes." },
  { titulo: "Roteiros de avaliação", texto: "Como pedir avaliação no WhatsApp e responder qualquer uma." },
] as const;

/** Perguntas do diagnóstico grátis. Cada "sim" vale 10 pontos. */
export const PERGUNTAS: { texto: string; dica: string }[] = [
  { texto: "Seu negócio tem Perfil da Empresa no Google, verificado?", dica: "Criar ou reivindicar o perfil é o dia 2 do método." },
  { texto: "A categoria principal do perfil descreve o que você mais vende?", dica: "A categoria errada esconde você das buscas certas (dia 3)." },
  { texto: "O perfil tem pelo menos 10 fotos reais do negócio?", dica: "Perfis com fotos recebem mais cliques e pedidos de rota (dia 5)." },
  { texto: "Horário, telefone e WhatsApp estão certos e atualizados?", dica: "Dado errado faz o cliente desistir antes de chegar (dia 6)." },
  { texto: "Você tem mais de 20 avaliações no Google?", dica: "O roteiro de avaliação do dia 7 ajuda a chegar lá em poucas semanas." },
  { texto: "Você responde todas as avaliações, inclusive as ruins?", dica: "Responder mostra cuidado e conta pontos no Google (dia 14)." },
  { texto: "Você publica novidades no perfil pelo menos uma vez por mês?", dica: "Os 52 modelos de post resolvem isso para o ano todo." },
  { texto: "Você sabe quais palavras o seu cliente digita para te achar?", dica: "A semana 2 inteira é sobre descobrir isso, de graça." },
  { texto: "Seu negócio tem site ou página com textos sobre o que você faz?", dica: "Sem texto, o Google e as IAs não têm o que mostrar (semana 3)." },
  { texto: "Nome, endereço e telefone são iguais em todos os lugares da internet?", dica: "É o que faz as IAs confiarem no seu negócio (dia 26)." },
];

export const FAQ: { pergunta: string; resposta: string }[] = [
  {
    pergunta: "O que é SEO e GEO, em palavras simples?",
    resposta:
      "SEO é o conjunto de cuidados para o seu negócio aparecer no Google quando alguém procura o que você vende. GEO é a mesma ideia para as respostas das inteligências artificiais, como o ChatGPT e o Gemini, que já indicam empresas para quem pergunta.",
  },
  {
    pergunta: "Preciso entender de internet ou ter site?",
    resposta:
      "Não. O método começa pelo Perfil da Empresa no Google, que é gratuito e funciona sem site. Cada dia explica o passo a passo com prints e exemplos. Quem tem site aproveita mais a semana 3.",
  },
  {
    pergunta: "Quanto tempo por dia eu preciso?",
    resposta: "Entre 15 e 30 minutos por dia. O método foi pensado para até 30 dias, mas quem se dedica mais termina antes: o ritmo é seu. Depois, uma rotina de 30 minutos por semana mantém tudo funcionando.",
  },
  {
    pergunta: "Funciona para o meu tipo de negócio?",
    resposta:
      "Funciona para qualquer negócio que atende clientes de uma cidade ou região: comércio, clínicas, profissionais liberais e prestadores de serviço. Os exemplos do método cobrem padaria, clínica, oficina, salão, loja e serviços.",
  },
  {
    pergunta: "Vou aparecer em primeiro lugar no Google?",
    resposta:
      "Ninguém pode prometer o primeiro lugar, e desconfie de quem promete. O método garante que você faça tudo o que o Google e as IAs usam para escolher quem mostrar. O diagnóstico no começo e no fim mostra a sua evolução em números.",
  },
  {
    pergunta: "Quanto custa e como funciona o acesso?",
    resposta:
      "R$ 197, pagamento único, em PIX ou no cartão em até 12 vezes. Depois do pagamento você recebe o acesso ao app, que vale por 1 ano, com as atualizações do método incluídas.",
  },
  {
    pergunta: "E se eu não gostar?",
    resposta: "Você tem 7 dias depois da compra para pedir o dinheiro de volta, sem precisar explicar o motivo.",
  },
  {
    pergunta: "Quem está por trás do método?",
    resposta:
      "A OutBox Group, agência de tecnologia de Santa Cruz do Rio Pardo (SP), fundada por Felipe Melo. É o mesmo método que a OutBox aplica nos clientes com o OutBox CMS, agora em formato para você fazer sozinho.",
  },
];

/** Clientes que já usam o OutBox CMS (cadastro do CMS em 30/11/2026, sem a própria OutBox). */
export const CLIENTES: { nome: string; segmento: string; cidade: string }[] = [
  { nome: "Casa 46", segmento: "Móveis planejados", cidade: "São Paulo, SP" },
  { nome: "Dr. Moveleiro", segmento: "Indústria de móveis", cidade: "Tremembé, SP" },
  { nome: "Ton&Cor Acabamentos", segmento: "Tintas de alto padrão", cidade: "Bento Gonçalves, RS" },
  { nome: "Noble Design", segmento: "Revestimentos", cidade: "Bento Gonçalves, RS" },
  { nome: "Dra. Michelle Sanches", segmento: "Cardiopediatria", cidade: "Brasília, DF" },
  { nome: "Pneumomed", segmento: "Pneumologia", cidade: "Brasília, DF" },
  { nome: "Werte", segmento: "Construtora", cidade: "Balneário Camboriú, SC" },
  { nome: "Je Aromas", segmento: "Fragrâncias", cidade: "Balneário Camboriú, SC" },
  { nome: "Mobid Marcenaria", segmento: "Móveis planejados", cidade: "Joinville, SC" },
  { nome: "Zara Planejados", segmento: "Móveis planejados", cidade: "Goiânia, GO" },
  { nome: "Magare", segmento: "Planejados e arquitetura", cidade: "Valparaíso de Goiás, GO" },
  { nome: "Karla Justo", segmento: "Mentoria", cidade: "Valparaíso de Goiás, GO" },
  { nome: "Boa Vista Brasília", segmento: "Móveis planejados", cidade: "Brasília, DF" },
  { nome: "Modini Planejados", segmento: "Móveis planejados", cidade: "Louveira, SP" },
  { nome: "Ápice Montagem", segmento: "Montagem de móveis", cidade: "São Paulo, SP" },
  { nome: "Jônas Pastore", segmento: "Educação", cidade: "São Paulo, SP" },
  { nome: "New Bike Center", segmento: "Loja de bicicletas", cidade: "Santa Cruz do Rio Pardo, SP" },
  { nome: "Santa Rã", segmento: "Nutrição animal", cidade: "Santa Cruz do Rio Pardo, SP" },
  { nome: "InCasa Projetos", segmento: "Mobiliário à medida", cidade: "Lisboa, Portugal" },
];

/** Números reais do OutBox CMS (30/11/2026). */
export const NUMEROS = [
  { valor: "19", rotulo: "empresas usando o método" },
  { valor: "45", rotulo: "artigos publicados com nota 100" },
  { valor: "89", rotulo: "posts publicados no Instagram" },
  { valor: "2", rotulo: "países: Brasil e Portugal" },
] as const;

/** O que a pessoa leva: a oferta. */
export const OFERTA = [
  { titulo: "App Google Sem Mistério", texto: "A trilha de 30 dias no celular, com progresso salvo e uma tarefa por dia." },
  { titulo: "Buscador de demanda", texto: "Mostra o que as pessoas da sua cidade procuram sobre o seu serviço." },
  { titulo: "Diagnóstico de 0 a 100", texto: "No começo e no fim, para ver a sua evolução em números." },
  { titulo: "52 modelos de post", texto: "Um por semana do ano inteiro, para o seu Perfil da Empresa." },
  { titulo: "30 comandos de IA", texto: "Para o ChatGPT, o Claude ou o Gemini escreverem por você." },
  { titulo: "Checklist nota 100 em SEO e GEO", texto: "O mesmo padrão que a OutBox usa nos clientes." },
  { titulo: "Roteiros de avaliação", texto: "Para pedir avaliações no WhatsApp e responder qualquer uma." },
  { titulo: "1 ano de atualizações", texto: "Quando o Google muda, o método muda junto, sem custo." },
] as const;
