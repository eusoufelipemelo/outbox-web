/** Trilha do Google Sem Mistério: dias 16 a 30 (fim da semana 3 e semana 4). */
import type { Dia } from "./tipos";

const PERFIL = { rotulo: "Perfil da Empresa no Google", url: "https://business.google.com" };
const AJUDA_PERFIL = { rotulo: "Ajuda do Perfil da Empresa", url: "https://support.google.com/business" };
const SEARCH_CONSOLE = { rotulo: "Google Search Console", url: "https://search.google.com/search-console" };
const LINKEDIN = { rotulo: "LinkedIn", url: "https://www.linkedin.com" };

export const DIAS_2: Dia[] = [
  {
    n: 16,
    titulo: "Comandos de IA para o primeiro texto",
    minutos: 30,
    resumo: "Você vai usar a IA para escrever o primeiro texto completo sobre um dos 4 temas do mês.",
    porque:
      "Escrever do zero trava qualquer um. Com o comando certo, a IA entrega um rascunho em minutos e você só ajusta com o que conhece do seu negócio. O que deixa o texto bom é a sua experiência, não a IA.",
    passos: [
      {
        texto: "Escolha o primeiro dos 4 temas do mês que você separou no dia 12.",
        detalhe: "Comece pelo tema que mais aparece nas perguntas dos seus clientes.",
      },
      {
        texto: "Abra o ChatGPT, o Gemini ou o Claude.",
        detalhe: "A versão grátis serve. Use a que você já tem no celular.",
      },
      {
        texto: "Copie o comando do primeiro texto na ferramenta de comandos e troque os campos entre colchetes.",
        detalhe: "Preencha serviço, cidade, bairro e nome do negócio. Quanto mais detalhes reais você colocar, melhor fica o texto.",
      },
      { texto: "Cole o comando na IA e peça o texto seguindo a estrutura nota 100 abaixo." },
      {
        texto: "Leia tudo e corrija o que não é verdade ou não combina com você.",
        detalhe: "A IA às vezes inventa preço, prazo ou serviço que você não oferece. Apague ou corrija sem dó.",
      },
      {
        texto: "Acrescente pelo menos 3 coisas que só você sabe.",
        detalhe: "Um caso real de cliente (sem dizer o nome), uma dica do dia a dia, um erro comum que você vê. É isso que torna o texto original.",
      },
      { texto: "Salve o texto numa nota do celular ou num documento." },
    ],
    ferramenta: "comandos",
    modelo: {
      titulo: "Estrutura do texto nota 100",
      texto: `Título: [palavra principal] em [cidade]: [pergunta ou promessa]
Exemplo: Troca de pastilha de freio em Bauru: quando fazer e quanto tempo leva

Primeira frase: responda a pergunta do título direto, em até 2 linhas.

Subtítulo 1: O que é [serviço] e para quem serve
Subtítulo 2: Como funciona aqui na [nome do negócio]
Subtítulo 3: Quanto tempo leva e do que depende o preço
Subtítulo 4: Sinais de que você precisa de [serviço]
Subtítulo 5: Por que escolher a [nome do negócio] em [bairro], [cidade]

Perguntas frequentes: de 3 a 5 perguntas, com respostas de 2 ou 3 frases.

Fechamento: [nome do negócio], [endereço completo], [telefone ou WhatsApp], [horário].

Tamanho: pelo menos 600 palavras, escritas por você ou revisadas por você.`,
    },
    cuidado:
      "Publicar o texto da IA sem ler. Texto genérico, com informação errada ou igual ao de todo mundo não ajuda no Google e ainda pode afastar o cliente.",
  },
  {
    n: 17,
    titulo: "Checklist da nota 100 em SEO e GEO",
    minutos: 20,
    resumo: "Você vai conferir o seu texto, item por item, com o checklist nota 100 e corrigir o que faltar.",
    porque:
      "O Google e as IAs preferem textos claros, completos e fáceis de entender. O checklist reúne os critérios que a OutBox usa nos clientes. Corrigir antes de publicar dá muito menos trabalho do que corrigir depois.",
    passos: [
      { texto: "Abra o checklist nota 100 e deixe o texto do dia 16 à mão." },
      {
        texto: "Confira o título: ele tem a palavra principal e a cidade?",
        detalhe: "Palavra principal é o jeito como o cliente procura o seu serviço, aquela que você descobriu na semana 2.",
      },
      {
        texto: "Confira a primeira frase: ela responde a pergunta direto, sem enrolação?",
        detalhe: "Se alguém ler só essa frase, já precisa saber a resposta.",
      },
      {
        texto: "Confira se cada subtítulo diz claramente do que aquele trecho fala.",
        detalhe: "Se ainda não tiver perguntas frequentes no fim, tudo bem: o dia 19 cuida delas.",
      },
      {
        texto: "Confira se nome, endereço e telefone estão iguais aos do Perfil da Empresa.",
        detalhe: "Igual mesmo: “R.” ou “Rua”, com ou sem DDD. Escolha um jeito e use sempre.",
      },
      {
        texto: "Veja se o texto passou de 600 palavras.",
        detalhe: "Apps de documento, como o Google Docs, mostram a contagem de palavras. Se faltar, acrescente mais exemplos reais, não enrolação.",
      },
      {
        texto: "Separe de 2 a 4 fotos reais e escreva uma descrição curta para cada uma.",
        detalhe: "Descreva o que aparece: “Mecânico trocando pastilha de freio na Oficina [nome], no bairro [bairro]”. Nada de foto tirada da internet.",
      },
    ],
    ferramenta: "checklist",
    anotacao: {
      rotulo: "O que você corrigiu no texto",
      exemplo: "Título com a cidade, telefone igual ao do perfil, mais 150 palavras com um caso real, 3 fotos descritas.",
    },
    cuidado:
      "Repetir a palavra principal o texto inteiro achando que isso ajuda. Escreva natural, como você explicaria para o cliente no balcão.",
  },
  {
    n: 18,
    titulo: "Publicar no site, no blog ou no LinkedIn",
    minutos: 25,
    resumo: "Você vai publicar o primeiro texto num lugar onde ele possa ser encontrado: site, blog, LinkedIn ou Perfil da Empresa.",
    porque:
      "Texto guardado no celular não aparece no Google. Publicado, ele pode ser lido pelo Google e pelas IAs e vira prova de que você entende do assunto. Não precisa ter site para começar.",
    passos: [
      {
        texto: "Escolha onde publicar.",
        detalhe: "Tem site ou blog: publique lá. Não tem: use um artigo no LinkedIn. Não usa LinkedIn: publique um resumo como novidade no Perfil da Empresa.",
      },
      {
        texto: "No site ou blog, use o título do texto como título da página e marque os subtítulos como subtítulos.",
        detalhe: "No editor, os subtítulos costumam aparecer como “Título 2” ou “H2”. Se outra pessoa cuida do seu site, mande para ela o texto e as fotos.",
      },
      {
        texto: "No LinkedIn, abra pelo computador e procure por “Escrever artigo”.",
        detalhe: "O artigo fica no seu perfil e pode aparecer no Google. Cole o texto, coloque uma foto real de capa e publique.",
      },
      {
        texto: "No Perfil da Empresa, publique um resumo de 2 ou 3 parágrafos como novidade, com uma foto.",
        detalhe: "Use a primeira frase do texto e o principal de cada subtítulo. O espaço de uma novidade é bem menor que o de um artigo.",
      },
      {
        texto: "Suba as fotos com a descrição que você escreveu no dia 17.",
        detalhe: "No site, a descrição vai no campo “texto alternativo” da imagem.",
      },
      {
        texto: "Se você usa o Search Console, peça ao Google para ler a página nova.",
        detalhe: "Cole o endereço da página na busca do topo do Search Console e procure por “Solicitar indexação”.",
      },
      { texto: "Guarde o link do conteúdo publicado." },
    ],
    links: [PERFIL, LINKEDIN, SEARCH_CONSOLE],
    anotacao: {
      rotulo: "Link do primeiro conteúdo publicado",
      exemplo: "Onde: blog do site. Link: [cole aqui]. Data: [dia].",
    },
    cuidado:
      "Colar o texto inteiro em vários lugares ao mesmo tempo. Escolha um lugar principal para o texto completo e use resumos com o link nos outros.",
  },
  {
    n: 19,
    titulo: "Perguntas frequentes que viram resposta nas IAs",
    minutos: 20,
    resumo: "Você vai escrever de 5 a 8 perguntas frequentes com respostas curtas e colocar no fim do seu texto.",
    porque:
      "Quando alguém pergunta algo ao ChatGPT ou ao Gemini, a IA procura respostas curtas e diretas na internet. Pergunta com resposta clara é o formato mais fácil de ser usado e citado. No Google, elas também ajudam quem busca escrevendo uma pergunta.",
    passos: [
      { texto: "Abra a lista de perguntas que você juntou no dia 10." },
      {
        texto: "Escolha de 5 a 8 perguntas ligadas ao tema do texto.",
        detalhe: "Pense também no que os clientes perguntam no WhatsApp e no balcão: preço, prazo, horário, forma de pagamento, se atende no bairro.",
      },
      { texto: "Use o comando de perguntas frequentes na ferramenta de comandos para a IA montar um rascunho." },
      {
        texto: "Comece cada resposta pela resposta direta, em 2 ou 3 frases.",
        detalhe: "Ruim: “Depende de vários fatores.” Bom: “Sim, atendemos aos sábados, das 8h às 12h.”",
      },
      { texto: "Coloque o nome do negócio e a cidade em pelo menos uma das respostas." },
      { texto: "Acrescente as perguntas no fim do texto publicado ontem, com o subtítulo “Perguntas frequentes”." },
      {
        texto: "Guarde as perguntas e respostas para reaproveitar.",
        detalhe: "Elas viram posts, respostas rápidas no WhatsApp e assunto para os próximos textos.",
      },
    ],
    ferramenta: "comandos",
    modelo: {
      titulo: "Perguntas frequentes para adaptar",
      texto: `Perguntas frequentes

Onde fica a [nome do negócio]?
A [nome do negócio] fica na [endereço completo], no bairro [bairro], em [cidade]. [Uma referência fácil, como “em frente à praça da matriz”.]

Qual é o horário de atendimento?
Atendemos de [dias], das [hora] às [hora]. [Horário de sábado, domingo ou feriado.]

Quanto custa [serviço]?
O valor de [serviço] [começa em X / depende de A e B]. Passamos o orçamento pelo WhatsApp [número], sem compromisso.

Quanto tempo leva [serviço]?
Em geral, [tempo]. [O que pode mudar o prazo.]

Precisa agendar?
[Sim ou não.] [Como agendar: WhatsApp, telefone ou site.]

Quais formas de pagamento vocês aceitam?
Aceitamos [PIX, cartão, dinheiro]. [Parcelamento, se houver.]

Vocês atendem em [bairro ou cidade vizinha]?
[Sim, atendemos em ... / Atendemos só em ...]`,
    },
    cuidado:
      "Responder tudo com “chame no WhatsApp”. A IA só consegue citar o que está escrito. Se não quiser falar o preço, diga pelo menos do que ele depende.",
  },
  {
    n: 20,
    titulo: "Transformar o texto em carrossel",
    minutos: 30,
    resumo: "Você vai transformar o texto publicado num carrossel de 6 a 8 imagens para o Instagram, o Facebook ou o LinkedIn.",
    porque:
      "Muita gente não lê texto longo, mas passa um carrossel até o fim. Assim o mesmo trabalho aparece em mais lugares, sem escrever tudo de novo. Cada lugar a mais ligando o nome do seu negócio ao tema ajuda o Google e as IAs a entenderem o que você faz.",
    passos: [
      { texto: "Cole o seu texto na IA com o comando abaixo e peça o roteiro do carrossel." },
      {
        texto: "Confira a capa: uma pergunta ou promessa curta, que o seu cliente entenderia de primeira.",
        detalhe: "Exemplo: “Seu freio está chiando? Veja o que pode ser.”",
      },
      {
        texto: "Monte as telas num app de design, como o Canva, ou no editor do próprio Instagram.",
        detalhe: "Use um modelo simples, com letra grande e as cores do seu negócio. Uma ideia por tela.",
      },
      { texto: "Use pelo menos uma foto real do seu negócio." },
      { texto: "Na última tela, coloque o nome do negócio, o bairro, a cidade e o WhatsApp." },
      {
        texto: "Publique com uma legenda curta e indique onde está o texto completo.",
        detalhe: "No Instagram, link na legenda não abre. Escreva “link na bio” e coloque o link do texto lá.",
      },
    ],
    ferramenta: "comandos",
    modelo: {
      titulo: "Comando para o roteiro do carrossel",
      texto: `Transforme o texto abaixo num carrossel de [6 a 8] telas para o [Instagram / LinkedIn].
Regras:
- Tela 1: uma pergunta curta que o meu cliente faria.
- Telas do meio: uma ideia por tela, com no máximo 25 palavras cada.
- Última tela: [nome do negócio], [bairro], [cidade] e o WhatsApp [número].
- Linguagem simples, sem exageros e sem prometer o que não está no texto.
Depois, escreva uma legenda de até 3 linhas.

Texto: [cole aqui o seu texto]`,
    },
    cuidado:
      "Colocar texto demais em cada tela. Se precisar dar zoom para ler, está cheio: divida em duas telas.",
  },
  {
    n: 21,
    titulo: "Segundo e terceiro conteúdos",
    minutos: 30,
    resumo: "Você vai produzir o segundo e o terceiro conteúdos repetindo o processo dos dias 16 a 20, agora mais rápido.",
    porque:
      "Um texto só é o começo. Com três conteúdos sobre temas diferentes, o Google e as IAs passam a ligar o seu negócio a mais buscas. E a segunda vez é bem mais rápida que a primeira.",
    passos: [
      {
        texto: "Pegue o segundo e o terceiro dos 4 temas do mês.",
        detalhe: "O quarto tema fica guardado para a próxima rodada.",
      },
      { texto: "Gere o rascunho de cada um com o mesmo comando do dia 16." },
      { texto: "Acrescente em cada texto as suas 3 coisas que só você sabe." },
      { texto: "Passe os dois textos pelo checklist nota 100 e escreva as perguntas frequentes de cada um." },
      {
        texto: "Publique os dois no mesmo lugar do primeiro texto.",
        detalhe: "Se não der tempo hoje, publique um agora e o outro nos próximos dias. O importante é não parar.",
      },
      {
        texto: "Ligue um texto ao outro quando fizer sentido.",
        detalhe: "Num texto sobre troca de óleo, coloque “Veja também” com o link do texto sobre freios. Isso ajuda o leitor e o Google.",
      },
      { texto: "Se sobrar energia, faça o carrossel de um deles, como no dia 20." },
    ],
    ferramenta: "comandos",
    anotacao: {
      rotulo: "Títulos e links dos 3 conteúdos",
      exemplo: "1. Troca de pastilha de freio em Bauru: [link]. 2. Revisão antes de viajar em Bauru: [link]. 3. Barulho na suspensão: [link].",
    },
    cuidado:
      "Pedir à IA três textos de uma vez e publicar sem revisar. Faça um por vez, com a sua revisão, mesmo que demore um pouco mais.",
  },
  {
    n: 22,
    titulo: "Calendário com os 52 posts do ano",
    minutos: 20,
    resumo: "Você vai montar o calendário do ano com os 52 modelos de post, um por semana, ajustado às datas do seu negócio.",
    porque:
      "Quem publica só quando lembra acaba parando. Com o ano planejado, cada semana já tem um tema e você não perde tempo decidindo o que postar. Novidade frequente mostra ao cliente, e ao Google, que o negócio está ativo.",
    passos: [
      { texto: "Abra os 52 modelos de post e passe os olhos pelos temas." },
      {
        texto: "Liste as datas especiais do seu ramo no ano.",
        detalhe: "Exemplos: Dia das Mães, Dia dos Pais, Natal, volta às aulas, Black Friday, aniversário do negócio, época de chuva ou de calor.",
      },
      {
        texto: "Quando uma semana cair numa data especial, troque o modelo por um post da data.",
        detalhe: "Anote a troca no campo abaixo: a semana, a data e o que você vai postar.",
      },
      {
        texto: "Marque as semanas em que o negócio fecha, tem férias ou horário diferente.",
        detalhe: "Nessas semanas, o post pode ser justamente o aviso do horário especial.",
      },
      {
        texto: "Escolha um dia fixo da semana para publicar.",
        detalhe: "Pode ser segunda de manhã ou o dia mais tranquilo do seu negócio.",
      },
      { texto: "Crie no celular um lembrete que se repete toda semana nesse dia e horário." },
    ],
    ferramenta: "posts",
    anotacao: {
      rotulo: "Seu dia fixo e as datas especiais do ano",
      exemplo: "Dia fixo: segunda, 9h. Maio: Dia das Mães (encomenda de bolo). Novembro: Black Friday. Dezembro: horário de fim de ano.",
    },
    cuidado:
      "Querer deixar os 52 posts escritos hoje. O calendário é só o mapa. Os textos você prepara mês a mês, como no dia 23.",
  },
  {
    n: 23,
    titulo: "Deixar prontos os posts do mês",
    minutos: 30,
    resumo: "Você vai deixar os 4 posts do mês prontos, com texto e foto, para só publicar um por semana.",
    porque:
      "Preparar tudo de uma vez leva menos tempo do que pensar no post toda semana. Com o mês pronto, publicar vira uma tarefa de poucos minutos.",
    passos: [
      { texto: "Abra os modelos das próximas 4 semanas do seu calendário." },
      {
        texto: "Troque os campos entre colchetes pelos dados do seu negócio.",
        detalhe: "Nome, bairro, cidade, serviço, condição especial. Leia em voz alta para ver se soa como você fala.",
      },
      {
        texto: "Use um dos seus 3 conteúdos como tema de pelo menos um post.",
        detalhe: "Faça um resumo de 3 linhas e use o botão “Saiba mais” com o link do texto completo.",
      },
      { texto: "Escolha ou tire uma foto real para cada post." },
      {
        texto: "Salve tudo numa nota do celular, com a data de cada post.",
        detalhe: "Use o modelo abaixo. Deixe as fotos num álbum com o mesmo nome da nota.",
      },
      { texto: "Publique hoje o primeiro post no Perfil da Empresa." },
      {
        texto: "Publique os outros no seu dia fixo, um por semana.",
        detalhe: "Se o seu perfil mostrar a opção de agendar a publicação, pode usar. Se não mostrar, o lembrete semanal resolve.",
      },
    ],
    ferramenta: "posts",
    links: [PERFIL],
    modelo: {
      titulo: "Nota do mês para o celular",
      texto: `Posts de [mês]

Semana 1, [data]
Texto: [cole o post pronto]
Foto: [qual foto do álbum]
Botão: [Saiba mais / Ligar agora / Reservar]
Publicado: [ ]

Semana 2, [data]
Texto:
Foto:
Botão:
Publicado: [ ]

Semana 3, [data]
Texto:
Foto:
Botão:
Publicado: [ ]

Semana 4, [data]
Texto:
Foto:
Botão:
Publicado: [ ]`,
    },
    cuidado:
      "Usar a mesma foto em todos os posts ou foto tirada da internet. Foto real e variada chama mais atenção e evita problema com direito de imagem.",
  },
  {
    n: 24,
    titulo: "Rotina semanal de 30 minutos",
    minutos: 20,
    resumo: "Você vai montar a sua rotina de 30 minutos por semana para manter perfil, avaliações e conteúdo sempre vivos.",
    porque:
      "O que mantém o negócio aparecendo é a constância, não um mutirão de um dia. Com uma lista fixa, a manutenção cabe numa manhã por semana e nada fica esquecido.",
    passos: [
      {
        texto: "Escolha o dia e o horário fixo da sua rotina.",
        detalhe: "Pode ser o mesmo dia de publicar o post. Coloque um alarme que se repete toda semana.",
      },
      { texto: "Salve no celular a lista da rotina que está abaixo." },
      {
        texto: "Faça a primeira rodada agora: responda as avaliações novas.",
        detalhe: "Use os roteiros de resposta da ferramenta de avaliações. Responda as boas e as ruins.",
      },
      {
        texto: "Confira horário, telefone e fotos do perfil.",
        detalhe: "Feriado chegando? Ajuste o horário especial antes. Se o Google avisar de alguma alteração no seu perfil, confira se está certa.",
      },
      { texto: "Adicione pelo menos 1 foto nova ao perfil." },
      {
        texto: "Combine com a equipe: pelo menos 1 pedido de avaliação por dia de atendimento.",
        detalhe: "Logo depois de um atendimento que deu certo, mande a mensagem pronta no WhatsApp com o link de avaliação.",
      },
    ],
    ferramenta: "avaliacoes",
    modelo: {
      titulo: "Lista da rotina semanal",
      texto: `Rotina da semana ([dia], [hora])

[ ] Responder todas as avaliações novas (10 min)
[ ] Publicar a novidade da semana que está na nota do mês (5 min)
[ ] Conferir horário, telefone, WhatsApp e horários de feriado (5 min)
[ ] Adicionar 1 foto nova ao perfil (3 min)
[ ] Retornar ligações perdidas e mensagens que vieram do Google (5 min)
[ ] Conferir se o pedido de avaliação foi feito todos os dias (2 min)

Todo dia de atendimento: pelo menos 1 pedido de avaliação.`,
    },
    anotacao: {
      rotulo: "Dia e horário da sua rotina",
      exemplo: "Toda segunda, das 8h30 às 9h, antes de abrir.",
    },
    cuidado:
      "Pular uma semana e depois outra. Se não der para fazer os 30 minutos, faça o mínimo: responder as avaliações e publicar o post.",
  },
  {
    n: 25,
    titulo: "Ler os números do seu perfil",
    minutos: 15,
    resumo: "Você vai encontrar os números do seu Perfil da Empresa e anotar os deste mês para comparar depois.",
    porque:
      "Os números mostram se as pessoas estão te achando e o que fazem depois: ligam, pedem rota, entram no site. Sem anotar, você não sabe se melhorou. O que importa é comparar você com você mesmo, mês a mês.",
    passos: [
      {
        texto: "Abra o seu Perfil da Empresa e procure por “Desempenho”.",
        detalhe: "No celular, pesquise o nome do seu negócio no Google, logado na conta do perfil. O painel do perfil aparece no topo.",
      },
      { texto: "Escolha o período do último mês." },
      {
        texto: "Anote as visualizações e as pesquisas que mostraram o seu perfil.",
        detalhe: "Visualização é cada vez que alguém viu o seu perfil, na Pesquisa ou no Maps. Não é o mesmo que cliente, mas mostra se você está aparecendo.",
      },
      {
        texto: "Anote as ações: ligações, pedidos de rota, cliques no site e mensagens.",
        detalhe: "Os nomes podem mudar um pouco com o tempo. Se algum número não aparecer, deixe em branco.",
      },
      {
        texto: "Veja quais termos de pesquisa mais levaram as pessoas até você.",
        detalhe: "São as palavras que as pessoas digitaram antes de ver o seu perfil. Compare com os temas que você escolheu na semana 2.",
      },
      { texto: "Se você usa o Search Console, anote também os cliques e as impressões do site." },
      { texto: "Marque na agenda para repetir esta leitura no mesmo dia do mês que vem." },
    ],
    links: [PERFIL, AJUDA_PERFIL, SEARCH_CONSOLE],
    anotacao: {
      rotulo: "Seus números deste mês",
      exemplo: "Mês: [mês]. Visualizações: __. Pesquisas: __. Ligações: __. Rotas: __. Cliques no site: __. Mensagens: __. Termos mais buscados: __, __, __.",
    },
    cuidado:
      "Comparar seus números com os de outro negócio ou se assustar com um mês fraco. Os números variam com a época do ano: olhe a tendência de vários meses.",
  },
  {
    n: 26,
    titulo: "Aparecer nas IAs: dados iguais em tudo",
    minutos: 30,
    resumo: "Você vai deixar nome, endereço, telefone e horário iguais em todos os lugares e testar o que as IAs dizem do seu negócio.",
    porque:
      "As IAs juntam informações de vários sites antes de indicar um negócio. Quando os dados batem em todos os lugares, elas têm mais segurança para citar você. Dado diferente em cada lugar gera dúvida, e a dúvida pode fazer a IA preferir outro.",
    passos: [
      {
        texto: "Escreva a ficha oficial do seu negócio com o modelo abaixo.",
        detalhe: "Copie do Perfil da Empresa, que é a sua referência. Decida um jeito único de escrever o nome, o endereço e o telefone.",
      },
      { texto: "Confira e corrija os dados no Perfil da Empresa, no Instagram, no Facebook e no WhatsApp Business." },
      {
        texto: "Confira e corrija os dados no seu site, se tiver.",
        detalhe: "Olhe o rodapé e a página de contato. Se outra pessoa cuida do site, mande a ficha para ela.",
      },
      {
        texto: "Procure o seu negócio no Apple Maps e no Bing.",
        detalhe: "Se não aparecer ou estiver errado, os dois têm cadastro próprio e gratuito: procure por Apple Business Connect e Bing Places.",
      },
      {
        texto: "Pergunte ao ChatGPT e ao Gemini: “Qual [serviço] em [cidade] você indica?”",
        detalhe: "Pergunte como um cliente perguntaria. Teste também: “O que você sabe sobre [nome do negócio] em [cidade]?”",
      },
      {
        texto: "Anote o que cada IA respondeu e o que estava errado ou faltando.",
        detalhe: "Se a IA ainda não citar você, não desanime: ela leva tempo para perceber as mudanças. Repita o teste daqui a um mês.",
      },
    ],
    ferramenta: "checklist",
    links: [PERFIL],
    modelo: {
      titulo: "Ficha oficial do negócio",
      texto: `Nome: [nome exatamente como está no Perfil da Empresa]
Endereço: [rua, número, complemento, bairro, cidade, estado, CEP]
Telefone: [(DDD) número]
WhatsApp: [(DDD) número]
Horário: [dias e horários]
Site: [endereço do site, se tiver]
Categoria: [o que você é, por exemplo: padaria, clínica odontológica]
Descrição curta: [uma frase dizendo o que você faz, para quem e onde]`,
    },
    anotacao: {
      rotulo: "O que as IAs responderam",
      exemplo: "ChatGPT: não me citou, indicou outros 3. Gemini: citou, mas com horário antigo. Corrigir: horário no Facebook.",
    },
    cuidado:
      "Escrever o nome ou o endereço de um jeito diferente em cada lugar. “Padaria Pão Bom” e “Pão Bom Padaria e Confeitaria” parecem dois negócios para quem olha de fora.",
  },
  {
    n: 27,
    titulo: "Parcerias e citações locais",
    minutos: 25,
    resumo: "Você vai fazer outros sites e páginas da sua cidade falarem do seu negócio.",
    porque:
      "Quando sites da sua região citam o seu negócio, o Google e as IAs entendem que você é conhecido ali. Cada citação com nome, cidade e link é mais um sinal de confiança. E parceria boa também traz cliente direto.",
    passos: [
      {
        texto: "Liste 5 lugares que podem citar você.",
        detalhe: "Associação comercial, fornecedores, parceiros que indicam clientes, jornal ou rádio da cidade, blogs e perfis do bairro, guias da cidade.",
      },
      {
        texto: "Veja se você já aparece na associação comercial e nos guias da cidade.",
        detalhe: "Muitos têm lista de associados com página própria. Confira se os dados estão iguais à ficha do dia 26.",
      },
      {
        texto: "Mande a mensagem abaixo para 2 ou 3 parceiros ou fornecedores.",
        detalhe: "Ofereça algo em troca: citar o parceiro no seu site ou num post, ou indicar os clientes de um para o outro.",
      },
      {
        texto: "Pense numa história do seu negócio que interessaria à imprensa da cidade.",
        detalhe: "Aniversário do negócio, uma ação no bairro, um serviço novo na cidade, uma dica útil da época do ano.",
      },
      { texto: "Envie a história para um jornal, rádio ou portal da cidade, pelo contato que eles divulgam." },
      { texto: "Anote quem você procurou e quando vai cobrar a resposta." },
    ],
    modelo: {
      titulo: "Mensagem para parceiro local",
      texto: `Oi, [nome], tudo bem? Aqui é o [seu nome], da [nome do negócio], aqui em [bairro ou cidade].

A gente trabalha junto há [tempo] e eu queria propor uma coisa simples. Estou organizando a presença do meu negócio no Google e gostaria de citar a [empresa do parceiro] como parceira no meu [site / Instagram].

Se fizer sentido para você, também gostaria que vocês citassem a [nome do negócio] na página de vocês, com o nosso nome, endereço e site. Assim quem procura [serviço do parceiro] ou [seu serviço] em [cidade] encontra os dois.

O que acha?`,
    },
    anotacao: {
      rotulo: "Parceiros e contatos feitos",
      exemplo: "Associação comercial: cadastro conferido. Distribuidora X: mensagem enviada dia [data], cobrar dia [data]. Jornal da cidade: e-mail enviado.",
    },
    cuidado:
      "Pagar por pacotes com “centenas de links” ou cadastro em sites desconhecidos. Isso não ajuda e pode atrapalhar. Poucas citações de lugares reais da sua cidade valem mais.",
  },
  {
    n: 28,
    titulo: "Refazer o diagnóstico e comparar",
    minutos: 15,
    resumo: "Você vai refazer o diagnóstico de 10 perguntas e comparar a nota de hoje com a do dia 1.",
    porque:
      "Depois de quase um mês de trabalho, é hora de ver o quanto você avançou. A comparação mostra o que já está resolvido e o que ainda falta, sem achismo.",
    passos: [
      {
        texto: "Abra o diagnóstico e responda as 10 perguntas com sinceridade.",
        detalhe: "Marque “sim” só quando estiver feito de verdade. “Quase” é “não”.",
      },
      { texto: "Anote a nota de hoje ao lado da nota do dia 1." },
      { texto: "Veja quais perguntas mudaram de “não” para “sim”." },
      {
        texto: "Liste as perguntas que continuam em “não”.",
        detalhe: "Algumas dependem de tempo, como passar de 20 avaliações. Isso é normal: o importante é estar no caminho.",
      },
      {
        texto: "Para cada “não”, escreva a próxima ação e quando vai fazer.",
        detalhe: "A dica de cada pergunta mostra qual dia da trilha fala do assunto. Volte nele.",
      },
      { texto: "Faça hoje mesmo a ação mais rápida da lista." },
    ],
    ferramenta: "diagnostico",
    anotacao: {
      rotulo: "Nota do dia 1, nota de hoje e o que falta",
      exemplo: "Dia 1: 40. Hoje: 80. Falta: passar de 20 avaliações (pedir 1 por dia) e publicar todo mês (lembrete de segunda).",
    },
    cuidado:
      "Marcar “sim” para a nota ficar bonita. A nota só serve se for verdadeira: ela é o seu mapa para os próximos meses.",
  },
  {
    n: 29,
    titulo: "Plano dos próximos 90 dias",
    minutos: 25,
    resumo: "Você vai montar o seu plano para os próximos 3 meses, com metas simples e os temas de cada mês.",
    porque:
      "Os 30 dias montaram a base, e os próximos meses fazem o trabalho render. Um plano curto e escrito evita que a rotina se perca quando o dia a dia apertar.",
    passos: [
      {
        texto: "Defina 3 metas simples para os 90 dias.",
        detalhe: "Metas que dependem só de você: pedir 1 avaliação por dia, publicar 1 post por semana, publicar 2 textos por mês. Evite metas como “ficar em primeiro no Google”, que ninguém controla.",
      },
      {
        texto: "Use o buscador de demanda para escolher os temas dos próximos 3 meses.",
        detalhe: "Parta do seu mapa de 20 temas do dia 11 e confira se apareceu algo novo nas buscas.",
      },
      {
        texto: "Distribua de 2 a 4 temas por mês, de acordo com o seu tempo.",
        detalhe: "Comece pelos temas mais ligados ao que você mais vende ou ao que a época do ano pede.",
      },
      { texto: "Confira no calendário de posts as datas especiais desses 3 meses." },
      { texto: "Marque no celular as datas de ler os números do perfil e de refazer o diagnóstico." },
      { texto: "Escreva o plano no campo abaixo, usando o modelo." },
    ],
    ferramenta: "buscador",
    modelo: {
      titulo: "Plano de 90 dias",
      texto: `Plano de 90 dias: [mês 1] a [mês 3]

Metas
1. [ex.: 1 pedido de avaliação por dia de atendimento]
2. [ex.: 1 novidade por semana no Perfil da Empresa]
3. [ex.: 2 textos por mês no site ou no LinkedIn]

Mês 1 ([mês]): temas [tema 1] e [tema 2]. Datas especiais: [datas].
Mês 2 ([mês]): temas [tema 3] e [tema 4]. Datas especiais: [datas].
Mês 3 ([mês]): temas [tema 5] e [tema 6]. Datas especiais: [datas].

Rotina semanal: [dia e hora].
Ler os números do perfil: dia [dia] de cada mês.
Refazer o diagnóstico: [data daqui a 90 dias].`,
    },
    anotacao: {
      rotulo: "Seu plano de 90 dias",
      exemplo: "Metas: 1 avaliação pedida por dia, 1 post por semana, 2 textos por mês. Janeiro: volta às aulas. Fevereiro: Carnaval. Março: revisão antes da Páscoa.",
    },
    cuidado:
      "Montar um plano grande demais. É melhor cumprir um plano pequeno do que abandonar um plano perfeito na segunda semana.",
  },
  {
    n: 30,
    titulo: "Certificado e próximo passo",
    minutos: 10,
    resumo: "Você vai fechar a trilha, pegar o seu certificado de conclusão e deixar combinado como seguir daqui para a frente.",
    porque:
      "Você fez em 30 dias o que muito negócio nunca faz. O resultado no Google e nas IAs vem da soma das semanas, então o próximo passo é simples: manter a rotina.",
    passos: [
      {
        texto: "Confira se todos os dias da trilha estão marcados.",
        detalhe: "Se algum ficou para trás, faça agora ou coloque no seu plano de 90 dias.",
      },
      {
        texto: "Gere o seu certificado de conclusão aqui no app e salve uma cópia.",
        detalhe: "Ele fica disponível quando a trilha está completa.",
      },
      { texto: "Confirme o dia e o horário da sua rotina semanal de 30 minutos." },
      {
        texto: "Conte para a equipe o que mudou e combine quem faz o quê na rotina.",
        detalhe: "Exemplo: quem atende pede a avaliação, você responde e publica o post.",
      },
      {
        texto: "Deixe o app à mão para voltar aos posts, comandos e roteiros sempre que precisar.",
        detalhe: "O acesso vale por 1 ano, com as atualizações do método incluídas.",
      },
      {
        texto: "Se um dia quiser que alguém cuide disso por você, conheça o serviço completo da OutBox.",
        detalhe: "A OutBox aplica este mesmo método nos clientes com o OutBox CMS, cuidando de site, conteúdo e Perfil da Empresa. É opcional: você já tem tudo para seguir sozinho.",
      },
    ],
    anotacao: {
      rotulo: "O que mudou no seu negócio em 30 dias",
      exemplo: "Perfil completo, 18 avaliações novas, 3 textos publicados, posts do mês prontos e rotina toda segunda.",
    },
    cuidado:
      "Achar que acabou. A trilha terminou, mas o Google e as IAs olham o que você faz semana após semana. Parar a rotina é o jeito mais rápido de perder o que você conquistou.",
  },
];
