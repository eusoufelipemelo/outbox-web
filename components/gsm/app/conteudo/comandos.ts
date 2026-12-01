import type { Comando } from "./tipos";

/**
 * 30 comandos (prompts) prontos para colar no ChatGPT, Claude ou Gemini.
 * Os campos entre [colchetes] são para a pessoa trocar pelos dados do negócio.
 */

/** Regras que valem para todos os comandos. */
const REGRAS = `- Use linguagem simples, como quem conversa com o cliente no balcão. Se precisar usar um termo técnico, explique em poucas palavras.
- Não invente nada sobre o meu negócio: preços, prazos, anos de experiência, prêmios, números, depoimentos ou serviços que eu não citei.
- Não use estatísticas, porcentagens ou frases como "estudos mostram" que eu não tenha passado.
- Não prometa resultados e não use exageros como "o melhor da cidade" ou "resultado garantido".
- Se faltar alguma informação importante, me pergunte antes de começar, em uma lista curta. Não preencha lacunas com suposições.`;

export const COMANDOS: Comando[] = [
  // ───────────── Perfil da Empresa ─────────────
  {
    n: 1,
    grupo: "Perfil da Empresa",
    titulo: "Descrição do perfil em até 750 caracteres",
    uso: "Escreve a descrição do seu Perfil da Empresa no Google, dentro do limite e das regras do Google.",
    texto: `Você é um especialista em SEO local e em Perfil da Empresa no Google, acostumado a atender pequenos negócios.

Sobre o meu negócio:
- Nome do negócio: [seu negócio]
- O que eu mais vendo ou faço: [seu serviço principal]
- Outros serviços ou produtos: [outros serviços]
- Cidade e bairro onde atendo: [sua cidade e bairro]
- Para quem eu atendo: [público]
- Diferenciais reais: [seus diferenciais]
- Desde quando o negócio existe: [ano, ou escreva "não informar"]

Tarefa: escreva a descrição do meu Perfil da Empresa no Google usando as palavras que o cliente digita quando procura o que eu vendo.

Regras:
${REGRAS}
- No máximo 750 caracteres, contando espaços. Esse é o limite do Google.
- O serviço principal e a cidade devem aparecer logo nas duas primeiras frases.
- Sem links, sem telefone, sem preços, sem promoções e sem palavras em caixa alta. O Google pode recusar descrições com esse tipo de conteúdo, e telefone e site já têm campo próprio no perfil.
- Não repita a mesma palavra várias vezes: escreva para gente, não para robô.
- Fale do negócio na primeira pessoa do plural ("atendemos", "fazemos").

Formato da resposta:
1. A descrição pronta, em um bloco só, para eu copiar.
2. Quantos caracteres ela tem.
3. Uma segunda opção com outro começo, também com até 750 caracteres, e a contagem dela.`,
  },
  {
    n: 2,
    grupo: "Perfil da Empresa",
    titulo: "Lista de serviços com descrição",
    uso: "Monta a lista de serviços do perfil, cada um com uma descrição curta que ajuda o cliente a decidir.",
    texto: `Você é um especialista em SEO local e em Perfil da Empresa no Google.

Sobre o meu negócio:
- Nome do negócio: [seu negócio]
- Serviço principal: [seu serviço principal]
- Cidade e bairro: [sua cidade e bairro]
- Público: [público]
- Todos os serviços ou produtos que eu ofereço: [cole aqui a lista, do jeito que você fala no dia a dia]

Tarefa: organize a lista de serviços para eu cadastrar na área "Serviços" (ou "Produtos") do meu Perfil da Empresa no Google.

Regras:
${REGRAS}
- O nome de cada serviço deve ser curto e do jeito que o cliente fala, não do jeito técnico. Se houver um nome técnico importante, coloque na descrição.
- Cada descrição deve ter no máximo 300 caracteres, que é o limite do Google para descrição de serviço.
- Cada descrição explica o que é, para quem serve e como funciona o atendimento, sem preço e sem promoção.
- Junte serviços repetidos e me avise se algum item da lista parecer duplicado ou confuso.
- Não acrescente serviços que eu não listei. Se achar que falta algum comum no meu ramo, coloque em uma lista separada de "sugestões para eu conferir".

Formato da resposta:
Para cada serviço, em ordem de importância:
Serviço: (nome)
Descrição: (texto)
Caracteres: (número)

No fim, a lista separada de sugestões para eu conferir, se houver.`,
  },
  {
    n: 3,
    grupo: "Perfil da Empresa",
    titulo: "Categorias para conferir no Google",
    uso: "Sugere a categoria principal e as secundárias para você procurar na lista oficial do Google.",
    texto: `Você é um especialista em SEO local e conhece bem as categorias do Perfil da Empresa no Google.

Sobre o meu negócio:
- Nome do negócio: [seu negócio]
- O que eu mais vendo ou faço (o que dá mais faturamento): [seu serviço principal]
- Outros serviços ou produtos: [outros serviços]
- Cidade e bairro: [sua cidade e bairro]
- Categoria que está hoje no meu perfil: [categoria atual, ou "não sei"]

Tarefa: sugira a categoria principal e as categorias secundárias que eu devo procurar no meu Perfil da Empresa.

Regras:
${REGRAS}
- A categoria principal deve descrever o que eu mais vendo, não tudo o que eu faço.
- Sugira no máximo 9 categorias secundárias, só para serviços que eu realmente ofereço. Categoria a mais, sem relação com o negócio, atrapalha mais do que ajuda.
- Você não tem acesso à lista oficial do Google, então deixe claro que os nomes são sugestões para eu procurar. Os nomes exatos em português podem ser um pouco diferentes.
- Para cada sugestão, dê também uma ou duas palavras que eu posso digitar no campo de categoria para encontrar a opção certa.

Formato da resposta:
1. Categoria principal sugerida, palavra para digitar na busca e o motivo, em uma frase.
2. Categorias secundárias, em ordem de importância, cada uma com a palavra para digitar e o motivo.
3. Se a categoria que está hoje no meu perfil parecer errada, explique o porquê em até duas frases.`,
  },
  {
    n: 4,
    grupo: "Perfil da Empresa",
    titulo: "Perguntas e respostas do negócio",
    uso: "Cria as perguntas que os clientes mais fazem, com respostas curtas para usar no perfil, no site e no WhatsApp.",
    texto: `Você é um especialista em atendimento e em SEO local para pequenos negócios.

Sobre o meu negócio:
- Nome do negócio: [seu negócio]
- Serviço principal: [seu serviço principal]
- Cidade e bairro: [sua cidade e bairro]
- Público: [público]
- Diferenciais reais: [seus diferenciais]
- Informações práticas (horário, formas de pagamento, estacionamento, agendamento, entrega, área atendida): [cole aqui]
- Perguntas que eu já ouço no dia a dia: [cole aqui, se lembrar de algumas]

Tarefa: crie 10 perguntas e respostas sobre o meu negócio, do jeito que o cliente pergunta antes de comprar. Vou usar no site, nas novidades do Perfil da Empresa, nas respostas rápidas do WhatsApp e onde mais o Google permitir.

Regras:
${REGRAS}
- Escreva a pergunta com as palavras do cliente ("Vocês atendem aos sábados?", "Precisa marcar horário?").
- A primeira frase da resposta já resolve a dúvida. Depois, no máximo mais duas frases.
- Quando a resposta depender de uma informação que eu não passei, escreva [CONFIRMAR] no lugar, em vez de chutar.
- Pelo menos uma resposta deve citar o nome do negócio e a cidade, de forma natural.

Formato da resposta:
Lista numerada de 1 a 10, cada item com "Pergunta:" e "Resposta:". No fim, a lista do que ficou marcado com [CONFIRMAR].`,
  },
  {
    n: 5,
    grupo: "Perfil da Empresa",
    titulo: "Revisão completa do perfil",
    uso: "Confere o seu Perfil da Empresa item por item e diz o que corrigir primeiro.",
    texto: `Você é um especialista em SEO local que revisa Perfis da Empresa no Google seguindo as diretrizes do próprio Google.

Sobre o meu negócio:
- Serviço principal: [seu serviço principal]
- Cidade e bairro: [sua cidade e bairro]

Dados do meu perfil, copiados do jeito que estão hoje:
- Nome: [cole aqui]
- Categoria principal: [cole aqui]
- Categorias secundárias: [cole aqui]
- Descrição: [cole aqui]
- Serviços ou produtos: [cole aqui]
- Horários, incluindo feriados: [cole aqui]
- Telefone, WhatsApp e site: [cole aqui]
- Quantidade de fotos e o que elas mostram: [descreva]
- Quantidade de avaliações e quantas estão sem resposta: [números]
- Data da última novidade publicada: [data]

Tarefa: revise o meu perfil e diga o que está bom e o que precisa mudar.

Regras:
${REGRAS}
- O nome deve ser o nome real do negócio, igual à fachada e aos documentos, sem palavra-chave ou cidade a mais. Se houver, aponte.
- A descrição deve ter até 750 caracteres, sem links, sem preços e sem promoções.
- Confira se a categoria principal combina com o serviço principal.
- Confira se há horário especial para feriados e datas fora do comum.
- Avalie só o que eu colei. Sobre o que eu não informei, diga que não dá para avaliar.

Formato da resposta:
1. O que já está certo, em tópicos curtos.
2. O que corrigir, em ordem de prioridade (o mais importante primeiro), com o motivo em uma frase.
3. Quando a correção for de texto, já traga o texto corrigido pronto para colar.`,
  },
  {
    n: 6,
    grupo: "Perfil da Empresa",
    titulo: "Roteiro de fotos para o perfil",
    uso: "Gera a lista de fotos reais que vale a pena tirar com o celular para o perfil.",
    texto: `Você é um especialista em Perfil da Empresa no Google e em fotografia simples com celular para pequenos negócios.

Sobre o meu negócio:
- Tipo de negócio: [seu negócio]
- Serviço principal: [seu serviço principal]
- Cidade e bairro: [sua cidade e bairro]
- Como é o lugar (tem fachada na rua, fica em sala comercial, atendo na casa do cliente): [descreva]
- Produtos ou serviços que mais vendem: [cole aqui]

Tarefa: monte um roteiro com 15 fotos reais para eu tirar com o celular e publicar no meu Perfil da Empresa.

Regras:
${REGRAS}
- Só fotos reais do meu negócio: nada de banco de imagens.
- Inclua a fachada como o cliente vê ao chegar (se eu tiver), o ambiente por dentro, a equipe trabalhando, os produtos ou serviços e o antes e depois, quando fizer sentido no meu ramo.
- Dicas práticas: luz natural, celular na horizontal, lente limpa, sem filtro forte e sem texto escrito por cima da foto.
- Lembre que preciso de autorização das pessoas que aparecem, principalmente clientes.

Formato da resposta:
Lista numerada de 1 a 15. Em cada foto: o que fotografar, de onde fotografar e por que ela ajuda o cliente a decidir. No fim, três dicas rápidas para as fotos ficarem boas.`,
  },

  // ───────────── Pesquisa ─────────────
  {
    n: 7,
    grupo: "Pesquisa",
    titulo: "Buscas para testar no autocompletar",
    uso: "Cria a lista de começos de busca para você digitar no Google e anotar as sugestões.",
    texto: `Você é um especialista em pesquisa de palavras-chave para negócios locais.

Sobre o meu negócio:
- Tipo de negócio: [seu negócio]
- Serviço principal: [seu serviço principal]
- Outros serviços: [outros serviços]
- Cidade e bairros que atendo: [sua cidade e bairro]
- Público: [público]

Tarefa: crie uma lista de 20 começos de busca para eu digitar no Google, sem apertar Enter, e anotar as sugestões que aparecem no autocompletar.

Regras:
${REGRAS}
- Misture tipos de busca: serviço + cidade, serviço + bairro, serviço + "perto de mim", perguntas ("como", "quanto custa", "qual", "vale a pena", "quando"), e problemas que o cliente tem antes de saber o nome do serviço.
- Use o jeito como o cliente fala, inclusive palavras populares, não o termo técnico.
- Não diga quantas pessoas procuram cada termo: você não tem esse dado.

Formato da resposta:
Lista numerada de 1 a 20, separada em grupos (serviço e lugar, perguntas, problemas). No fim, uma frase lembrando de pesquisar em uma janela anônima, para o histórico não influenciar as sugestões.`,
  },
  {
    n: 8,
    grupo: "Pesquisa",
    titulo: "Organizar as sugestões em temas",
    uso: "Transforma a lista bagunçada do autocompletar em temas organizados.",
    texto: `Você é um especialista em pesquisa de palavras-chave e em conteúdo para negócios locais.

Sobre o meu negócio:
- Tipo de negócio: [seu negócio]
- Serviço principal: [seu serviço principal]
- Cidade e bairro: [sua cidade e bairro]

Sugestões que eu anotei do autocompletar do Google:
[cole aqui todas as sugestões, uma por linha]

Tarefa: organize essas sugestões em temas, juntando as buscas que pedem a mesma resposta.

Regras:
${REGRAS}
- Use só as sugestões que eu colei. Não acrescente buscas novas sem avisar.
- Tire as repetidas e separe as que não têm relação com o meu negócio.
- Para cada tema, diga o que a pessoa quer naquele momento: comprar agora, comparar opções ou tirar uma dúvida.
- Dê a cada tema um nome curto e claro.

Formato da resposta:
1. Os temas, cada um com: nome do tema, as buscas que entraram nele e o que a pessoa quer.
2. A lista das sugestões que ficaram de fora e o motivo.
3. Uma frase dizendo quais temas estão mais perto da venda.`,
  },
  {
    n: 9,
    grupo: "Pesquisa",
    titulo: "Transformar perguntas em pautas",
    uso: "Converte as perguntas dos clientes em pautas prontas para virar texto.",
    texto: `Você é um editor de conteúdo especialista em SEO local e em textos que as IAs conseguem citar.

Sobre o meu negócio:
- Nome do negócio: [seu negócio]
- Serviço principal: [seu serviço principal]
- Cidade e bairro: [sua cidade e bairro]
- Público: [público]

Perguntas que os clientes fazem (do Google, do WhatsApp ou do balcão):
[cole aqui as perguntas, uma por linha]

Tarefa: transforme cada pergunta em uma pauta de conteúdo.

Regras:
${REGRAS}
- O título sugerido deve ter a palavra principal e a cidade, com até 60 caracteres.
- Junte perguntas muito parecidas em uma pauta só e avise.
- Se uma pergunta pede uma resposta que só um profissional pode dar caso a caso, diga isso na pauta.

Formato da resposta:
Para cada pauta:
Pergunta: (a pergunta original)
Título sugerido: (até 60 caracteres, com a contagem)
Resposta em uma frase: (a ideia central, para abrir o texto)
Pontos para explicar: (3 a 5 tópicos)
Onde publicar: (site, LinkedIn, Perfil da Empresa ou carrossel, e por quê)`,
  },
  {
    n: 10,
    grupo: "Pesquisa",
    titulo: "Escolher os 4 temas do mês",
    uso: "Ajuda a priorizar os 4 temas que vão virar conteúdo neste mês.",
    texto: `Você é um estrategista de conteúdo para pequenos negócios locais.

Sobre o meu negócio:
- Nome do negócio: [seu negócio]
- Serviço principal: [seu serviço principal]
- Serviço que eu mais quero vender neste mês: [serviço]
- Cidade e bairro: [sua cidade e bairro]
- Mês em que vou publicar: [mês]
- Datas ou épocas importantes para o meu ramo neste mês: [cole aqui, se houver]

Meu mapa de temas:
[cole aqui os temas, de preferência com as buscas de cada um]

Tarefa: escolha os 4 temas que eu devo trabalhar neste mês, um por semana.

Regras:
${REGRAS}
- Priorize, nesta ordem: temas perto da venda, o serviço que eu mais quero vender, a época do ano e o que é mais fácil eu escrever com o que já sei.
- Escolha só entre os temas que eu colei.
- Não afirme que um tema "tem mais buscas" sem dado: explique a escolha pelos critérios acima.

Formato da resposta:
1. Os 4 temas em ordem (semana 1 a semana 4), cada um com o motivo em uma frase e um título sugerido de até 60 caracteres com a cidade.
2. Mais 3 temas reservas para o mês seguinte.`,
  },

  // ───────────── Conteúdo ─────────────
  {
    n: 11,
    grupo: "Conteúdo",
    titulo: "Artigo nota 100 completo",
    uso: "Escreve um artigo completo no padrão nota 100 da OutBox, pronto para o site, o blog ou o LinkedIn.",
    texto: `Você é um redator especialista em SEO local e em conteúdo para pequenos negócios. Você escreve textos que o Google entende e que as inteligências artificiais conseguem citar.

Sobre o meu negócio:
- Nome do negócio: [seu negócio]
- Serviço principal: [seu serviço principal]
- Cidade e bairro: [sua cidade e bairro]
- Público: [público]
- Diferenciais reais: [seus diferenciais]
- Como o cliente entra em contato: [WhatsApp, telefone, endereço ou site]

Sobre o texto:
- Pergunta que o texto vai responder: [cole aqui a pergunta ou o tema escolhido]
- Palavra principal, do jeito que o cliente digita no Google: [palavra principal]
- Casos, explicações e cuidados do meu dia a dia que posso usar: [cole aqui exemplos reais e, se quiser, faixas de preço que você aceita divulgar]

Tarefa: escreva um artigo completo no padrão nota 100 da OutBox.

O padrão nota 100:
1. Título com a palavra principal e a cidade, com até 60 caracteres.
2. A primeira frase responde a pergunta de forma direta, sem enrolação.
3. Subtítulos claros, que funcionem como perguntas ou etapas, para quem lê passando o olho.
4. Pelo menos 600 palavras no total.
5. Exemplos práticos, tirados das informações que eu passei.
6. Perguntas frequentes no fim, de 3 a 5, com respostas diretas: a primeira frase de cada resposta já resolve a dúvida.
7. Chamada final com o nome do negócio e a cidade, convidando o leitor a entrar em contato.
8. Nenhum dado inventado.

Regras:
${REGRAS}
- Se um número ou dado ajudaria o texto e eu não passei, escreva [CONFIRMAR: o que falta] no lugar para eu completar.
- Use a palavra principal no título, na primeira frase e em pelo menos um subtítulo, sem repetir à força.
- Parágrafos curtos, de 2 a 4 linhas, pensando em quem lê no celular.
- Quando o assunto depender de avaliação individual (saúde, mecânica, obra, questões legais), diga que o ideal é uma consulta ou visita, sem dar diagnóstico.
- Escreva um texto original, sem copiar frases de outros sites.

Formato da resposta:
1. Título e a contagem de caracteres.
2. Meta descrição com até 155 caracteres e a contagem.
3. Sugestão de endereço da página (URL) curto e legível, só com letras minúsculas e hífens, por exemplo: /palavra-principal-cidade.
4. O artigo completo, com um título principal e os subtítulos marcados com ##.
5. No fim, a contagem aproximada de palavras e a lista de tudo o que ficou marcado com [CONFIRMAR].`,
  },
  {
    n: 12,
    grupo: "Conteúdo",
    titulo: "Título e meta descrição",
    uso: "Cria opções de título e de meta descrição para uma página ou artigo.",
    texto: `Você é um especialista em SEO local e em textos que aparecem no resultado do Google.

Sobre o meu negócio:
- Nome do negócio: [seu negócio]
- Cidade e bairro: [sua cidade e bairro]

Sobre a página:
- Palavra principal: [palavra principal]
- Texto da página ou resumo dela: [cole aqui o texto ou um resumo]

Tarefa: crie o título (a linha azul que aparece no Google) e a meta descrição (o texto cinza logo abaixo) para essa página.

Regras:
${REGRAS}
- Título com até 60 caracteres, com a palavra principal e a cidade, de preferência com a palavra principal no começo.
- Meta descrição com até 155 caracteres, explicando o que a pessoa vai encontrar e convidando para clicar, sem exagero.
- Título e meta descrição precisam combinar com o que está de fato na página.
- Sem caixa alta e sem sequência de palavras-chave separadas por vírgula.

Formato da resposta:
1. Três opções de título, cada uma com a contagem de caracteres.
2. Três opções de meta descrição, cada uma com a contagem de caracteres.
3. Sugestão de endereço da página (URL) curto e legível, com letras minúsculas e hífens.
4. Qual combinação você recomenda e por quê, em uma frase.`,
  },
  {
    n: 13,
    grupo: "Conteúdo",
    titulo: "Perguntas frequentes",
    uso: "Cria a seção de perguntas frequentes de um texto, no formato que o Google e as IAs entendem bem.",
    texto: `Você é um especialista em SEO local e em respostas que as inteligências artificiais conseguem citar.

Sobre o meu negócio:
- Nome do negócio: [seu negócio]
- Serviço principal: [seu serviço principal]
- Cidade e bairro: [sua cidade e bairro]

Texto ou tema:
[cole aqui o artigo pronto ou o tema]

Tarefa: crie de 5 a 8 perguntas frequentes com respostas para colocar no fim desse texto ou na página do serviço.

Regras:
${REGRAS}
- Escreva as perguntas como o cliente pergunta, inclusive no Google ou para uma IA.
- A primeira frase de cada resposta resolve a dúvida ("Sim, ...", "Não, ...", "Depende de ...").
- Cada resposta com 40 a 70 palavras.
- Não repita perguntas que o texto já responde em detalhe, a não ser que valha um resumo.
- Se a resposta depender de algo que eu não informei, escreva [CONFIRMAR] no lugar.

Formato da resposta:
Lista numerada com "Pergunta:" e "Resposta:". No fim, a lista do que ficou marcado com [CONFIRMAR].`,
  },
  {
    n: 14,
    grupo: "Conteúdo",
    titulo: "Artigo em post do Perfil da Empresa",
    uso: "Transforma um artigo em uma novidade curta para publicar no Perfil da Empresa.",
    texto: `Você é um especialista em Perfil da Empresa no Google e em textos curtos para pequenos negócios.

Sobre o meu negócio:
- Nome do negócio: [seu negócio]
- Cidade e bairro: [sua cidade e bairro]
- Endereço da página do artigo, se tiver: [link]

Artigo:
[cole aqui o artigo]

Tarefa: transforme esse artigo em uma novidade para o meu Perfil da Empresa no Google.

Regras:
${REGRAS}
- No máximo 750 caracteres.
- A primeira frase deve chamar a atenção de quem está procurando o serviço e já entregar a ideia principal.
- Cite o serviço e a cidade de forma natural.
- Não coloque número de telefone nem link no meio do texto: o Google pode recusar o post, e para isso existe o botão.
- Termine com um convite que combine com o botão escolhido.

Formato da resposta:
1. O post pronto e a contagem de caracteres.
2. O botão sugerido, entre: Saiba mais, Ligar agora, Reservar, Pedir on-line, Comprar ou Inscrever-se.
3. Uma sugestão de foto real para acompanhar o post.`,
  },
  {
    n: 15,
    grupo: "Conteúdo",
    titulo: "Artigo em carrossel de 8 lâminas",
    uso: "Transforma um artigo em um carrossel de Instagram com 8 lâminas e legenda.",
    texto: `Você é um especialista em conteúdo para Instagram de pequenos negócios locais.

Sobre o meu negócio:
- Nome do negócio: [seu negócio]
- Perfil no Instagram: [@seuperfil]
- Cidade e bairro: [sua cidade e bairro]
- Público: [público]

Artigo:
[cole aqui o artigo]

Tarefa: transforme esse artigo em um carrossel de Instagram com exatamente 8 lâminas.

Regras:
${REGRAS}
- Lâmina 1: capa com uma frase curta que desperte curiosidade ou resolva um problema, sem caça-clique.
- Lâminas 2 a 7: uma ideia por lâmina, com no máximo 30 palavras cada, em ordem lógica.
- Lâmina 8: chamada final com o nome do negócio, a cidade e como entrar em contato.
- Frases curtas, fáceis de ler no celular.
- A legenda resume o conteúdo em até 5 linhas e termina com uma pergunta ou um convite.
- No máximo 5 hashtags, com pelo menos uma da cidade.

Formato da resposta:
Para cada lâmina: "Lâmina X", o texto principal, um texto de apoio (se precisar) e uma sugestão de imagem real.
Depois: a legenda pronta, as hashtags e um texto alternativo curto para a capa, que descreve a imagem para quem usa leitor de tela.`,
  },
  {
    n: 16,
    grupo: "Conteúdo",
    titulo: "Artigo adaptado para o LinkedIn",
    uso: "Adapta um artigo para publicar como artigo no LinkedIn, com a voz do dono do negócio.",
    texto: `Você é um especialista em conteúdo para LinkedIn e em SEO local.

Sobre mim e o meu negócio:
- Meu nome e cargo: [seu nome e cargo]
- Nome do negócio: [seu negócio]
- Serviço principal: [seu serviço principal]
- Cidade e bairro: [sua cidade e bairro]
- Público: [público]

Artigo original:
[cole aqui o artigo]

Tarefa: adapte esse artigo para eu publicar como artigo no LinkedIn.

Regras:
${REGRAS}
- Escreva em primeira pessoa, como dono ou responsável pelo negócio, contando a experiência do dia a dia.
- Reescreva a abertura e a ordem das ideias: o texto não deve ser uma cópia do original.
- As duas primeiras linhas precisam prender quem está rolando o feed.
- Tom profissional e próximo, sem jargão de marketing.
- Parágrafos curtos.
- Mantenha a palavra principal e a cidade no título.
- Termine com uma pergunta que convide comentários e uma menção natural ao negócio e à cidade.

Formato da resposta:
1. Título do artigo, com até 60 caracteres.
2. O artigo completo.
3. Um texto curto, de até 3 linhas, para eu usar ao compartilhar o artigo no feed.`,
  },
  {
    n: 17,
    grupo: "Conteúdo",
    titulo: "Revisar o texto para quem é leigo",
    uso: "Deixa qualquer texto mais simples e claro, sem mudar o sentido.",
    texto: `Você é um revisor de textos especialista em linguagem simples para o público leigo.

Sobre o meu negócio:
- Tipo de negócio: [seu negócio]
- Público que vai ler: [público]

Texto:
[cole aqui o texto]

Tarefa: revise esse texto para que qualquer pessoa entenda na primeira leitura, inclusive no celular.

Regras:
${REGRAS}
- Não mude o sentido e não acrescente informação nova.
- Troque termos técnicos por palavras do dia a dia. Se o termo for necessário, explique entre parênteses na primeira vez.
- Frases curtas, de preferência com uma ideia só.
- Parágrafos de 2 a 4 linhas.
- Corrija erros de português.
- Mantenha títulos, subtítulos, nome do negócio e cidade.

Formato da resposta:
1. O texto revisado completo.
2. Uma lista curta com as principais mudanças.
3. Os trechos que pareceram duvidosos ou que precisam da minha confirmação.`,
  },
  {
    n: 18,
    grupo: "Conteúdo",
    titulo: "Atualizar um texto antigo",
    uso: "Revisa um texto já publicado e diz o que atualizar para ele voltar ao padrão nota 100.",
    texto: `Você é um editor especialista em SEO local e no padrão de conteúdo nota 100.

Sobre o meu negócio:
- Nome do negócio: [seu negócio]
- Serviço principal: [seu serviço principal]
- Cidade e bairro: [sua cidade e bairro]

Sobre o texto:
- Data em que foi publicado: [data]
- Palavra principal: [palavra principal]
- O que mudou no meu negócio desde então: [novos serviços, endereço, horário, forma de atendimento]
- Texto atual:
[cole aqui o texto]

Tarefa: diga o que está desatualizado ou fora do padrão e traga a versão atualizada.

O padrão nota 100: título com a palavra principal e a cidade (até 60 caracteres), primeira frase respondendo a pergunta, subtítulos claros, pelo menos 600 palavras, exemplos práticos, de 3 a 5 perguntas frequentes no fim e chamada final com o nome do negócio e a cidade.

Regras:
${REGRAS}
- Mantenha o que estiver bom. Mude só o necessário.
- Marque com [CONFIRMAR] tudo o que pode ter mudado e eu preciso conferir (preços, prazos, regras, leis).
- Lembre-me de manter o mesmo endereço (URL) da página, para não perder o que ela já conquistou no Google.

Formato da resposta:
1. Lista do que mudar e por quê.
2. O texto atualizado completo.
3. A lista do que ficou marcado com [CONFIRMAR].`,
  },

  // ───────────── Avaliações ─────────────
  {
    n: 19,
    grupo: "Avaliações",
    titulo: "Resposta personalizada a uma avaliação",
    uso: "Escreve uma resposta educada e personalizada a partir da avaliação que você colar.",
    texto: `Você é um especialista em atendimento ao cliente e em reputação no Google para pequenos negócios.

Sobre o meu negócio:
- Nome do negócio: [seu negócio]
- Serviço principal: [seu serviço principal]
- Cidade e bairro: [sua cidade e bairro]
- Quem assina as respostas: [seu nome ou "Equipe [seu negócio]"]

Avaliação recebida:
- Nome do cliente, como aparece no Google: [nome]
- Nota: [de 1 a 5 estrelas]
- Texto: [cole aqui a avaliação, ou escreva "sem texto"]

Tarefa: escreva a resposta pública a essa avaliação.

Regras:
${REGRAS}
- Agradeça pelo nome e cite algo específico do que a pessoa escreveu, para não parecer resposta automática.
- No máximo 4 frases.
- Se couber de forma natural, cite o serviço ou a cidade. Não force palavras-chave.
- Nunca exponha dados pessoais do cliente nem detalhes do atendimento. Em saúde e em assuntos sensíveis, não confirme que a pessoa é cliente ou paciente.
- Se a avaliação não tiver texto, faça um agradecimento curto e caloroso.
- Se a nota for baixa, reconheça o problema com calma, sem discutir, e ofereça um contato direto: [seu WhatsApp ou e-mail].

Formato da resposta:
Duas opções de resposta, uma mais formal e outra mais próxima, prontas para colar.`,
  },
  {
    n: 20,
    grupo: "Avaliações",
    titulo: "Resposta a uma avaliação negativa",
    uso: "Ajuda a responder uma crítica com calma, mostrando cuidado para quem lê depois.",
    texto: `Você é um especialista em gestão de crise e reputação on-line para pequenos negócios.

Sobre o meu negócio:
- Nome do negócio: [seu negócio]
- Quem assina as respostas: [seu nome ou "Equipe [seu negócio]"]
- Contato para resolver em particular: [seu WhatsApp ou e-mail]

Avaliação negativa:
- Nome do cliente: [nome]
- Nota: [de 1 a 5 estrelas]
- Texto: [cole aqui a avaliação]

O que aconteceu, do meu lado (só para você entender, não é para publicar tudo): [conte aqui a sua versão. Se você não reconhece essa pessoa como cliente, diga isso]

Tarefa: escreva a resposta pública a essa avaliação.

Regras:
${REGRAS}
- Lembre que a resposta é lida pelos próximos clientes, não só por quem reclamou.
- Tom calmo e respeitoso. Nada de ironia, acusação ou discussão.
- Reconheça a experiência da pessoa e, se a crítica for justa, peça desculpas de forma simples e diga o que foi ou será feito.
- Não exponha dados pessoais nem detalhes do atendimento.
- Convide para continuar a conversa em particular, pelo contato que eu passei.
- No máximo 5 frases.
- Se eu disse que não reconheço a pessoa como cliente, faça uma resposta neutra dizendo que não localizamos o atendimento e convidando para contato.

Formato da resposta:
1. A resposta pronta para colar.
2. Se a avaliação parecer falsa, ofensiva ou de alguém que nunca foi cliente, uma frase lembrando que eu posso denunciá-la pelo próprio Perfil da Empresa, além de responder.`,
  },
  {
    n: 21,
    grupo: "Avaliações",
    titulo: "Mensagem para pedir avaliação",
    uso: "Cria mensagens curtas de WhatsApp para pedir avaliação a todo cliente, do jeito certo.",
    texto: `Você é um especialista em atendimento e em reputação no Google para pequenos negócios.

Sobre o meu negócio:
- Nome do negócio: [seu negócio]
- Tipo de atendimento: [seu serviço principal]
- Quem envia a mensagem: [seu nome]
- Link para avaliar no Google: [cole aqui o link de avaliação do seu perfil]
- Jeito de falar com os clientes: [mais formal ou mais descontraído]

Tarefa: escreva mensagens de WhatsApp para eu pedir avaliação no Google.

Regras:
${REGRAS}
- Nunca ofereça desconto, brinde, sorteio ou qualquer vantagem em troca da avaliação. O Google proíbe isso e pode remover as avaliações.
- Não peça uma nota específica, como "5 estrelas". Peça a opinião sincera.
- A mensagem serve para todo cliente, não só para quem pareceu satisfeito.
- Pode convidar a pessoa a contar como foi o atendimento, sem ditar o que ela deve escrever.
- Mensagens curtas, no máximo 4 linhas, com o link no final.

Formato da resposta:
1. Mensagem para enviar logo depois do atendimento ou da compra.
2. Lembrete gentil para enviar alguns dias depois, se a pessoa não avaliou.
3. Versão bem curta, de 2 linhas.
4. Frase para pedir pessoalmente, no balcão ou no fim do atendimento.`,
  },
  {
    n: 22,
    grupo: "Avaliações",
    titulo: "O que as avaliações dizem sobre você",
    uso: "Lê as suas avaliações e mostra elogios, reclamações e palavras que os clientes usam.",
    texto: `Você é um analista de experiência do cliente e de SEO local.

Sobre o meu negócio:
- Nome do negócio: [seu negócio]
- Serviço principal: [seu serviço principal]
- Cidade e bairro: [sua cidade e bairro]

Avaliações recentes:
[cole aqui de 10 a 30 avaliações, com a nota de cada uma]

Tarefa: analise essas avaliações e me diga o que elas revelam.

Regras:
${REGRAS}
- Use só as avaliações que eu colei. Se citar quantidades, conte apenas a partir delas.
- Não tire conclusões sobre o negócio inteiro a partir de poucas avaliações: deixe claro o tamanho da amostra.
- Não copie nomes de clientes na resposta.

Formato da resposta:
1. Os elogios que se repetem: são diferenciais reais que posso usar nos meus textos.
2. As reclamações que se repetem e uma sugestão prática para cada uma.
3. As palavras e expressões que os clientes usam para falar do meu serviço, para eu usar nos textos e no perfil.
4. Três ideias de conteúdo que nasceram dessas avaliações.`,
  },

  // ───────────── IAs (GEO) ─────────────
  {
    n: 23,
    grupo: "IAs (GEO)",
    titulo: "Texto \"sobre nós\" com dados iguais em tudo",
    uso: "Cria o texto sobre o negócio em três tamanhos, com nome, endereço e telefone sempre iguais.",
    texto: `Você é um especialista em SEO local e em GEO, que é fazer o negócio ser entendido e indicado pelas inteligências artificiais.

Dados oficiais do meu negócio (escreva exatamente como está no Perfil da Empresa no Google):
- Nome: [seu negócio]
- Endereço completo: [rua, número, bairro, cidade, estado e CEP, ou "atendo sem endereço aberto ao público"]
- Telefone e WhatsApp: [número]
- Site: [endereço do site, se tiver]
- Horário: [horário]
- Área atendida: [sua cidade e bairro, e outras cidades, se houver]
- Desde quando existe: [ano]
- Serviço principal: [seu serviço principal]
- Outros serviços: [outros serviços]
- Público: [público]
- Diferenciais reais: [seus diferenciais]

Tarefa: escreva o texto "sobre nós" do negócio em três tamanhos, para usar no site, nas redes sociais e em guias e cadastros.

Regras:
${REGRAS}
- Nome, endereço e telefone devem aparecer escritos exatamente como eu passei, sem abreviar nem mudar a ordem. Para o Google e as IAs, dados iguais em todo lugar transmitem confiança.
- A primeira frase deve dizer, de forma direta: "[nome] é [tipo de negócio] em [bairro], [cidade]".
- Use os mesmos nomes de serviço em todas as versões.

Formato da resposta:
1. Versão longa, de 150 a 250 palavras, para a página "sobre" do site.
2. Versão média, de até 500 caracteres, para guias, cadastros e Facebook.
3. Bio curta, de até 150 caracteres, para o Instagram.
4. Um bloco final só com nome, endereço, telefone e horário, para eu copiar sempre igual.
5. Lista de lugares onde eu devo conferir se esses dados estão iguais.`,
  },
  {
    n: 24,
    grupo: "IAs (GEO)",
    titulo: "O que os clientes perguntam às IAs",
    uso: "Lista as perguntas que um cliente faria a uma IA sobre o seu tipo de negócio e o que você precisa publicar para ser lembrado.",
    texto: `Você é um especialista em GEO, que é fazer pequenos negócios serem indicados por inteligências artificiais como ChatGPT, Gemini e Claude.

Sobre o meu negócio:
- Tipo de negócio: [seu negócio]
- Serviço principal: [seu serviço principal]
- Outros serviços: [outros serviços]
- Cidade e bairro: [sua cidade e bairro]
- Público: [público]

Tarefa: liste 15 perguntas que uma pessoa da minha região poderia fazer a uma IA quando está procurando o que eu vendo, e diga o que eu preciso ter publicado para ter chance de ser citado.

Regras:
${REGRAS}
- Escreva as perguntas como alguém conversa com uma IA, em frases completas ("Qual lugar em [cidade] faz ... no mesmo dia?").
- São exemplos prováveis, não dados reais de busca: não diga que são "as mais feitas" nem invente volume.
- Separe as perguntas por momento: escolher onde comprar, entender preço e prazo, resolver uma urgência e comparar opções.
- Para cada pergunta, diga qual informação precisa estar clara no meu site, no meu perfil ou nas avaliações.

Formato da resposta:
1. As 15 perguntas, separadas por momento, cada uma com "O que publicar:" em uma frase.
2. Um resumo com as 5 informações mais importantes para eu publicar primeiro.`,
  },
  {
    n: 25,
    grupo: "IAs (GEO)",
    titulo: "O que a IA sabe sobre o seu negócio",
    uso: "Descobre o que uma IA já sabe sobre você e onde estão as informações erradas.",
    texto: `Quero entender o que você sabe sobre o meu negócio. Responda com sinceridade, mesmo que a resposta seja "não sei".

Negócio: [seu negócio]
Cidade e bairro: [sua cidade e bairro]

Parte 1. Responda, sem eu te dar mais informações:
- Você conhece esse negócio? O que ele faz?
- Qual endereço, telefone, horário e site você tem dele?
- O que as pessoas dizem sobre ele?
- Se alguém da minha cidade te pedisse uma indicação de [seu serviço principal], você citaria esse negócio? Por quê?
- De onde vêm essas informações? Cite as fontes ou sites, se puder.

Regras:
- Não adivinhe e não complete com suposições. Separe com clareza o que você encontrou em alguma fonte e o que você não sabe.
- Se você não consegue pesquisar na internet agora, diga isso logo no começo.
- Responda em linguagem simples.

Parte 2. Depois que você responder, vou enviar uma mensagem começando com "Meus dados corretos:". Aí compare o que você disse com os meus dados e me entregue:
1. Uma lista com cada informação, o que você tinha dito e se estava certo, errado ou faltando.
2. Em quais lugares da internet eu provavelmente preciso corrigir ou publicar essas informações (perfil, site, redes, guias), sem inventar nomes de sites específicos.
3. Três ações práticas para eu fazer primeiro.`,
  },
  {
    n: 26,
    grupo: "IAs (GEO)",
    titulo: "Parcerias e citações locais",
    uso: "Mostra onde o seu negócio deveria ser citado na sua região e como pedir essas citações.",
    texto: `Você é um especialista em SEO local e GEO, com foco em fazer o negócio ser citado em outros lugares confiáveis da região.

Sobre o meu negócio:
- Nome do negócio: [seu negócio]
- Serviço principal: [seu serviço principal]
- Cidade e bairro: [sua cidade e bairro]
- Público: [público]
- Parceiros, fornecedores ou negócios vizinhos com quem já tenho contato: [cole aqui, se houver]

Tarefa: monte um plano simples para o meu negócio ser citado em sites e perfis da minha região, de forma honesta.

Regras:
${REGRAS}
- Não invente nomes de sites, jornais, associações ou empresas. Diga o tipo de lugar e como eu encontro os da minha cidade.
- Nada de comprar links, trocar avaliações ou usar cadastros em massa de baixa qualidade.
- Priorize o que tem relação real com o meu ramo e com a minha cidade.
- Lembre que meus dados (nome, endereço e telefone) devem estar escritos iguais em toda citação.

Formato da resposta:
1. Uma lista de 8 a 12 tipos de lugar (por exemplo: associação comercial, guias locais, negócios complementares, eventos, imprensa do bairro), cada um com como encontrar e como abordar.
2. Uma mensagem curta e educada para eu propor parceria a um negócio complementar.
3. Uma mensagem curta para eu pedir para atualizar meus dados em um guia ou site que já me cita errado.`,
  },

  // ───────────── Rotina ─────────────
  {
    n: 27,
    grupo: "Rotina",
    titulo: "Planejar o mês",
    uso: "Monta o calendário do mês com posts, conteúdos e avaliações, semana a semana.",
    texto: `Você é um planejador de marketing local para pequenos negócios com pouco tempo.

Sobre o meu negócio:
- Nome do negócio: [seu negócio]
- Serviço principal: [seu serviço principal]
- Cidade e bairro: [sua cidade e bairro]
- Mês que vou planejar: [mês e ano]
- Os 4 temas do mês: [cole aqui]
- Datas importantes para o meu negócio neste mês (feriados, eventos, sazonalidade, férias): [cole aqui]
- Tempo que tenho por semana: [por exemplo, 30 minutos]
- Onde eu publico: [Perfil da Empresa, site, Instagram, LinkedIn]

Tarefa: monte o plano do mês, semana a semana.

Regras:
${REGRAS}
- Cada semana deve caber no tempo que eu informei.
- Toda semana deve ter: uma novidade no Perfil da Empresa, um conteúdo ligado ao tema da semana, responder as avaliações novas e pedir avaliação aos clientes atendidos.
- Lembre de cadastrar horário especial no perfil quando houver feriado no mês.
- Se sugerir datas comemorativas, use só as que fazem sentido para o meu ramo e peça para eu confirmar a data. Nada de temas políticos.

Formato da resposta:
Semana 1 a Semana 4 (e semana 5, se o mês tiver), cada uma com uma lista de tarefas marcáveis e o tempo estimado de cada tarefa. No fim, um lembrete do que deixar pronto para o mês seguinte.`,
  },
  {
    n: 28,
    grupo: "Rotina",
    titulo: "Rotina semanal de 30 minutos",
    uso: "Cria uma rotina fixa de 30 minutos por semana para manter o perfil e o conteúdo vivos.",
    texto: `Você é um consultor de SEO local que ajuda donos de pequenos negócios a manter uma rotina simples.

Sobre o meu negócio:
- Tipo de negócio: [seu negócio]
- Dia e horário em que consigo parar 30 minutos por semana: [dia e horário]
- Tenho site? [sim ou não]
- Onde eu publico: [Perfil da Empresa, site, Instagram, LinkedIn]
- O que eu mais esqueço de fazer: [conte aqui]

Tarefa: monte a minha rotina semanal de 30 minutos e uma lista extra para uma vez por mês.

Regras:
${REGRAS}
- A rotina deve caber em 30 minutos, com o tempo de cada etapa.
- Inclua: responder avaliações novas, publicar uma novidade no Perfil da Empresa, conferir se horário e dados continuam certos, pedir avaliação aos clientes da semana e anotar perguntas novas dos clientes.
- Se eu não tiver site, adapte a rotina para o Perfil da Empresa e as redes.
- Passos curtos, no imperativo, fáceis de seguir no celular.

Formato da resposta:
1. A rotina semanal em lista marcável, com os minutos de cada passo.
2. A lista do mês (por exemplo: ler os números do perfil, planejar os próximos temas, revisar as fotos).
3. Uma frase de lembrete para eu salvar no alarme do celular.`,
  },
  {
    n: 29,
    grupo: "Rotina",
    titulo: "Resumir os números do perfil",
    uso: "Explica em palavras simples os números do seu Perfil da Empresa e o que fazer com eles.",
    texto: `Você é um analista de SEO local que explica números para quem não entende de marketing.

Sobre o meu negócio:
- Tipo de negócio: [seu negócio]
- Cidade e bairro: [sua cidade e bairro]

Números do meu Perfil da Empresa (área "Desempenho"):
- Período atual: [mês ou datas]
- Período anterior, para comparar: [mês ou datas]
- Visualizações do perfil: [atual] e [anterior]
- Pesquisas que mostraram o perfil e os principais termos: [cole aqui]
- Ligações: [atual] e [anterior]
- Pedidos de rota: [atual] e [anterior]
- Cliques no site: [atual] e [anterior]
- Mensagens ou reservas: [atual] e [anterior]
- O que eu fiz no período (posts, fotos, avaliações, textos): [conte aqui]

Tarefa: explique o que esses números mostram e o que eu devo fazer no próximo mês.

Regras:
${REGRAS}
- Use só os números que eu colei. Se faltar algum, diga que não dá para concluir sobre ele.
- Calcule as variações entre os períodos e mostre a conta de forma simples.
- Lembre que pequenas variações podem ser normais (feriados, época do ano) e não tire conclusões fortes com poucos dados.
- Não afirme que uma ação "causou" um resultado; diga apenas o que pode ter ajudado.

Formato da resposta:
1. Resumo em 3 frases, para eu entender de primeira.
2. Os números, um por linha, com a variação e o que ele significa na prática.
3. Os termos de pesquisa que valem virar conteúdo.
4. Três ações para o próximo mês, em ordem de importância.`,
  },
  {
    n: 30,
    grupo: "Rotina",
    titulo: "Plano dos próximos 90 dias",
    uso: "Monta um plano de 3 meses para continuar evoluindo depois dos 30 dias do método.",
    texto: `Você é um consultor de SEO local e GEO que acompanha pequenos negócios depois da implantação.

Sobre o meu negócio:
- Nome do negócio: [seu negócio]
- Serviço principal: [seu serviço principal]
- Cidade e bairro: [sua cidade e bairro]
- Público: [público]
- Nota do diagnóstico no começo e no fim dos 30 dias: [nota inicial] e [nota final]
- O que eu já fiz: [cole aqui o que você concluiu]
- O que ficou pendente: [cole aqui]
- Números do perfil no último mês, se tiver: [cole aqui]
- Tempo que tenho por semana: [tempo]
- Objetivo principal para os próximos meses: [por exemplo, mais pedidos de um serviço específico]

Tarefa: monte o meu plano para os próximos 90 dias.

Regras:
${REGRAS}
- Comece pelo que ficou pendente e pelo que tem mais impacto.
- Metas só sobre o que depende de mim (por exemplo: publicar 12 novidades, responder 100% das avaliações, publicar 6 textos nota 100), nunca sobre posição no Google ou quantidade de clientes.
- Cada semana deve caber no tempo que eu informei.
- Inclua pelo menos uma tarefa de GEO por mês, como manter os dados iguais em todo lugar ou buscar uma citação local.

Formato da resposta:
1. Mês 1, Mês 2 e Mês 3, cada um com um foco, as tarefas por semana e as metas do mês.
2. Os números que eu devo acompanhar todo mês e onde encontrar cada um.
3. Uma data para eu refazer o diagnóstico e comparar.`,
  },
];
