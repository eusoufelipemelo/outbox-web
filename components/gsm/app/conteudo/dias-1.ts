/** Trilha do Google Sem Mistério: dias 1 a 15 (semanas 1, 2 e início da 3). */

import type { Dia } from "./tipos";

const PERFIL = { rotulo: "Perfil da Empresa no Google", url: "https://business.google.com" };
const AJUDA = { rotulo: "Ajuda oficial do Perfil da Empresa", url: "https://support.google.com/business" };

export const DIAS_1: Dia[] = [
  // Semana 1: Base no Google
  {
    n: 1,
    titulo: "Diagnóstico com nota de 0 a 100",
    minutos: 15,
    resumo: "Você vai descobrir a nota atual do seu negócio no Google e onde estão os buracos.",
    porque:
      "Não dá para melhorar o que você não mede. O diagnóstico mostra, em 10 perguntas simples, o que já está certo e o que falta. No dia 28 você refaz o mesmo diagnóstico e compara as duas notas.",
    passos: [
      {
        texto: "Abra o diagnóstico aqui no app.",
        detalhe: "São 10 perguntas de sim ou não. Cada sim vale 10 pontos.",
      },
      {
        texto: "Responda com sinceridade, pensando em como o negócio está hoje.",
        detalhe: "Se ficar na dúvida, marque não. Uma nota baixa agora deixa a evolução mais clara depois.",
      },
      {
        texto: "Pesquise o nome do seu negócio no Google e no Google Maps, se precisar conferir alguma resposta.",
        detalhe: "Por exemplo: veja se aparecem fotos, horário e quantas avaliações você tem.",
      },
      { texto: "Anote a sua nota no campo abaixo." },
      {
        texto: "Leia as perguntas em que você marcou não.",
        detalhe: "Cada uma indica o dia da trilha que resolve aquele ponto. Não precisa resolver nada hoje.",
      },
    ],
    ferramenta: "diagnostico",
    cuidado:
      "Não se assuste com uma nota baixa. A maioria dos pequenos negócios começa assim, e o objetivo é ver quanto ela sobe até o dia 28.",
    anotacao: {
      rotulo: "Sua nota de hoje e os pontos em que marcou não",
      exemplo: "Nota 40. Faltam: fotos, avaliações, responder avaliações, publicar novidades, site, dados iguais.",
    },
  },
  {
    n: 2,
    titulo: "Criar ou reivindicar o Perfil da Empresa",
    minutos: 25,
    resumo: "Você vai ter o seu Perfil da Empresa no Google criado ou assumido, e com a verificação em andamento.",
    porque:
      "O Perfil da Empresa é a ficha do seu negócio que aparece no Google e no Google Maps, com endereço, telefone, fotos e avaliações. Ele é gratuito e funciona mesmo sem site. Sem um perfil verificado, você não controla o que o Google mostra sobre você.",
    passos: [
      {
        texto: "Pesquise o nome do seu negócio e a cidade no Google Maps.",
        detalhe: "Às vezes o perfil já existe, criado por um cliente ou pelo próprio Google. Nesse caso, você vai reivindicar, não criar outro.",
      },
      {
        texto: "Abra business.google.com e entre com a conta Google que você vai usar para o negócio.",
        detalhe: "Use uma conta que você sempre vai ter acesso. Evite a conta de um funcionário ou de quem fez seu site.",
      },
      {
        texto: "Digite o nome do negócio e escolha a opção certa: o perfil que já existe ou criar um novo.",
        detalhe: "Se o perfil existente aparecer com outro dono, o Google mostra a opção de pedir acesso. Siga as instruções da tela.",
      },
      {
        texto: "Escreva o nome exatamente como está na fachada, na nota fiscal ou nos documentos.",
        detalhe: "Exemplo certo: Padaria Bom Grão. Exemplo errado: Padaria Bom Grão Pão Artesanal Campinas.",
      },
      {
        texto: "Informe o endereço, ou marque que você atende na casa do cliente.",
        detalhe: "Se você não recebe clientes no local (eletricista, diarista, por exemplo), esconda o endereço e informe as cidades ou bairros que atende.",
      },
      {
        texto: "Faça a verificação que o Google pedir.",
        detalhe: "Pode ser por vídeo do local, ligação, SMS, e-mail ou outra forma. O Google escolhe conforme o negócio. Se não der para fazer agora, anote a forma pedida e volte assim que puder.",
      },
    ],
    links: [PERFIL, AJUDA],
    cuidado:
      "Não coloque palavras como o serviço ou a cidade no nome do negócio se elas não fazem parte do nome real. Isso é contra as regras do Google e pode suspender o perfil.",
    anotacao: {
      rotulo: "Conta usada e situação da verificação",
      exemplo: "Conta: padariabomgrao@gmail.com. Verificação por vídeo, enviada no dia 2.",
    },
  },
  {
    n: 3,
    titulo: "Categoria certa e lista de serviços",
    minutos: 20,
    resumo: "Você vai escolher a categoria principal, as secundárias e cadastrar os serviços ou produtos do negócio.",
    porque:
      "A categoria diz ao Google que tipo de negócio você é, e ela pesa muito na hora de decidir em quais buscas você aparece. A lista de serviços completa o recado: mostra tudo o que você faz, com as palavras que o cliente usa.",
    passos: [
      {
        texto: "Pesquise no Google Maps o seu serviço e a sua cidade, como um cliente faria.",
        detalhe: "Exemplo: dentista em Bauru. Repare na categoria que aparece embaixo do nome dos primeiros concorrentes.",
      },
      {
        texto: "No seu perfil, toque em Editar perfil e procure por Categoria.",
      },
      {
        texto: "Escolha como categoria principal aquela que descreve o que você mais vende.",
        detalhe: "Seja específico quando houver opção: Dentista é melhor que Clínica médica para um consultório odontológico.",
      },
      {
        texto: "Adicione categorias secundárias só para o que você realmente faz.",
        detalhe: "O Google aceita até 9 secundárias. Exemplo para uma oficina: principal Oficina mecânica, secundárias Serviço de troca de óleo e Loja de pneus, se vender pneus.",
      },
      {
        texto: "Procure por Serviços (ou Produtos) no perfil e cadastre cada um separado.",
        detalhe: "Use o nome que o cliente fala: troca de óleo, alinhamento, balanceamento. Se houver espaço para descrição, explique em 1 ou 2 frases.",
      },
      { texto: "Salve e anote a categoria principal escolhida." },
    ],
    links: [PERFIL],
    cuidado:
      "Não marque categorias de coisas que você não faz só para aparecer em mais buscas. O Google pode considerar isso enganoso, e o cliente que chega procurando outra coisa vai embora frustrado.",
    anotacao: {
      rotulo: "Sua categoria principal e as secundárias",
      exemplo: "Principal: Salão de beleza. Secundárias: Manicure, Depilação, Maquiador.",
    },
  },
  {
    n: 4,
    titulo: "Descrição com as palavras que o cliente usa",
    minutos: 25,
    resumo: "Você vai escrever a descrição do perfil, de até 750 caracteres, falando do jeito que o cliente procura.",
    porque:
      "A descrição é o texto em que você conta, com as suas palavras, o que faz, para quem e onde. O Google e as IAs leem esse texto para entender o seu negócio. Quanto mais claro e natural, mais fácil indicar você para a pessoa certa.",
    passos: [
      {
        texto: "Liste os 3 serviços ou produtos que você mais vende.",
        detalhe: "Use o nome que o cliente fala no balcão ou no WhatsApp, não o nome técnico.",
      },
      { texto: "Anote o bairro, a cidade e as regiões que você atende." },
      {
        texto: "Copie o modelo abaixo e troque os campos entre colchetes.",
        detalhe: "Apague as frases que não servem para o seu negócio. Não precisa usar todas.",
      },
      {
        texto: "Leia em voz alta e corte o que parecer forçado ou repetido.",
        detalhe: "Escreva para uma pessoa, não para o Google. Repetir a mesma palavra várias vezes não ajuda.",
      },
      {
        texto: "Confira se o texto tem no máximo 750 caracteres.",
        detalhe: "O próprio campo do perfil mostra a contagem enquanto você digita.",
      },
      { texto: "No seu perfil, toque em Editar perfil, procure por Descrição, cole o texto e salve." },
    ],
    links: [PERFIL],
    modelo: {
      titulo: "Descrição do Perfil da Empresa",
      texto: `[Nome do negócio] é [o que você é, ex.: uma padaria artesanal] em [bairro], [cidade]. Desde [ano], atendemos [quem você atende, ex.: famílias e empresas da região] com [o que você faz de melhor].

Aqui você encontra [serviço ou produto 1], [serviço ou produto 2] e [serviço ou produto 3]. [Uma frase sobre o que te diferencia, ex.: os pães saem do forno todos os dias às 6h].

Atendemos [bairros ou cidades próximas] e [fazemos entrega / atendemos em domicílio / temos estacionamento, se for verdade].

[Uma frase sobre como é ser atendido por você, ex.: atendimento sem pressa, com hora marcada].`,
    },
    cuidado:
      "Não coloque links, telefone, preços ou promoções na descrição. O Google não permite e pode recusar o texto. Promoções vão nas novidades do perfil, a partir do dia 15.",
    anotacao: {
      rotulo: "A descrição que você publicou",
      exemplo: "Oficina do Zé é uma oficina mecânica no bairro Centro, em Londrina...",
    },
  },
  {
    n: 5,
    titulo: "Fotos que vendem: o que fotografar e como",
    minutos: 30,
    resumo: "Você vai tirar e publicar pelo menos 10 fotos reais do negócio no seu perfil.",
    porque:
      "A foto é a primeira coisa que o cliente olha antes de decidir se liga, pede rota ou passa para o próximo. Fotos reais mostram que o negócio existe, está ativo e é bem cuidado. Elas também ajudam o Google a confirmar onde e como você atende.",
    passos: [
      {
        texto: "Limpe a lente do celular e procure boa luz, de preferência a luz do dia.",
        detalhe: "Fotografe de frente para a luz, nunca contra a janela. Segure o celular na horizontal.",
      },
      {
        texto: "Fotografe a fachada de um jeito que o cliente reconheça quando chegar.",
        detalhe: "Mostre a placa, a porta e um pedaço da rua. Tire uma de perto e uma de mais longe.",
      },
      {
        texto: "Fotografe o lado de dentro: balcão, sala de espera, área de atendimento.",
      },
      {
        texto: "Fotografe os produtos ou o serviço sendo feito.",
        detalhe: "Exemplos: o pão saindo do forno, o carro no elevador, o corte de cabelo pronto, a cadeira do consultório.",
      },
      {
        texto: "Fotografe você e a equipe trabalhando, se todos concordarem.",
        detalhe: "Pessoas reais geram confiança. Peça autorização antes de publicar a foto de alguém.",
      },
      {
        texto: "No seu perfil, procure por Adicionar fotos e publique pelo menos 10.",
        detalhe: "Aproveite para colocar o logotipo e escolher uma boa foto de capa, se o perfil mostrar essas opções.",
      },
      {
        texto: "Guarde as fotos que sobraram para publicar aos poucos nas próximas semanas.",
      },
    ],
    links: [PERFIL],
    cuidado:
      "Não use fotos de banco de imagens, da internet ou com texto, preço e logotipo escritos por cima. O Google prefere fotos reais e limpas, e pode remover as que parecem propaganda.",
  },
  {
    n: 6,
    titulo: "Horários, atributos, links e WhatsApp",
    minutos: 20,
    resumo: "Você vai deixar horário, contato, links e atributos do perfil certos e completos.",
    porque:
      "Dado errado faz o cliente desistir antes de chegar, como encontrar a porta fechada no horário que o Google dizia aberto. Os atributos, como acessibilidade e formas de pagamento, respondem dúvidas antes da pergunta. E nome, endereço e telefone iguais em todo lugar fazem o Google e as IAs confiarem no seu negócio.",
    passos: [
      {
        texto: "No seu perfil, toque em Editar perfil e confira o horário de cada dia da semana.",
        detalhe: "Inclua o horário de almoço, se você fecha. Marque fechado nos dias em que não abre.",
      },
      {
        texto: "Procure por Horário especial e cadastre os próximos feriados.",
        detalhe: "Assim o Google avisa o cliente que naquele dia o horário é diferente.",
      },
      {
        texto: "Confira o telefone e procure a opção de conversa por WhatsApp ou chat.",
        detalhe: "Se essa opção não aparecer para o seu negócio, tudo bem: use como telefone principal o número que tem WhatsApp.",
      },
      {
        texto: "Adicione o link do seu site e, se o perfil mostrar o campo, das redes sociais.",
        detalhe: "Se você não tem site, deixe em branco por enquanto. Não coloque link de outra empresa.",
      },
      {
        texto: "Procure por Atributos ou Mais e marque tudo o que for verdade.",
        detalhe: "Exemplos: aceita Pix, acesso para cadeira de rodas, Wi-Fi, estacionamento, atendimento com hora marcada.",
      },
      {
        texto: "Anote nome, endereço e telefone exatamente como estão no perfil.",
        detalhe: "Esse vai ser o seu padrão. Use igual no Instagram, no WhatsApp, no site e em qualquer cadastro.",
      },
    ],
    links: [PERFIL],
    cuidado:
      "Esquecer de atualizar o horário em feriados e férias é o erro mais comum. O cliente que encontra a porta fechada costuma não voltar, e às vezes deixa uma avaliação ruim.",
    anotacao: {
      rotulo: "Seu nome, endereço e telefone oficiais",
      exemplo: "Clínica Sorriso Leve. Rua das Flores, 120, Centro, Bauru, SP. (14) 99999-0000.",
    },
  },
  {
    n: 7,
    titulo: "Pedir as primeiras avaliações",
    minutos: 20,
    resumo: "Você vai pegar o link de avaliação do seu perfil e enviar o pedido para os primeiros clientes.",
    porque:
      "As avaliações são o que outras pessoas dizem sobre você, e o cliente novo confia nelas para escolher. O Google também leva em conta a quantidade, a frequência e o conteúdo das avaliações. Quem pede de forma simples e no momento certo recebe muito mais.",
    passos: [
      {
        texto: "No seu perfil, procure por Pedir avaliações ou Compartilhar perfil e copie o link.",
        detalhe: "É um link curto que abre direto a tela de avaliar. Guarde no bloco de notas do celular.",
      },
      {
        texto: "Faça uma lista de 10 clientes que foram atendidos recentemente.",
        detalhe: "Clientes de verdade, de qualquer tipo, não só os que você sabe que gostaram.",
      },
      {
        texto: "Copie o modelo de mensagem abaixo e troque os campos.",
      },
      {
        texto: "Envie no WhatsApp, uma mensagem por pessoa, com o nome dela.",
        detalhe: "Mensagem personalizada funciona melhor que lista de transmissão. Envie logo depois do atendimento sempre que puder.",
      },
      {
        texto: "Use a ferramenta de avaliações do app para ver outros roteiros.",
        detalhe: "Tem versões para pedir no balcão, depois de uma entrega ou depois de uma consulta.",
      },
      {
        texto: "Combine com você mesmo: daqui para frente, todo cliente atendido recebe o pedido.",
      },
    ],
    ferramenta: "avaliacoes",
    links: [PERFIL],
    modelo: {
      titulo: "Mensagem de WhatsApp pedindo avaliação",
      texto: `Oi, [nome do cliente], tudo bem? Aqui é [seu nome], da [nome do negócio].

Obrigado por [comprar com a gente / vir à consulta / confiar o seu carro à nossa oficina]. Se puder, conte no Google como foi a sua experiência. Leva menos de 1 minuto e ajuda outras pessoas de [cidade] a conhecer o nosso trabalho:

[link de avaliação]

A sua opinião sincera é muito importante para nós.`,
    },
    cuidado:
      "Não ofereça desconto, brinde ou sorteio em troca de avaliação, e não peça só para quem gostou. As duas coisas são contra as regras do Google e podem fazer as avaliações sumirem. Também não peça para você mesmo, familiares ou funcionários avaliarem.",
    anotacao: {
      rotulo: "Os 10 clientes que receberam o pedido",
      exemplo: "Ana (enviado 02/12), Carlos (enviado 02/12), Dona Lúcia (pedir no balcão amanhã)...",
    },
  },

  // Semana 2: O que o cliente procura
  {
    n: 8,
    titulo: "O método do autocompletar do Google",
    minutos: 20,
    resumo: "Você vai descobrir as buscas reais que as pessoas fazem sobre o seu serviço, usando as sugestões do Google.",
    porque:
      "Quando você começa a digitar, o Google sugere o resto da frase com base no que muita gente já pesquisou. Essas sugestões mostram, de graça, as palavras que o seu cliente usa. É com elas que você vai escrever textos e posts nas próximas semanas.",
    passos: [
      {
        texto: "Abra uma aba anônima no navegador do celular.",
        detalhe: "Aba anônima, ou janela privada, evita que o Google use o seu histórico e mostra sugestões mais neutras.",
      },
      {
        texto: "Digite o seu serviço principal na busca, sem apertar Enter, e anote as sugestões.",
        detalhe: "Exemplo: digite eletricista e veja o que o Google completa embaixo.",
      },
      {
        texto: "Teste o serviço com a sua cidade e depois com perto de mim.",
        detalhe: "Exemplos: eletricista em Ribeirão Preto, eletricista perto de mim.",
      },
      {
        texto: "Digite o serviço seguido de uma letra: a, b, c, e assim por diante.",
        detalhe: "Exemplo: eletricista a, eletricista b. Cada letra puxa sugestões diferentes. Faça pelo menos até a letra j.",
      },
      {
        texto: "Faça uma busca completa e role até o fim da página para ver as pesquisas relacionadas.",
      },
      {
        texto: "Use o buscador de demanda do app para acelerar.",
        detalhe: "Digite o serviço e a cidade, e ele reúne as sugestões para você.",
      },
      { texto: "Anote as 5 sugestões que mais combinam com o que você vende." },
    ],
    ferramenta: "buscador",
    cuidado:
      "Não anote só o que você acha bonito. Anote como a pessoa realmente digita, mesmo que pareça simples ou mal escrito, porque é assim que ela procura.",
    anotacao: {
      rotulo: "As 5 sugestões que apareceram",
      exemplo: "eletricista 24 horas, eletricista residencial preço, eletricista perto de mim aberto agora, instalação de chuveiro, troca de disjuntor.",
    },
  },
  {
    n: 9,
    titulo: "Google Trends: o que sobe na sua região",
    minutos: 25,
    resumo: "Você vai ver no Google Trends quais termos são mais procurados no seu estado e em que época do ano.",
    porque:
      "O Google Trends mostra o interesse das pessoas por um assunto ao longo do tempo e por região. Ele ajuda a escolher entre duas formas de dizer a mesma coisa e a se preparar antes da época de maior procura. É gratuito e não precisa de cadastro.",
    passos: [
      {
        texto: "Abra o Google Trends e digite o seu serviço principal.",
        detalhe: "Exemplo: bolo de aniversário, para uma padaria.",
      },
      {
        texto: "Troque o filtro de região de Brasil para o seu estado.",
        detalhe: "Cidades pequenas costumam não ter dados suficientes. O estado já dá uma boa ideia.",
      },
      {
        texto: "Deixe o período em últimos 12 meses e veja em quais meses a linha sobe.",
        detalhe: "O número no gráfico não é a quantidade de buscas. Ele vai de 0 a 100 e mostra o interesse comparado ao pico.",
      },
      {
        texto: "Toque em Comparar e coloque outras formas de dizer o mesmo serviço.",
        detalhe: "Exemplo: bolo de aniversário, bolo personalizado, torta de aniversário. A linha mais alta é a forma mais usada.",
      },
      {
        texto: "Role até Consultas relacionadas e veja as abas ou filtros Principais e Em ascensão.",
        detalhe: "Em ascensão mostra o que está crescendo agora. É ótimo para ter ideias de post.",
      },
      { texto: "Anote o termo mais forte, o mês de maior procura e 3 consultas em ascensão." },
    ],
    links: [{ rotulo: "Google Trends", url: "https://trends.google.com/trends/" }],
    cuidado:
      "Não desanime se aparecer pouco dado. Use um termo mais geral ou amplie a região para o estado ou o Brasil. O que importa é a comparação entre os termos, não o número exato.",
    anotacao: {
      rotulo: "O que o Trends mostrou",
      exemplo: "Termo mais forte: bolo de aniversário. Pico: dezembro e maio. Em ascensão: bolo de pote, bolo de morango com chocolate.",
    },
  },
  {
    n: 10,
    titulo: "As perguntas que as pessoas fazem",
    minutos: 20,
    resumo: "Você vai juntar as dúvidas reais dos clientes, tiradas do Google e do seu dia a dia.",
    porque:
      "Quem pergunta está perto de comprar. O Google e as IAs gostam de mostrar quem responde bem a essas perguntas. Cada dúvida anotada hoje pode virar um post, um texto ou uma resposta nas próximas semanas.",
    passos: [
      {
        texto: "Pesquise o seu serviço e a sua cidade no Google, em aba anônima.",
        detalhe: "Exemplo: implante dentário em Bauru.",
      },
      {
        texto: "Procure o bloco As pessoas também perguntam e anote as perguntas.",
        detalhe: "Ao tocar em uma pergunta, o Google costuma mostrar outras parecidas embaixo. Toque em 2 ou 3 para ver mais.",
      },
      {
        texto: "Repita com 2 ou 3 sugestões que você anotou no dia 8.",
      },
      {
        texto: "Use o buscador de demanda do app para ver mais perguntas sobre o seu serviço.",
      },
      {
        texto: "Abra o seu WhatsApp e anote as perguntas que os clientes mais mandam.",
        detalhe: "Exemplos: quanto custa, aceita cartão, atende sábado, quanto tempo demora, dói?",
      },
      { texto: "Junte tudo e fique com as 10 perguntas que mais se repetem." },
    ],
    ferramenta: "buscador",
    cuidado:
      "Não ignore as perguntas que parecem óbvias para você. Para quem nunca comprou, elas não são, e é exatamente isso que a pessoa digita.",
    anotacao: {
      rotulo: "As 10 perguntas que mais aparecem",
      exemplo: "Quanto custa um implante? Implante dói? Quanto tempo leva? Tem parcelamento? Atende convênio?",
    },
  },
  {
    n: 11,
    titulo: "Montar o mapa com 20 temas",
    minutos: 30,
    resumo: "Você vai juntar tudo o que descobriu nesta semana em uma lista de 20 temas para conteúdo.",
    porque:
      "Um tema é um assunto que você pode transformar em post, texto ou resposta. Com 20 temas prontos, você nunca mais fica sem saber o que publicar. E como eles vieram de buscas reais, falam a língua de quem procura você.",
    passos: [
      {
        texto: "Abra as suas anotações dos dias 8, 9 e 10.",
      },
      {
        texto: "Separe os temas em grupos: serviços, dúvidas, preço, comparações, época do ano e região.",
        detalhe: "Exemplo para um salão: serviços (luzes, escova), dúvidas (luzes estragam o cabelo?), época (penteado para formatura).",
      },
      {
        texto: "Escreva cada tema como uma frase curta, do jeito que o cliente diria.",
        detalhe: "Em vez de Coloração, escreva Quanto tempo dura uma coloração.",
      },
      {
        texto: "Use o buscador de demanda do app se faltar tema em algum grupo.",
      },
      {
        texto: "Corte os repetidos e os que não têm a ver com o que você vende.",
      },
      { texto: "Complete a lista até chegar a 20 temas e salve no campo abaixo." },
    ],
    ferramenta: "buscador",
    cuidado:
      "Não coloque temas genéricos demais, como dicas de beleza. Tema bom é específico e liga com um serviço seu, como como cuidar do cabelo depois da progressiva.",
    anotacao: {
      rotulo: "Seus 20 temas",
      exemplo: "1. Quanto custa troca de óleo em Londrina. 2. De quanto em quanto tempo alinhar o carro. 3. Barulho no freio: o que pode ser...",
    },
  },
  {
    n: 12,
    titulo: "Escolher os 4 temas do mês",
    minutos: 15,
    resumo: "Você vai escolher, entre os 20 temas, os 4 que vão virar conteúdo nas próximas semanas.",
    porque:
      "Fazer pouco e bem feito vale mais que começar 20 coisas e parar. Com um tema por semana, você mantém o perfil e o site vivos sem perder tempo pensando no que publicar. Os 4 temas de hoje são a matéria-prima da semana 3.",
    passos: [
      {
        texto: "Abra a sua lista de 20 temas do dia 11.",
      },
      {
        texto: "Marque os temas ligados ao que você mais vende ou ao que dá mais lucro.",
      },
      {
        texto: "Entre os marcados, dê preferência aos que apareceram no autocompletar ou no Trends.",
        detalhe: "Se um tema apareceu em mais de um lugar, é sinal de que muita gente procura.",
      },
      {
        texto: "Confira a época: se um tema tem pico no próximo mês, ele entra agora.",
        detalhe: "Exemplo: penteado para formatura antes de dezembro, ar-condicionado antes do verão.",
      },
      {
        texto: "Escolha 4 temas que você sabe responder bem e coloque um para cada semana.",
      },
    ],
    cuidado:
      "Não escolha só pelo que parece mais fácil de escrever. Escolha pelo que traz cliente, mesmo que dê um pouco mais de trabalho.",
    anotacao: {
      rotulo: "Os 4 temas do mês",
      exemplo: "Semana 1: Quanto custa clareamento dental. Semana 2: Clareamento dói? Semana 3: Implante ou prótese. Semana 4: Dentista aberto sábado em Bauru.",
    },
  },
  {
    n: 13,
    titulo: "Search Console para quem tem site",
    minutos: 25,
    resumo: "Você vai ver as buscas que já levam pessoas até o seu site ou, se não tiver site, até o seu perfil.",
    porque:
      "O Search Console é uma ferramenta gratuita do Google que mostra por quais pesquisas o seu site aparece e quantas pessoas clicam. São dados reais do seu negócio, não estimativas. Quem não tem site encontra algo parecido nos números do Perfil da Empresa.",
    passos: [
      {
        texto: "Se você não tem site, pule para o passo 5.",
      },
      {
        texto: "Abra o Search Console com a sua conta Google e veja se o site já está cadastrado.",
        detalhe: "Se não estiver, adicione o endereço do site. A verificação pode pedir um ajuste técnico. Se travar, peça a quem fez o site, que resolve em poucos minutos.",
      },
      {
        texto: "Abra o relatório de Desempenho e escolha os últimos 3 meses.",
        detalhe: "Se o site acabou de ser cadastrado, os dados podem levar alguns dias para aparecer. Volte a este passo depois.",
      },
      {
        texto: "Olhe a lista de Consultas e anote as que têm muitas impressões e poucos cliques.",
        detalhe: "Impressão é quando o site aparece na busca. Clique é quando a pessoa entra. Muita impressão e pouco clique mostra um tema que merece um texto melhor.",
      },
      {
        texto: "Sem site: no seu Perfil da Empresa, procure por Desempenho e veja as pesquisas que mostraram o seu perfil.",
        detalhe: "Ali aparecem os termos que as pessoas usaram para encontrar você no Google e no Maps.",
      },
      {
        texto: "Compare essas buscas com os seus 20 temas e acrescente o que estiver faltando.",
      },
    ],
    links: [
      { rotulo: "Google Search Console", url: "https://search.google.com/search-console" },
      PERFIL,
    ],
    cuidado:
      "Não se preocupe se os números forem pequenos ou se ainda não houver dados. Negócio local costuma ter poucas buscas, e o que vale aqui são as palavras, não o tamanho do número.",
    anotacao: {
      rotulo: "Consultas que já trazem gente até você",
      exemplo: "oficina mecânica londrina, troca de embreagem preço, oficina do zé, alinhamento perto de mim.",
    },
  },
  {
    n: 14,
    titulo: "Responder todas as avaliações",
    minutos: 20,
    resumo: "Você vai responder todas as avaliações do seu perfil, as boas e as ruins.",
    porque:
      "Responder mostra que existe alguém cuidando do negócio. Quem lê as avaliações repara em como você trata quem elogia e, principalmente, quem reclama. Uma resposta educada a uma crítica muitas vezes convence mais que dez elogios.",
    passos: [
      {
        texto: "No seu perfil, procure por Avaliações e abra a lista.",
      },
      {
        texto: "Comece pelas avaliações sem resposta, das mais recentes para as mais antigas.",
        detalhe: "Responda também as que têm só estrelas, sem texto. Um obrigado curto já basta.",
      },
      {
        texto: "Nas positivas, agradeça pelo nome e cite o serviço que a pessoa usou.",
        detalhe: "Exemplo: Obrigado, Marcos! Que bom que a troca de embreagem ficou do jeito que você queria.",
      },
      {
        texto: "Nas negativas, respire antes de escrever: agradeça, peça desculpas pelo que foi falha sua e ofereça conversar em particular.",
        detalhe: "Não discuta em público. Quem vai ler a resposta é o próximo cliente, não só quem reclamou.",
      },
      {
        texto: "Use a ferramenta de avaliações do app para ver respostas prontas para cada situação.",
      },
      {
        texto: "Combine um dia fixo da semana para responder as novas avaliações.",
      },
    ],
    ferramenta: "avaliacoes",
    links: [PERFIL],
    modelo: {
      titulo: "Respostas para avaliações",
      texto: `Avaliação positiva:
Obrigado, [nome]! Ficamos muito felizes que você gostou de [serviço ou produto]. Esperamos você de volta na [nome do negócio]!

Avaliação negativa:
Olá, [nome]. Obrigado por contar como foi. Sentimos muito por [problema citado], não é o atendimento que queremos oferecer. Gostaríamos de entender melhor e resolver. Pode nos chamar no [canal de contato]? Um abraço, [seu nome], da [nome do negócio].`,
    },
    cuidado:
      "Não exponha dados do cliente na resposta, como o que ele comprou, o valor ou detalhes do atendimento que ele não contou. Em clínicas e consultórios, nem confirme que a pessoa é paciente.",
  },

  // Semana 3: Conteúdo que o Google entende
  {
    n: 15,
    titulo: "Primeira novidade no Perfil da Empresa",
    minutos: 20,
    resumo: "Você vai publicar o seu primeiro post no Perfil da Empresa, usando um dos 4 temas do mês.",
    porque:
      "As novidades são posts que aparecem dentro do seu perfil, no Google e no Maps. Elas mostram que o negócio está ativo e dão ao cliente mais um motivo para escolher você. Publicar com frequência é um dos pontos do diagnóstico.",
    passos: [
      {
        texto: "Escolha o tema da semana 1 entre os seus 4 temas do mês.",
      },
      {
        texto: "Abra a ferramenta de posts do app e escolha um modelo que combine com o tema.",
        detalhe: "São 52 modelos prontos. Troque os campos entre colchetes pelos dados do seu negócio.",
      },
      {
        texto: "Ajuste o texto para falar do seu serviço e da sua cidade de forma natural.",
        detalhe: "Exemplo: Fazemos alinhamento e balanceamento no Centro de Londrina, com hora marcada.",
      },
      {
        texto: "Escolha uma foto real e recente que tenha a ver com o assunto.",
        detalhe: "Pode ser uma das fotos que sobraram do dia 5.",
      },
      {
        texto: "No seu perfil, procure por Adicionar novidade ou Adicionar atualização e cole o texto.",
      },
      {
        texto: "Adicione um botão, como Ligar agora ou Saiba mais, e publique.",
      },
      {
        texto: "Volte em algumas horas para conferir se o post foi aprovado.",
        detalhe: "Se for recusado, revise o texto, tire telefone, links ou palavras em letra maiúscula e tente de novo.",
      },
    ],
    ferramenta: "posts",
    links: [PERFIL],
    cuidado:
      "Não coloque o número de telefone no texto do post, porque o Google costuma recusar. Use o botão de contato, que leva a pessoa direto até você.",
  },
];
