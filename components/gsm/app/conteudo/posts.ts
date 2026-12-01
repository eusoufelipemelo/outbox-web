import type { ModeloPost } from "./tipos";

/**
 * 52 modelos de novidade (post) para o Perfil da Empresa no Google, um por semana do ano.
 * Semana 1 = começo de janeiro. Cada texto tem até 750 caracteres (limite do Google).
 */
export const POSTS: ModeloPost[] = [
  {
    semana: 1,
    tema: "Prazer, somos o [seu negócio]",
    objetivo: "Apresentar o negócio a quem acabou de encontrar o perfil no Google.",
    texto:
      "O [seu negócio] é [o que você faz, em uma frase] em [seu bairro], [sua cidade]. Atendemos [para quem: famílias, empresas, motoristas...] desde [ano], com [seu serviço principal] e [segundo serviço].\n\nAqui você encontra [diferencial real: atendimento sem pressa, produção própria, orçamento na hora]. Começamos o ano com a mesma vontade de sempre: fazer bem feito e receber bem quem chega.\n\nSe é a sua primeira vez por aqui, venha nos conhecer ou mande sua dúvida pelo botão abaixo.",
    foto: "Fachada do negócio de dia, com o nome visível e a porta aberta.",
    botao: "Saiba mais",
  },
  {
    semana: 2,
    tema: "Horário de janeiro",
    objetivo: "Avisar o horário do mês de férias e evitar que o cliente encontre a porta fechada.",
    texto:
      "Em janeiro, o [seu negócio] em [sua cidade] funciona [dias e horários]. [Se houver mudança: nos dias X e Y estaremos fechados para férias da equipe.]\n\nO horário também está atualizado aqui no Perfil, então antes de sair de casa vale dar uma conferida. Se preferir, chame pelo botão que confirmamos para você.\n\nBom começo de ano e até breve.",
    foto: "Alguém da equipe abrindo a porta pela manhã, com a rua ao fundo.",
    botao: "Ligar agora",
  },
  {
    semana: 3,
    tema: "Como chegar até nós",
    objetivo: "Facilitar a primeira visita com pontos de referência e opções de transporte.",
    texto:
      "Para chegar ao [seu negócio], em [seu bairro], [sua cidade]: ficamos na [rua], perto de [ponto de referência conhecido]. [Estacionamento: tem vaga na rua, estacionamento conveniado ou bicicletário.]\n\nSe vier de ônibus, a parada mais próxima é [nome da parada ou linha]. Pelo celular, é só tocar em “Rotas” aqui no Perfil que o mapa leva até a porta.\n\nQualquer dúvida no caminho, fale com a gente pelo botão.",
    foto: "Vista da rua mostrando a fachada e um ponto de referência próximo.",
    botao: "Ligar agora",
  },
  {
    semana: 4,
    tema: "Volta às aulas",
    objetivo: "Mostrar como o negócio acompanha a mudança de rotina das famílias no começo do ano letivo.",
    texto:
      "A volta às aulas em [sua cidade] muda a rotina de muita família, e o [seu negócio] se organiza para acompanhar. Nesta época, [como você ajuda: abrimos mais cedo, temos horários depois das 18h, separamos [produto] para a lancheira, fazemos [seu serviço] com agendamento rápido].\n\nUma dica para essa fase: [dica prática do seu ramo, ex.: marcar o horário com antecedência, conferir tudo antes da primeira semana].\n\nPara reservar seu horário ou tirar uma dúvida, use o botão abaixo.",
    foto: "Balcão ou bancada arrumada com produtos ou ferramentas que combinam com a rotina de começo de ano.",
    botao: "Reservar",
  },
  {
    semana: 5,
    tema: "Serviço em destaque",
    objetivo: "Explicar em detalhe o serviço que mais traz clientes.",
    texto:
      "[Seu serviço] em [sua cidade] é um dos trabalhos que mais fazemos no [seu negócio]. Funciona assim: [explique em uma ou duas frases o que está incluído].\n\nÉ indicado para quem [situação do cliente: está com tal problema, quer tal resultado, precisa de tal coisa]. O tempo médio é de [prazo], e você sai sabendo exatamente o que foi feito.\n\nQuer saber se é o caso para você? Toque no botão e conte o que precisa.",
    foto: "Você ou alguém da equipe fazendo esse serviço, com as mãos e as ferramentas à vista.",
    botao: "Saiba mais",
  },
  {
    semana: 6,
    tema: "Formas de pagamento",
    objetivo: "Tirar a dúvida de pagamento antes que ela vire motivo para o cliente desistir.",
    texto:
      "No [seu negócio], em [seu bairro], [sua cidade], você pode pagar [seu serviço ou produto] com [Pix, cartão de débito, crédito, dinheiro]. [No crédito, parcelamos em até X vezes. Para empresas, emitimos nota fiscal.]\n\nSe tiver dúvida sobre a forma de pagamento antes de fechar, pergunte sem cerimônia: preferimos explicar tudo antes do que deixar surpresa no fim.\n\nPara mais informações, toque no botão abaixo.",
    foto: "Balcão de atendimento organizado, com a maquininha de cartão à vista.",
    botao: "Saiba mais",
  },
  {
    semana: 7,
    tema: "Horário de Carnaval",
    objetivo: "Avisar o funcionamento no feriado e lembrar quem quer resolver algo antes da folia.",
    texto:
      "Carnaval em [sua cidade]: o [seu negócio] funciona [horário do feriado] e volta ao horário normal na [quarta-feira de cinzas, a partir de que hora].\n\nSe você vai viajar ou aproveitar a folia, [dica do seu ramo: deixe [seu serviço] agendado para a semana seguinte, ou passe aqui antes para garantir [produto]].\n\nO horário especial também está atualizado no Perfil. Bom descanso e boa folia para quem vai.",
    foto: "A equipe reunida na frente do negócio, em clima leve, com alguma decoração simples da época se houver.",
    botao: "Saiba mais",
  },
  {
    semana: 8,
    tema: "Bastidores do seu dia",
    objetivo: "Mostrar o cuidado que acontece antes do cliente chegar.",
    texto:
      "Antes de abrir as portas do [seu negócio] em [sua cidade], tem uma parte do [seu serviço] que pouca gente vê: [descreva a rotina: a massa que começa às 4h, a separação das peças, a esterilização dos instrumentos, a conferência da agenda].\n\nA gente mostra porque é isso que garante [resultado para o cliente: pão fresquinho, serviço sem atraso, atendimento seguro]. Não tem segredo, tem cuidado todo dia.\n\nFicou curioso sobre algum detalhe? Pergunte pelo botão que a gente responde.",
    foto: "Foto espontânea da preparação antes de abrir: bancada, ferramentas ou equipe em ação.",
    botao: "Saiba mais",
  },
  {
    semana: 9,
    tema: "A pergunta que mais ouvimos",
    objetivo: "Responder a dúvida mais comum dos clientes de forma direta.",
    texto:
      "“[Pergunta que você mais ouve, ex.: quanto tempo demora?]” é a pergunta que mais recebemos sobre [seu serviço] no [seu negócio], em [sua cidade]. A resposta curta: [resposta direta].\n\nA resposta completa: [explique o que faz variar, ex.: depende do tamanho, do material, da agenda da semana]. Por isso, antes de [fechar o serviço ou fazer o pedido], sempre explicamos o que esperar.\n\nTem outra dúvida? Mande pelo botão, ela pode virar o próximo post.",
    foto: "Você no balcão ou no local de trabalho, olhando para a câmera, como quem conversa com o cliente.",
    botao: "Saiba mais",
  },
  {
    semana: 10,
    tema: "Quem atende você",
    objetivo: "Apresentar uma pessoa da equipe e dar rosto ao negócio.",
    texto:
      "Quem cuida do seu [seu serviço] no [seu negócio], em [seu bairro], [sua cidade], é uma equipe pequena e de confiança. Hoje apresentamos [nome do colaborador], que cuida de [função] há [tempo].\n\n[Uma frase sobre a pessoa: o que ela mais gosta no trabalho, ou o que os clientes costumam comentar sobre ela.] É gente assim que faz o trabalho sair do jeito certo.\n\nDa próxima vez que vier, diga um oi. E se quiser marcar um horário, toque no botão.",
    foto: "Retrato natural da pessoa no posto de trabalho, com a autorização dela.",
    botao: "Reservar",
  },
  {
    semana: 11,
    tema: "Antes e depois",
    objetivo: "Mostrar um resultado real, com honestidade sobre o que varia de caso para caso.",
    texto:
      "Um antes e depois de [seu serviço] feito aqui no [seu negócio], em [sua cidade]. [Descreva o ponto de partida: como estava, qual era o problema.]\n\nO que fizemos: [etapas em poucas palavras]. Levou [prazo], e o resultado está na foto, sem filtro e com autorização do cliente.\n\nCada caso é um caso, então o resultado pode variar. Se quiser uma avaliação do seu, fale com a gente pelo botão.",
    foto: "Montagem lado a lado, antes e depois, do mesmo ângulo e com a mesma luz, sem filtro e sem texto por cima.",
    botao: "Saiba mais",
  },
  {
    semana: 12,
    tema: "Dica de quem entende",
    objetivo: "Ensinar algo útil que o cliente pode fazer sozinho.",
    texto:
      "Uma dica de quem trabalha com [seu serviço] em [sua cidade] todos os dias: [dica prática, ex.: guardar o pão em saco de pano, calibrar os pneus com eles frios, secar o cabelo antes de prender].\n\nParece simples, mas faz diferença em [benefício: durabilidade, economia, conforto]. A gente prefere que você saiba disso antes de precisar de nós.\n\nQuer mais dicas assim ou ficou com dúvida? Chame pelo botão.",
    foto: "Close das mãos mostrando a dica sendo feita na prática.",
    botao: "Saiba mais",
  },
  {
    semana: 13,
    tema: "Mito ou verdade",
    objetivo: "Desfazer uma crença comum sobre o seu ramo e mostrar conhecimento.",
    texto:
      "Mito ou verdade: “[frase que muita gente acredita sobre o seu ramo]”? No [seu negócio], que faz [seu serviço] em [sua cidade], ouvimos isso toda semana. A resposta: [mito ou verdade], e o motivo é simples: [explicação em uma ou duas frases].\n\n[Segundo mito, se quiser: “...”. Também é mito, porque...]\n\nSe ficou alguma dúvida, pergunte pelo botão. Explicar faz parte do nosso trabalho.",
    foto: "Detalhe do seu trabalho ligado ao mito: o produto, a ferramenta ou uma etapa do serviço.",
    botao: "Saiba mais",
  },
  {
    semana: 14,
    tema: "Páscoa",
    objetivo: "Divulgar encomendas, horário ou algo especial para a data.",
    texto:
      "Páscoa chegando, e o [seu negócio] em [sua cidade] já se preparou: [o que você tem para a data: encomendas de [produto], horário especial, [seu serviço] para quem vai receber a família].\n\n[Se houver encomenda: os pedidos vão até [data], para que tudo fique pronto com calma.] No feriado, funcionamos [horário da Sexta-feira Santa e do domingo].\n\nPara reservar ou encomendar, toque no botão.",
    foto: "Produto ou ambiente da época, fotografado com luz natural e sem montagem.",
    botao: "Reservar",
  },
  {
    semana: 15,
    tema: "Palavra de cliente",
    objetivo: "Compartilhar um depoimento real, com autorização, e convidar outros a contar a experiência.",
    texto:
      "“[Trecho curto do que o cliente disse]”, contou [nome do cliente], que [o que fez com você: encomendou o bolo do aniversário, fez o tratamento, trouxe o carro para revisão] aqui no [seu negócio], em [sua cidade].\n\nCompartilhamos com a autorização dele porque é esse tipo de retorno que mostra se estamos no caminho certo. Obrigado pela confiança, [nome do cliente].\n\nSe você também já foi atendido por nós, sua opinião aqui no Google ajuda outras pessoas a decidir.",
    foto: "O cliente com o produto ou no local do serviço, com autorização. Se não tiver, o trabalho entregue.",
    botao: "Saiba mais",
  },
  {
    semana: 16,
    tema: "Como funciona, passo a passo",
    objetivo: "Mostrar o caminho do primeiro contato até a entrega e tirar a insegurança de quem nunca contratou.",
    texto:
      "Como funciona [seu serviço] no [seu negócio], em [sua cidade], do primeiro contato até a entrega:\n\n1. [Você conta o que precisa]\n2. [Avaliamos e passamos o orçamento]\n3. [Fazemos o serviço]\n4. [Entregamos e explicamos os cuidados]\n\nSaber o caminho deixa tudo mais tranquilo para os dois lados. Para começar pelo passo 1, use o botão abaixo.",
    foto: "Uma etapa do processo em andamento, de preferência a mais visual.",
    botao: "Saiba mais",
  },
  {
    semana: 17,
    tema: "Cuidados depois do serviço",
    objetivo: "Ajudar o cliente a fazer o resultado durar e lembrar quando voltar.",
    texto:
      "Para o [seu serviço ou produto] feito no [seu negócio], em [sua cidade], durar mais, bastam três cuidados: [cuidado 1], [cuidado 2] e [cuidado 3].\n\nE fique de olho em um sinal: se [sinal de problema], é hora de voltar para uma revisão. Atendemos em [seu bairro] e região.\n\nFicou com dúvida sobre o cuidado certo para o seu caso? Fale com a gente pelo botão.",
    foto: "O produto ou o resultado do serviço em uso, no dia a dia do cliente ou na bancada.",
    botao: "Saiba mais",
  },
  {
    semana: 18,
    tema: "Novidade na casa",
    objetivo: "Anunciar um serviço, produto ou horário novo.",
    texto:
      "Novidade no [seu negócio], em [sua cidade]: agora temos [novo serviço, produto ou horário]. Ele chegou porque [motivo real: muitos clientes pediram, ampliamos a equipe, trocamos o equipamento].\n\nNa prática, isso significa [benefício para o cliente, em uma frase]. [Detalhe útil: preço a partir de, dias disponíveis, como pedir.]\n\nQuer saber mais ou experimentar? Toque no botão.",
    foto: "A novidade em primeiro plano, no ambiente do negócio, com luz natural.",
    botao: "Saiba mais",
  },
  {
    semana: 19,
    tema: "Dia das Mães",
    objetivo: "Sugerir presentes ou serviços para a data e organizar as encomendas com antecedência.",
    texto:
      "Dia das Mães no [seu negócio], em [sua cidade]: [o que você preparou: sugestões de presente em [produto], vale-[seu serviço] para presentear, horário estendido no sábado].\n\nUma ideia que costuma agradar é [sugestão concreta e honesta]. Se for encomenda, peça até [data] para a gente fazer com calma.\n\nPara todas as mães, e para quem cuida como mãe, um abraço da equipe. Para reservar ou encomendar, use o botão.",
    foto: "Produto embalado para presente ou ambiente preparado para a data, com luz natural.",
    botao: "Reservar",
  },
  {
    semana: 20,
    tema: "Como agendar ou pedir",
    objetivo: "Explicar o jeito mais fácil de marcar horário ou receber em casa.",
    texto:
      "Agendar [seu serviço] no [seu negócio], em [sua cidade], é simples: [como funciona: pelo botão abaixo, pelo WhatsApp do Perfil ou no balcão]. Você escolhe o dia e o horário e recebe a confirmação.\n\n[Se fizer entrega: entregamos em [bairros ou raio], de [dias e horários], com taxa de [valor].]\n\nAgendar evita espera e garante que a gente prepare tudo para você. Toque no botão e escolha o seu horário.",
    foto: "Agenda, tela de pedidos ou entregador saindo com a encomenda, sem dados de clientes visíveis.",
    botao: "Reservar",
  },
  {
    semana: 21,
    tema: "Nossa história",
    objetivo: "Contar como o negócio começou e criar laço com a comunidade.",
    texto:
      "O [seu negócio] nasceu em [ano], em [seu bairro], [sua cidade], quando [nome do fundador ou “a gente”] decidiu [como começou: transformar a garagem em oficina, abrir a primeira cadeira do salão].\n\nDe lá para cá, [o que mudou: mudamos de endereço, a família entrou no negócio, ampliamos os serviços], mas [o que continua igual: o jeito de atender, a receita da casa].\n\nObrigado a quem faz parte dessa história. Se ainda não nos conhece, venha nos visitar.",
    foto: "Uma foto antiga do começo do negócio ou o fundador no lugar onde tudo começou.",
    botao: "Saiba mais",
  },
  {
    semana: 22,
    tema: "Bairros que atendemos",
    objetivo: "Deixar claro onde você atende, o que ajuda quem procura por bairro e cidade.",
    texto:
      "Sim, o [seu negócio] atende [seu bairro] e também [bairro vizinho], [bairro vizinho] e [cidade vizinha], com [seu serviço]. [Se atende a domicílio: vamos até você em [região], com agendamento prévio.]\n\nPara quem vem até nós, ficamos a [tempo] do centro de [sua cidade], [com estacionamento ou perto de tal ponto].\n\nNão encontrou o seu bairro na lista? Pergunte pelo botão, muitas vezes dá para combinar.",
    foto: "Você ou a equipe a caminho de um atendimento, ou a fachada vista de longe com a rua.",
    botao: "Saiba mais",
  },
  {
    semana: 23,
    tema: "O mais pedido",
    objetivo: "Destacar o produto ou serviço campeão da casa e o motivo de ele agradar.",
    texto:
      "O mais pedido do [seu negócio] em [sua cidade] é [produto ou serviço]. E não é por acaso: [o que faz ele ser especial: receita própria, técnica, material, garantia].\n\nQuem experimenta costuma [reação real dos clientes]. Ele sai por [preço ou “a partir de”] e fica pronto em [prazo].\n\nAinda não experimentou? Peça pelo botão.",
    foto: "O produto ou serviço campeão bem de perto, com luz natural e fundo limpo.",
    botao: "Pedir on-line",
  },
  {
    semana: 24,
    tema: "Dia dos Namorados",
    objetivo: "Sugerir presentes ou experiências para o 12 de junho.",
    texto:
      "Dia dos Namorados em [sua cidade]: no [seu negócio] tem [o que você oferece: [produto] para presentear, cesta de café da manhã, horário para o casal, vale-[seu serviço]].\n\nPara quem gosta de presente prático, [sugestão]. Para quem prefere uma experiência, [outra sugestão]. Encomendas e reservas até [data].\n\nToque no botão para garantir o seu.",
    foto: "Produto ou ambiente preparado para dois, com luz natural e sem montagem.",
    botao: "Reservar",
  },
  {
    semana: 25,
    tema: "Festa junina",
    objetivo: "Entrar no clima da época; se o seu ramo não tem nada junino, mostre a decoração e a equipe.",
    texto:
      "Festa junina chegando, e o [seu negócio] em [sua cidade] entrou no clima: [o que muda: produtos típicos da época, decoração, atendimento para festas de escola e empresa, horário especial].\n\n[Se fizer encomenda: atendemos pedidos para arraiá de escola, condomínio e empresa, com [prazo] de antecedência.]\n\nQuer encomendar ou saber o que tem? Toque no botão.",
    foto: "Balcão ou equipe com decoração junina simples, ou os produtos típicos da época.",
    botao: "Saiba mais",
  },
  {
    semana: 26,
    tema: "De onde vem o que usamos",
    objetivo: "Mostrar a origem dos materiais ou ingredientes e reforçar a confiança na qualidade.",
    texto:
      "No [seu negócio], em [sua cidade], o [material, peça ou ingrediente principal] do [seu serviço] vem de [origem: fornecedores da região, marca tal, produção própria]. Escolhemos assim porque [motivo ligado à qualidade ou ao cliente].\n\n[Detalhe: conferimos cada lote, trabalhamos só com peças originais ou com garantia, usamos produtos registrados.]\n\nSe quiser saber mais sobre o material usado no seu pedido, é só perguntar pelo botão.",
    foto: "O material ou ingrediente chegando, sendo conferido ou separado na bancada.",
    botao: "Saiba mais",
  },
  {
    semana: 27,
    tema: "Obrigado pelo primeiro semestre",
    objetivo: "Agradecer, contar o que melhorou e abrir espaço para sugestões.",
    texto:
      "Metade do ano passou, e a equipe do [seu negócio], [seu serviço] em [sua cidade], quer agradecer a cada cliente que passou por aqui. Neste semestre, [algo concreto e verdadeiro: reformamos o espaço, lançamos [novidade], ampliamos o horário].\n\nPara o segundo semestre, estamos trabalhando em [o que você planeja, sem prometer o que não tem certeza].\n\nSe você tem uma sugestão do que podemos melhorar, mande pelo botão. Lemos todas.",
    foto: "A equipe reunida no espaço de trabalho, foto espontânea.",
    botao: "Saiba mais",
  },
  {
    semana: 28,
    tema: "Férias de julho",
    objetivo: "Informar o horário das férias escolares e sugerir o que fazer no período.",
    texto:
      "Nas férias de julho, o [seu negócio] em [sua cidade] funciona [horário]. [Se mudar algo: de [data] a [data], horário reduzido, ou fechado para férias da equipe.]\n\nPara quem está com as crianças em casa ou recebendo visita, [sugestão ligada ao seu ramo]. E se você aproveita a folga para resolver pendências, é uma boa hora para [seu serviço].\n\nConfira o horário no Perfil ou chame pelo botão.",
    foto: "O espaço pronto para receber, com luz da manhã, sem pessoas posando.",
    botao: "Ligar agora",
  },
  {
    semana: 29,
    tema: "Sinais de que está na hora",
    objetivo: "Ajudar o cliente a reconhecer quando precisa do seu serviço.",
    texto:
      "Está na hora de [seu serviço]? No [seu negócio], em [sua cidade], estes são os sinais que mais vemos: [sinal 1], [sinal 2] e [sinal 3].\n\nSe você notou um deles, não precisa se preocupar, mas também não vale deixar para depois: quanto antes, mais simples costuma ser resolver.\n\nQuer uma opinião sobre o seu caso? Chame pelo botão.",
    foto: "Close de um desses sinais na prática: a peça gasta, o detalhe que precisa de cuidado.",
    botao: "Saiba mais",
  },
  {
    semana: 30,
    tema: "Equipe sempre aprendendo",
    objetivo: "Mostrar um curso, treinamento ou atualização recente da equipe.",
    texto:
      "A equipe do [seu negócio], em [sua cidade], fez [curso, treinamento ou atualização] sobre [tema ligado ao seu serviço]. [Quem participou e onde, se quiser contar.]\n\nNa prática, isso muda [o que melhora para o cliente: uma técnica nova, um cuidado a mais, mais agilidade em tal etapa]. Estudar faz parte do trabalho, mesmo para quem faz [seu serviço] há anos.\n\nQuer saber como isso pode ajudar no seu caso? Pergunte pelo botão.",
    foto: "A equipe no curso ou aplicando a técnica nova, com o certificado em segundo plano se houver.",
    botao: "Saiba mais",
  },
  {
    semana: 31,
    tema: "Trabalho entregue da semana",
    objetivo: "Mostrar um caso real recente, contando o pedido e o desafio.",
    texto:
      "Trabalho entregue esta semana no [seu negócio], em [sua cidade]: [o que foi feito, em uma frase]. O cliente queria [o que ele pediu], e o desafio foi [dificuldade do caso].\n\nA solução foi [como vocês resolveram, em poucas palavras]. Mostramos com a autorização dele, porque cada trabalho entregue também ensina a gente.\n\nTem um pedido parecido? Conte pelo botão.",
    foto: "O trabalho pronto, no momento da entrega, com autorização do cliente.",
    botao: "Saiba mais",
  },
  {
    semana: 32,
    tema: "Dia dos Pais",
    objetivo: "Sugerir presentes ou serviços para a data e organizar as encomendas.",
    texto:
      "Dia dos Pais no [seu negócio], em [sua cidade]: [o que você preparou: sugestões de presente em [produto], vale-[seu serviço], atendimento especial no fim de semana].\n\nPara o pai que [perfil: gosta de cozinhar, vive no carro, não abre mão de estar arrumado], uma boa ideia é [sugestão]. Encomendas até [data].\n\nUm abraço a todos os pais e a quem faz esse papel. Para reservar ou encomendar, toque no botão.",
    foto: "Produto embalado para presente ou o serviço sendo feito, com luz natural.",
    botao: "Reservar",
  },
  {
    semana: 33,
    tema: "Quanto custa",
    objetivo: "Falar de preço com transparência e explicar o que faz o valor mudar.",
    texto:
      "Quanto custa [seu serviço] em [sua cidade]? No [seu negócio], o valor começa em [preço a partir de] e muda conforme [o que faz variar: tamanho, material, urgência].\n\nPreferimos passar o orçamento antes de começar, com tudo explicado, para não haver surpresa no fim. O orçamento é [gratuito, feito na hora, enviado em até X horas].\n\nPara pedir o seu, toque no botão e conte o que precisa.",
    foto: "Você explicando um orçamento ao cliente no balcão, sem valores ou dados pessoais legíveis.",
    botao: "Saiba mais",
  },
  {
    semana: 34,
    tema: "Mais um mito desfeito",
    objetivo: "Responder outra crença comum, com calma e sem julgar o cliente.",
    texto:
      "Muita gente em [sua cidade] acha que [crença comum sobre o seu serviço]. Não é bem assim: [explicação simples e direta].\n\nNo [seu negócio], a gente vê isso acontecer quando [situação real do dia a dia]. O que funciona de verdade é [orientação correta, em uma frase].\n\nTem algum “ouvi dizer” sobre [seu serviço] que você quer tirar a limpo? Mande pelo botão.",
    foto: "Você mostrando, com as mãos, o jeito certo de fazer.",
    botao: "Saiba mais",
  },
  {
    semana: 35,
    tema: "Primeira vez aqui",
    objetivo: "Contar o que acontece na primeira visita para quem ainda tem receio de ir.",
    texto:
      "Primeira vez no [seu negócio], em [sua cidade]? Quando você chega para [seu serviço], [o que acontece: é recebido no balcão, preenche uma ficha rápida, conversa com o profissional antes de começar].\n\nSe puder, traga [o que trazer: documento, exames, a peça, uma foto de referência]. O atendimento leva em média [tempo].\n\nFicou alguma dúvida antes de vir? Pergunte pelo botão.",
    foto: "A recepção ou o balcão pronto para receber, visto de quem entra pela porta.",
    botao: "Reservar",
  },
  {
    semana: 36,
    tema: "Cliente de longa data",
    objetivo: "Homenagear um cliente fiel, com autorização, e mostrar relacionamento.",
    texto:
      "[Nome do cliente] é cliente do [seu negócio], em [sua cidade], há [tempo]. Começou com [primeiro serviço ou produto] e hoje [como é a relação: traz a família, indica os vizinhos, já tem o horário de sempre].\n\nPerguntamos o que faz ele voltar, e a resposta foi: “[frase curta do cliente]”. Compartilhamos com a autorização dele, e com muito carinho.\n\nObrigado, [nome do cliente], e obrigado a todos que confiam na gente há tanto tempo.",
    foto: "O cliente no negócio, à vontade, com autorização. Pode ser apertando a mão de quem atende.",
    botao: "Saiba mais",
  },
  {
    semana: 37,
    tema: "Dia do Cliente (15 de setembro)",
    objetivo: "Agradecer aos clientes na data e, se quiser, anunciar uma condição válida para todos.",
    texto:
      "15 de setembro é o Dia do Cliente, e no [seu negócio], em [sua cidade], a data é para agradecer a quem escolhe a gente para [seu serviço].\n\n[Se fizer algo: nesta semana, [cortesia ou condição especial, com regras claras e válida para todos os clientes].]\n\nCada pessoa que entra pela nossa porta é o motivo de o [seu negócio] existir. Obrigado pela confiança e até a próxima visita.",
    foto: "A equipe sorrindo no balcão ou na entrada, pronta para receber.",
    botao: "Saiba mais",
  },
  {
    semana: 38,
    tema: "Chegou a primavera",
    objetivo: "Usar a mudança de estação para dar uma dica ou mostrar o que muda no seu serviço.",
    texto:
      "Com a chegada da primavera em [sua cidade], [o que muda no seu ramo: aumenta a procura por tal serviço, muda o cardápio, é hora de tal cuidado].\n\nNo [seu negócio], [o que você faz nessa época: novos produtos da estação, revisão recomendada, horários ampliados]. Uma dica para aproveitar a estação: [dica prática].\n\nQuer se preparar para os dias mais quentes? Fale com a gente pelo botão.",
    foto: "O espaço com luz natural e alguma planta ou flor, ou o produto da estação.",
    botao: "Saiba mais",
  },
  {
    semana: 39,
    tema: "Estrutura para você",
    objetivo: "Mostrar as comodidades do espaço que ajudam o cliente a decidir.",
    texto:
      "O [seu negócio], em [seu bairro], [sua cidade], tem [comodidades: estacionamento, acesso para cadeira de rodas, Wi-Fi, espaço para crianças, sala de espera climatizada].\n\nPensamos nisso para que [seu serviço] seja tranquilo do começo ao fim, inclusive para quem vem com [criança, pessoa idosa, pressa].\n\nEssas informações também estão nos atributos do Perfil. Se precisar de algo específico, avise pelo botão antes de vir.",
    foto: "A comodidade mais útil em destaque: a rampa, a vaga, a área de espera.",
    botao: "Saiba mais",
  },
  {
    semana: 40,
    tema: "Melhoria no espaço",
    objetivo: "Mostrar uma reforma, equipamento novo ou melhoria feita pensando no cliente.",
    texto:
      "Tem coisa nova no [seu negócio], em [sua cidade]: [a melhoria: trocamos o equipamento de tal serviço, reformamos a recepção, ampliamos a cozinha].\n\nFizemos isso para [benefício real para o cliente: atender mais rápido, mais conforto na espera, mais capacidade nos dias cheios]. [Se mudou algo no atendimento, explique aqui.]\n\nVenha conhecer de perto. Se quiser marcar um horário, use o botão.",
    foto: "A melhoria em uso, com alguém da equipe trabalhando nela.",
    botao: "Reservar",
  },
  {
    semana: 41,
    tema: "Dia das Crianças",
    objetivo: "Sugerir presentes ou mostrar como o negócio recebe bem as crianças.",
    texto:
      "Dia das Crianças em [sua cidade]: no [seu negócio] tem [o que você oferece: [produto] para presentear, atendimento pensado para os pequenos, um cantinho para eles esperarem].\n\n[Se fizer encomenda: pedidos até [data].] [Se atende crianças: para a primeira vez, uma dica é [como preparar a criança para o seu serviço].]\n\nPara reservar ou saber mais, toque no botão.",
    foto: "O produto infantil ou o espaço preparado para crianças, sem rosto de criança sem autorização dos pais.",
    botao: "Reservar",
  },
  {
    semana: 42,
    tema: "O erro mais comum",
    objetivo: "Alertar sobre um erro frequente e mostrar como evitar.",
    texto:
      "O erro mais comum que vemos com [seu serviço ou produto] aqui em [sua cidade] é [o erro, em uma frase]. Acontece porque [motivo: parece economia, ninguém avisa, a embalagem não explica].\n\nO resultado costuma ser [consequência]. Para evitar, [orientação simples]. No [seu negócio], sempre explicamos isso na hora da entrega.\n\nJá passou por isso? Conte pelo botão que a gente ajuda a resolver.",
    foto: "O jeito certo e o jeito errado lado a lado, sem texto por cima.",
    botao: "Saiba mais",
  },
  {
    semana: 43,
    tema: "Limpeza e organização",
    objetivo: "Mostrar os cuidados de higiene, segurança ou organização que o cliente não vê.",
    texto:
      "No [seu negócio], em [sua cidade], [o cuidado de higiene ou segurança: os instrumentos são esterilizados a cada atendimento, a cozinha é limpa ao fim de cada turno, as peças trocadas são devolvidas ao cliente].\n\nA gente faz isso porque [seu serviço] bem feito começa por um ambiente cuidado. Se quiser ver de perto como funciona, é só pedir na sua visita.\n\nDúvidas? Pergunte pelo botão.",
    foto: "O espaço limpo e organizado, ou a etapa de limpeza acontecendo.",
    botao: "Saiba mais",
  },
  {
    semana: 44,
    tema: "Como escolher bem",
    objetivo: "Orientar o cliente a escolher um bom profissional ou produto, mesmo que não seja você.",
    texto:
      "Na hora de escolher [seu serviço ou produto] em [sua cidade], vale observar três pontos: [ponto 1, ex.: se explicam o orçamento], [ponto 2, ex.: se dão garantia por escrito] e [ponto 3, ex.: o que os clientes contam nas avaliações].\n\nNo [seu negócio], tentamos cumprir esses três todos os dias, mas a dica vale para qualquer lugar: escolha quem responde suas perguntas com clareza.\n\nQuer tirar uma dúvida antes de decidir? Use o botão.",
    foto: "Você conversando com um cliente, explicando algo com calma.",
    botao: "Saiba mais",
  },
  {
    semana: 45,
    tema: "Nosso bairro",
    objetivo: "Valorizar o bairro e os vizinhos, mostrando que o negócio faz parte da comunidade.",
    texto:
      "O [seu negócio] tem orgulho de fazer [seu serviço] em [seu bairro], [sua cidade]. Aqui perto, a gente gosta de indicar [negócio vizinho ou parceiro], [o que ele faz], e [outro lugar do bairro].\n\nUm bairro forte é feito de gente que se conhece e se indica. [Se tiver parceria: quem vem de [parceiro] tem [condição], e vice-versa.]\n\nPassando por aqui, entre para dar um oi.",
    foto: "A rua do negócio com movimento, ou você com o vizinho parceiro, com autorização.",
    botao: "Saiba mais",
  },
  {
    semana: 46,
    tema: "Obrigado pelas avaliações",
    objetivo: "Agradecer quem avaliou e convidar outros clientes a contar a experiência, sem oferecer nada em troca.",
    texto:
      "Obrigado a cada cliente que contou aqui no Google como foi o [seu serviço] no [seu negócio], em [sua cidade]. Lemos e respondemos todas as avaliações, inclusive as que apontam o que melhorar.\n\nUma delas dizia: “[trecho curto de uma avaliação real]”. É esse retorno que guia o nosso trabalho.\n\nSe você já foi atendido por nós e ainda não avaliou, sua opinião sincera ajuda outras pessoas a decidir.",
    foto: "A equipe no balcão, ou o trabalho que foi elogiado na avaliação citada.",
    botao: "Saiba mais",
  },
  {
    semana: 47,
    tema: "Black Friday sem pegadinha",
    objetivo: "Divulgar uma condição real para a Black Friday, com regras e prazo claros.",
    texto:
      "Black Friday no [seu negócio], em [sua cidade], sem pegadinha: [condição real: X% de desconto em [produto], frete grátis, [seu serviço] com condição especial], de [data] a [data].\n\nO desconto vale sobre o preço que praticamos nas últimas semanas. [Regras: válido enquanto durar o estoque, não acumula com outras condições, parcelamento em até X vezes.]\n\nPara aproveitar, toque no botão ou passe aqui.",
    foto: "Os produtos ou o serviço da condição, bem iluminados, sem selo de desconto por cima.",
    botao: "Comprar",
  },
  {
    semana: 48,
    tema: "Agenda de dezembro",
    objetivo: "Avisar que a agenda de fim de ano enche e organizar encomendas e horários com antecedência.",
    texto:
      "Dezembro é o mês mais cheio do [seu negócio] em [sua cidade], e a agenda de [seu serviço] para as festas já está aberta. [Encomendas de [produto] até [data], ou horários disponíveis até [data].]\n\nPara não ficar sem, a dica é reservar agora e, se precisar, ajustar depois. A gente prefere organizar com calma a correr no fim.\n\nToque no botão e garanta o seu.",
    foto: "A agenda ou a bancada cheia de pedidos em produção, sem nomes de clientes à vista.",
    botao: "Reservar",
  },
  {
    semana: 49,
    tema: "Sugestões de presente",
    objetivo: "Ajudar quem ainda não sabe o que dar de Natal.",
    texto:
      "Procurando presente de Natal em [sua cidade]? No [seu negócio], separamos algumas ideias: [presente 1, faixa de preço], [presente 2, faixa de preço] e [vale-[seu serviço], para quem prefere dar uma experiência].\n\n[Se embala para presente ou entrega: embalamos sem custo e entregamos em [região].]\n\nQuer ajuda para escolher? Conte para quem é e a gente sugere pelo botão.",
    foto: "Os presentes sugeridos arrumados juntos, com luz natural e sem montagem.",
    botao: "Comprar",
  },
  {
    semana: 50,
    tema: "Horário das festas",
    objetivo: "Informar o funcionamento nos dias de Natal e Ano Novo.",
    texto:
      "Horário do [seu negócio] em [sua cidade] nas festas:\n\n24/12: [horário]\n25/12: [fechado ou horário]\n31/12: [horário]\n1/1: [fechado ou horário]\n\nNos outros dias, funcionamos normalmente [horário de sempre]. O horário especial também está atualizado aqui no Perfil. Qualquer dúvida, chame pelo botão.",
    foto: "A fachada com a decoração de fim de ano, de dia.",
    botao: "Ligar agora",
  },
  {
    semana: 51,
    tema: "Feliz Natal",
    objetivo: "Desejar boas festas de forma pessoal, sem vender nada.",
    texto:
      "A equipe do [seu negócio], de [seu bairro], [sua cidade], deseja a você e à sua família um Natal tranquilo e cheio de bons encontros.\n\nEste ano, foi um prazer [o que vocês fizeram juntos: preparar as mesas de tantas famílias, cuidar de tantos sorrisos, colocar tantos carros de volta na estrada]. Obrigado por confiar o seu [seu serviço] a nós.\n\nBoas festas, e nos vemos em breve.",
    foto: "A equipe reunida, de preferência em foto espontânea, no espaço de trabalho.",
    botao: "Saiba mais",
  },
  {
    semana: 52,
    tema: "Obrigado por este ano",
    objetivo: "Fechar o ano com um balanço sincero e preparar o começo do próximo.",
    texto:
      "Fim de ano no [seu negócio], [seu serviço] em [sua cidade]: hora de agradecer. Este ano, [conquistas reais: chegamos a tal marca, reformamos o espaço, recebemos tantas famílias novas, a equipe cresceu].\n\nPara o próximo ano, a ideia é [plano simples e verdadeiro]. Voltamos ao horário normal em [data].\n\nObrigado por cada visita, indicação e avaliação. Feliz Ano Novo.",
    foto: "Uma foto que resuma o ano: a equipe, a fachada ou o trabalho de que vocês mais se orgulham.",
    botao: "Saiba mais",
  },
];
