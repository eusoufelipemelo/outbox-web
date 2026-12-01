import type { Roteiro } from "./tipos";

/**
 * Roteiros para pedir e responder avaliações no Google.
 * Regras do Google que valem para todos: não oferecer desconto, brinde ou vantagem em troca de avaliação;
 * não pedir só avaliação positiva nem escolher quem pode avaliar; não avaliar o próprio negócio;
 * responder com educação, sem expor dados pessoais do cliente.
 */
export const ROTEIROS: Roteiro[] = [
  // Pedir avaliação
  {
    tipo: "pedir",
    situacao: "Logo depois da venda",
    texto:
      "Oi, [nome do cliente]! Obrigado por comprar no [seu negócio] hoje. Se puder, conte no Google como foi a sua experiência. Leva menos de um minuto e ajuda outras pessoas de [sua cidade] a nos encontrar: [link da avaliação]\n\nObrigado!",
    dica:
      "Mande no mesmo dia, enquanto a experiência está fresca. O link curto se pega no próprio Perfil da Empresa: procure por “Pedir avaliações” ou “Receber mais avaliações” e copie. Não ofereça desconto, brinde ou qualquer vantagem em troca: o Google proíbe e pode remover as avaliações.",
  },
  {
    tipo: "pedir",
    situacao: "Depois do serviço concluído",
    texto:
      "Oi, [nome do cliente], tudo bem? Aqui é [seu nome], do [seu negócio]. Ficou tudo certo com o [serviço feito]? Se tiver qualquer detalhe, me avise que a gente resolve.\n\nE se puder deixar a sua opinião no Google, do jeito que foi, ajuda muito: [link da avaliação]",
    dica:
      "Peça a opinião sincera, nunca “5 estrelas”: o Google não permite pedir só avaliação positiva. Perguntar se ficou tudo certo é cuidado com o cliente, não filtro. Mande o link para todos, inclusive para quem apontar um problema.",
  },
  {
    tipo: "pedir",
    situacao: "Cliente fiel, de longa data",
    texto:
      "[Nome do cliente], você é cliente do [seu negócio] há [tempo] e a gente é muito grato por isso. Estamos organizando o nosso perfil no Google, e a opinião de quem conhece a casa de verdade vale muito.\n\nSe puder escrever umas linhas contando como é ser atendido aqui, o link é este: [link da avaliação]\n\nObrigado por tudo!",
    dica:
      "Quem conhece o negócio há tempo costuma ter mais o que contar. Mas não peça para familiares ou funcionários avaliarem, e nunca avalie o próprio negócio: o Google trata isso como conflito de interesse e pode remover.",
  },
  {
    tipo: "pedir",
    situacao: "Cliente que elogiou no WhatsApp",
    texto:
      "Que bom ler isso, [nome do cliente]! Fico muito feliz. Você se importaria de colar essa mesma mensagem no Google? Ajuda outras pessoas a conhecerem o [seu negócio]: [link da avaliação]\n\nSe não der, tudo bem. Obrigado de qualquer jeito!",
    dica:
      "Aproveite o elogio que já chegou: a pessoa já escreveu, só falta colar. Mas não peça avaliação apenas para quem elogia. Escolher só os clientes satisfeitos é contra as regras do Google, então mande o link também para os demais.",
  },
  {
    tipo: "pedir",
    situacao: "Cartão de balcão ou mesa com QR code",
    texto:
      "Gostou do atendimento no [seu negócio]?\n\nSua opinião ajuda a gente a melhorar e ajuda outras pessoas de [sua cidade] a nos encontrar. Aponte a câmera do celular para o código e conte como foi.\n\nObrigado pela visita!",
    dica:
      "Transforme o [link da avaliação] em QR code: em alguns perfis o próprio Google já oferece o código ao lado do link, em “Pedir avaliações”; se não aparecer, qualquer gerador gratuito faz. Deixe o cartão à vista de todos os clientes, sem escrever “avalie com 5 estrelas” e sem prometer brinde para quem avaliar.",
  },
  {
    tipo: "pedir",
    situacao: "Lembrete gentil, 3 dias depois",
    texto:
      "Oi, [nome do cliente]! Passando só para lembrar, sem pressa: se ainda quiser deixar a sua opinião sobre o [seu negócio], o link é este: [link da avaliação]\n\nSe não der, tudo bem. Obrigado pela preferência!",
    dica:
      "Mande um lembrete só, para quem não respondeu ao primeiro pedido. Mais que isso vira incômodo. Se a pessoa disser que não quer, agradeça e não toque mais no assunto.",
  },
  {
    tipo: "pedir",
    situacao: "Pedido presencial, falado no fim do atendimento",
    texto:
      "[Nome do cliente], posso te pedir uma coisa? A gente é um negócio pequeno aqui de [seu bairro], e o que mais ajuda são as avaliações no Google. Posso te mandar o link no WhatsApp agora? Leva um minuto, e você pode escrever do jeito que foi.",
    dica:
      "Fale com naturalidade, no fim do atendimento, e mande o link na hora. A avaliação deve ser feita no celular e na conta do próprio cliente, nunca no aparelho do negócio. Peça para todos, não só para quem pareceu satisfeito.",
  },
  {
    tipo: "pedir",
    situacao: "Cliente que comprou on-line",
    texto:
      "Oi, [nome do cliente]! O seu pedido do [seu negócio] chegou direitinho? Esperamos que sim.\n\nSe puder, conte no Google como foi a compra, da escolha à entrega: [link da avaliação]. Isso ajuda muito quem está decidindo comprar com a gente. Obrigado!",
    dica:
      "Mande depois que a entrega for confirmada, não no dia do pagamento. Se o pedido teve problema, resolva primeiro e mande o link mesmo assim: a regra de não filtrar quem avalia vale aqui também.",
  },

  // Responder avaliação
  {
    tipo: "responder",
    situacao: "5 estrelas sem texto",
    texto:
      "Obrigado pelas estrelas, [nome do cliente]! Ficamos felizes que tenha gostado do [seu serviço]. Esperamos ver você de novo aqui no [seu negócio], em [seu bairro].\n\nUm abraço,\n[seu nome]",
    dica:
      "Mesmo sem texto, responda: mostra que tem gente cuidando do perfil. Varie as palavras de uma resposta para outra, porque a mesma frase copiada em todas parece automática.",
  },
  {
    tipo: "responder",
    situacao: "5 estrelas com elogio específico",
    texto:
      "[Nome do cliente], muito obrigado por contar do [detalhe que o cliente elogiou]! Vou mostrar a sua mensagem para [nome de quem atendeu], que vai ficar feliz. Cuidar de cada [seu serviço] com atenção é o que a gente mais gosta de fazer aqui em [sua cidade].\n\nAté a próxima!\n[seu nome], [seu negócio]",
    dica:
      "Repita o detalhe elogiado com as suas palavras: quem lê percebe que a resposta é de verdade, e o texto ganha o nome do serviço e da cidade de forma natural. Cite o nome de alguém da equipe só se a pessoa concordar.",
  },
  {
    tipo: "responder",
    situacao: "4 estrelas com uma pequena ressalva",
    texto:
      "Obrigado pela avaliação, [nome do cliente]! Que bom que gostou do [o que o cliente elogiou]. Sobre [a ressalva], você tem razão, e já [o que você fez: conversamos com a equipe, ajustamos a forma de fazer].\n\nNa próxima visita ao [seu negócio], conta para a gente se notou a diferença.\n\nAbraço,\n[seu nome]",
    dica:
      "Agradeça, reconheça a ressalva sem justificativa longa e diga o que mudou. Só diga que mudou se mudou de verdade.",
  },
  {
    tipo: "responder",
    situacao: "3 estrelas, avaliação neutra",
    texto:
      "Olá, [nome do cliente], obrigado por compartilhar a sua opinião. Queremos que todo mundo saia do [seu negócio] com vontade de voltar, então o seu retorno nos ajuda.\n\nSe puder contar o que faltou para a experiência ser melhor, fale direto comigo pelo [canal: WhatsApp do perfil ou e-mail do negócio].\n\nUm abraço,\n[seu nome]",
    dica:
      "Avaliação neutra muitas vezes não explica o motivo. Convide para conversar fora do Google, mas não peça para a pessoa mudar a nota nem ofereça vantagem para isso.",
  },
  {
    tipo: "responder",
    situacao: "1 estrela com reclamação justa",
    texto:
      "[Nome do cliente], você tem razão, e peço desculpas. [O que aconteceu, reconhecido em uma frase: o pedido atrasou, o serviço não ficou como combinado.] Não é o padrão que queremos no [seu negócio].\n\nJá [o que você fez: conversamos com a equipe, mudamos a forma de conferir os pedidos]. Gostaria de resolver isso com você: me chame pelo [canal] que eu cuido pessoalmente.\n\n[seu nome], responsável pelo [seu negócio]",
    dica:
      "Responda em um ou dois dias, com calma, nunca no calor do momento. Não exponha dados do cliente na resposta: endereço, valores, telefone, diagnóstico ou detalhes do atendimento. Lembre que quem lê a resposta é o próximo cliente.",
  },
  {
    tipo: "responder",
    situacao: "1 estrela injusta ou de quem não foi cliente",
    texto:
      "Olá. Não conseguimos identificar o seu atendimento no [seu negócio] e ficamos preocupados, porque levamos cada opinião a sério. Pode ter havido uma confusão com outro estabelecimento.\n\nSe você esteve aqui, por favor fale com a gente pelo [canal] para entendermos o que aconteceu.\n\n[seu nome]",
    dica:
      "Responda com educação e sem acusar: quem lê precisa ver um negócio sereno. Se for avaliação falsa (quem nunca foi cliente, concorrente, ofensa ou spam), denuncie pelo próprio Perfil da Empresa: abra as avaliações, toque nos três pontinhos ao lado dela e escolha a opção de denunciar. O Google analisa, mas não há garantia de remoção. Nunca peça para amigos avaliarem para “compensar”.",
  },
  {
    tipo: "responder",
    situacao: "Avaliação com informação errada",
    texto:
      "Obrigado pelo comentário, [nome do cliente]. Só para deixar claro a quem lê: [informação correta, ex.: o [seu negócio] abre aos sábados das 8h às 12h, fazemos sim [seu serviço], aceitamos Pix e cartão].\n\nSe a informação que você viu estava diferente em algum lugar, nos avise para corrigirmos. Esperamos você!\n\n[seu nome]",
    dica:
      "Corrija sem dizer que o cliente “errou”. Depois confira se a informação está certa no Perfil (horário, serviços, atributos), porque às vezes o engano veio de lá.",
  },
  {
    tipo: "responder",
    situacao: "Reclamação de preço",
    texto:
      "Olá, [nome do cliente], obrigado pela sinceridade. Entendemos que o preço pesa na decisão. No [seu negócio], o valor de [seu serviço] inclui [o que está incluso: material de qualidade, garantia, tempo do profissional], e sempre procuramos explicar isso antes de fechar.\n\nSe quiser, podemos conversar sobre outras opções que caibam melhor no seu orçamento. É só me chamar pelo [canal].\n\n[seu nome]",
    dica:
      "Não discuta e não cite na resposta quanto o cliente pagou. Explique o que o preço inclui, com calma. Se for oferecer alguma condição, faça em conversa particular e nunca em troca de mudar ou apagar a avaliação.",
  },
  {
    tipo: "responder",
    situacao: "Reclamação de demora ou de atendimento",
    texto:
      "[Nome do cliente], sinto muito pela espera. Sabemos que o seu tempo é precioso, e naquele dia [explicação breve e honesta: a agenda atrasou, faltou uma pessoa na equipe]. Isso não justifica, e já [ação concreta: reorganizamos os horários, passamos a avisar quando há atraso].\n\nSe puder nos dar outra chance no [seu negócio], em [sua cidade], vou cuidar para que seja diferente.\n\n[seu nome]",
    dica:
      "Desculpa curta e uma ação concreta valem mais do que explicação longa. Se o problema foi com alguém da equipe, não exponha o nome da pessoa na resposta pública: resolva internamente.",
  },
  {
    tipo: "responder",
    situacao: "Avaliação em outro idioma (turista)",
    texto:
      "Em inglês:\nThank you so much for your review, [nome do cliente]! We are glad you enjoyed [seu serviço em inglês] during your visit to [sua cidade]. If you come back to Brazil, [seu negócio] will be happy to welcome you again. Best regards, [seu nome].\n\nEm espanhol:\n¡Muchas gracias por tu reseña, [nome do cliente]! Nos alegra que hayas disfrutado de [seu serviço em espanhol] durante tu visita a [sua cidade]. Si vuelves a Brasil, [seu negócio] te recibirá con mucho gusto. Saludos, [seu nome].",
    dica:
      "Responda no mesmo idioma da avaliação, usando só a versão que serve. Para outro idioma, peça a uma IA ou ao Google Tradutor e confira o nome do serviço. Um “Obrigado pela visita!” em português no fim é um toque simpático.",
  },
];
