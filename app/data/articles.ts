export type Article = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  reading: string;
  publishedAtIso?: string;
  updatedAtIso?: string;
  imagePosition: string;
  coverUrl?: string;
  authorName?: string;
  authorBlog?: boolean;
  featured?: boolean;
  series?: { name: string; order: number; total: number };
  content: {
    heading?: string;
    paragraphs: string[];
    image?: { src: string; alt: string; caption?: string };
  }[];
};

export const articles: Article[] = [
  {
    slug: "viajar-depois-dos-50-a-vida-nao-precisa-esperar",
    category: "Vida sobre rodas",
    title: "Viajar depois dos 50: a vida não precisa esperar",
    excerpt: "A estrada não exige uma vida perfeita. Ela pode começar perto de casa, com o carro que você já tem e a decisão de não adiar mais o que faz bem.",
    date: "1º de outubro de 2026",
    reading: "6 min",
    imagePosition: "center 52%",
    coverUrl: "/assets/visual/viajar-depois-dos-50.webp",
    authorName: "Sávio Antonio Americano",
    authorBlog: true,
    featured: true,
    content: [
      {
        paragraphs: [
          "Existe um momento da vida em que a palavra depois começa a incomodar.",
          "Depois que o trabalho acalmar. Depois que as contas diminuírem. Depois que os filhos crescerem. Depois que houver mais tempo, mais dinheiro, mais coragem ou menos medo.",
          "Durante anos, esse depois parece prudência. Até o dia em que percebemos que ele também pode ser uma forma silenciosa de adiamento. A vida continua passando enquanto esperamos a combinação perfeita de condições que talvez nunca chegue.",
          "Viajar depois dos 50 pode nascer justamente dessa percepção. Não como fuga, prêmio ou despedida, mas como uma escolha de presença. Ainda há muito mundo para conhecer e, talvez pela primeira vez, também exista maturidade para enxergá-lo sem tanta pressa.",
        ],
      },
      {
        heading: "A viagem possível vale mais que a viagem perfeita",
        paragraphs: [
          "Quando pensamos em viajar, é fácil imaginar férias longas, passagens caras e destinos distantes. Mas a maioria das viagens realizadas pelos brasileiros é curta. A edição de 2026 da revista Tendências do Turismo informa que 61% delas duram até seis dias.",
          "Esse dado ajuda a desmontar uma ideia que nos paralisa: a de que só vale a pena sair se for para fazer algo grandioso. Uma noite numa cidade vizinha, um fim de semana na serra ou dois dias próximos ao mar podem renovar o olhar de uma maneira que nenhuma promessa para o futuro consegue fazer.",
          "A estrada possível talvez esteja a cem quilômetros de casa. Pode começar no carro que já está na garagem, com uma mala pequena, café na garrafa e um destino simples escolhido com cuidado.",
        ],
      },
      {
        heading: "Depois dos 50, não começamos do zero",
        paragraphs: [
          "Chegamos a essa fase carregando repertório. Aprendemos a reconhecer o que nos faz bem, a desconfiar do excesso e a dar valor ao conforto que realmente importa. Sabemos que uma viagem bonita não depende de cumprir vinte atrações por dia.",
          "Talvez agora seja mais interessante conversar com quem vive no lugar, caminhar sem relógio, descobrir uma comida feita com calma e permanecer um pouco mais diante de uma paisagem. A maturidade pode trocar a ansiedade de colecionar destinos pela alegria de viver cada experiência.",
          "Também conhecemos melhor nossos limites. Planejar pausas, escolher hospedagens ou pontos de apoio adequados, cuidar da saúde, evitar dirigir cansado e adaptar o ritmo fazem parte da liberdade. Cuidado não diminui a aventura. Cuidado permite que ela continue.",
        ],
      },
      {
        heading: "Começar pequeno é começar de verdade",
        paragraphs: [
          "Você não precisa comprar um motorhome antes da primeira viagem. Não precisa dominar todos os aplicativos, ter equipamentos sofisticados ou conhecer cada estrada do Brasil. Precisa apenas preparar uma experiência compatível com a sua realidade atual.",
          "Escolha um destino próximo. Planeje a chegada ainda com luz natural. Confira o veículo, o clima, os documentos e onde vai dormir. Deixe uma alternativa salva. Viaje por pouco tempo e observe como você se sente.",
          "Na volta, faça três perguntas: o que me fez bem, o que me cansou e o que eu faria diferente? Essas respostas valem mais do que qualquer lista genérica. Elas começam a revelar o seu jeito de viajar.",
        ],
      },
      {
        heading: "Talvez o tempo seja agora",
        paragraphs: [
          "Existe algo profundamente revigorante em acordar num lugar diferente e perceber que fomos nós que escolhemos estar ali. A paisagem muda, a conversa muda, o silêncio muda. E alguma coisa dentro da gente também encontra espaço para mudar.",
          "Viajar depois dos 50 não significa tentar recuperar o tempo perdido. Significa reconhecer o valor do tempo presente.",
          "Você não precisa abandonar sua história para começar uma nova rota. Tudo o que viveu até aqui viaja junto, transformado em experiência, prudência e vontade. A estrada não pergunta a sua idade. Ela apenas se abre quando você decide seguir.",
          "Escolha uma data. Escolha um lugar possível. Prepare o necessário e vá. A vida não precisa esperar pela versão perfeita de você.",
        ],
      },
    ],
  },
  {
    slug: "mudar-de-paisagem-mudar-por-dentro",
    category: "Vida sobre rodas",
    title: "Mudar de paisagem, mudar por dentro",
    excerpt: "Viajar abre janelas, renova o olhar e nos lembra que sempre existem outras maneiras de viver.",
    date: "1º de outubro de 2026",
    reading: "4 min",
    imagePosition: "center 54%",
    coverUrl: "/assets/visual/mudar-de-paisagem-mudar-por-dentro.webp",
    authorName: "Sávio Antonio Americano",
    authorBlog: true,
    featured: true,
    content: [
      {
        paragraphs: [
          "Às vezes, tudo o que a gente precisa é sair um pouco do caminho de sempre. Trocar a paisagem, conhecer um lugar novo, experimentar outros sabores e observar a vida acontecendo de um jeito diferente.",
          "Mudar pode começar assim, de maneira simples. Uma estrada que ainda não percorremos, uma conversa inesperada, um amanhecer visto de outra janela. De repente, percebemos que o mundo é muito maior do que a rotina que conhecemos e que existem muitas maneiras possíveis de viver.",
          "Viajar tem essa capacidade bonita de abrir janelas. A gente encontra pessoas, costumes e histórias que talvez nunca imaginasse conhecer. E, enquanto descobre o mundo lá fora, também acaba encontrando novas partes de si mesmo.",
        ],
      },
      {
        heading: "O convite para mudar",
        paragraphs: [
          "Há um poema de que gosto muito: **Mude**, de Edson Marques, interpretado por Simone Spoladore no CD *Filtro Solar*, de Pedro Bial. É um texto que permanece comigo porque transforma a mudança em convite. Um convite para rever caminhos, experimentar, renovar ideias e não permitir que a vida fique presa ao que sempre foi.",
          "Talvez seja justamente isso que uma viagem desperte. Quando deixamos por alguns dias os mesmos horários, lugares e referências, começamos a enxergar com mais clareza aquilo que levamos conosco. Algumas certezas perdem peso. Outras ganham sentido. Certas preocupações parecem menores quando vistas diante de uma estrada aberta ou de um horizonte que nunca tínhamos contemplado.",
        ],
      },
      {
        heading: "Existem muitas formas de viver",
        paragraphs: [
          "Conhecer outros lugares também significa conhecer outras escolhas. Há pessoas que vivem com menos pressa, comunidades que preservam hábitos simples e viajantes que descobriram um ritmo mais próximo daquilo em que acreditam. Não precisamos copiar nenhuma dessas vidas. Basta permitir que elas ampliem a nossa visão.",
          "Essa descoberta é libertadora. Percebemos que mudar de ideia não é perder o rumo. É reconhecer que aprendemos algo novo. Mudar de rota não é fracassar. É escolher um caminho que agora combina melhor conosco. E começar outra vez pode ser uma das formas mais bonitas de continuar.",
        ],
      },
      {
        heading: "Voltar com um novo olhar",
        paragraphs: [
          "No fim, viajar não é apenas chegar a outro destino. É voltar um pouco diferente, com o coração mais desperto, a mente mais aberta e aquela vontade boa de continuar descobrindo.",
          "Nem toda mudança precisa ser enorme. Às vezes, ela cabe em um fim de semana, numa conversa, numa pequena escolha ou na decisão de olhar para a própria vida com mais curiosidade e menos medo.",
          "Mudar de paisagem pode ser o primeiro passo para mudar por dentro. Que a gente nunca perca a coragem de seguir por novos caminhos e a alegria de perceber tudo o que ainda pode florescer em nós.",
        ],
      },
    ],
  },
  {
    slug: "antes-do-motorhome-como-viver-a-estrada",
    category: "Comece aqui",
    title: "Antes do motorhome, existe uma pergunta: como você quer viver a estrada?",
    excerpt: "O sonho não começa escolhendo uma van. Começa entendendo por que você quer partir.",
    date: "10 de agosto de 2026",
    reading: "5 min",
    imagePosition: "center 58%",
    coverUrl: "/assets/visual/primeiro-motorhome/como-viver-a-estrada.webp",
    authorName: "Sávio Americano",
    authorBlog: true,
    featured: true,
    series: { name: "Meu Primeiro Motorhome", order: 1, total: 10 },
    content: [
      { paragraphs: [
        "Quando alguém começa a sonhar com um motorhome, é quase inevitável abrir a internet e começar a procurar veículos. Van longa ou curta? Sprinter, Ducato ou Master? Cama fixa? Banheiro? Energia solar? Geladeira grande?",
        "Mas talvez nenhuma dessas seja a primeira pergunta.",
        "**Que vida você imagina vivendo dentro desse motorhome?**",
        "O guia *Motor Home do Zero* começa justamente pelo propósito, pelo estilo de viagem, pelas pessoas que utilizarão o espaço, pela duração das viagens e pelo clima que será enfrentado. Só depois começa a falar do veículo propriamente dito.",
        "E isso faz muito sentido. Um motorhome para um casal que pretende viajar aos finais de semana pela Serra da Mantiqueira é completamente diferente daquele pensado para alguém que pretende passar meses atravessando o Brasil.",
        "Da mesma forma, quem pretende trabalhar remotamente precisa considerar internet, energia, ergonomia e silêncio. Uma família com criança terá outras prioridades. Quem viaja com um cachorro terá outras ainda.",
      ] },
      { heading: "Antes de procurar o veículo, imagine a viagem", paragraphs: [
        "Você pretende permanecer muito tempo parado ou mudar de lugar todos os dias? Prefere campings estruturados ou lugares mais isolados? Gosta de cozinhar ou pretende comer principalmente fora? Banho quente todos os dias é indispensável? Pretende trabalhar durante a viagem? Levará bicicletas, equipamentos de trilha, pranchas ou ferramentas? Viajará no verão, inverno ou durante o ano inteiro?",
        "Parece apenas uma conversa sobre estilo de vida, mas essas respostas acabam determinando praticamente todo o projeto.",
      ] },
      { heading: "O perigo de construir o motorhome dos outros", paragraphs: [
        "Existe uma armadilha comum nesse universo: assistir a dezenas de vídeos e começar a desejar tudo aquilo que aparece neles. Ar-condicionado, forno, micro-ondas, televisão, banheiro completo, cama enorme, geladeira grande, centenas de litros de água.",
        "Mas cada equipamento ocupa espaço, acrescenta peso, consome energia e aumenta o custo do projeto. Aquilo que é indispensável para outro viajante pode ser completamente inútil para você.",
        "Por isso, antes da lista de equipamentos, faça uma lista de experiências. Escreva: “Quero meu motorhome porque…”. Depois: “Imagino minhas viagens assim…”. E finalmente: “Para que essa viagem seja confortável para mim, preciso de…”.",
        "Talvez você descubra que precisa de muito menos do que imaginava. Ou talvez perceba exatamente o contrário. Não existe resposta certa. Existe a resposta coerente com a sua vida.",
      ] },
      { heading: "Dica Rota Plena", paragraphs: [
        "Antes de comprar qualquer veículo, responda: com quem vou viajar? Por quanto tempo normalmente viajarei? Onde pretendo dormir? Que atividades quero fazer durante a viagem? O que considero conforto indispensável?",
        "**O motorhome começa quando o sonho deixa de ser apenas uma imagem bonita e começa a ganhar propósito. E talvez seja justamente aí que a estrada realmente começa.**",
      ] },
    ],
  },
  {
    slug: "qual-motorhome-combina-com-voce",
    category: "Comece aqui",
    title: "Qual motorhome combina com a sua maneira de viajar?",
    excerpt: "Antes de escolher equipamentos, escolha prioridades.",
    date: "10 de agosto de 2026",
    reading: "5 min",
    imagePosition: "center 52%",
    coverUrl: "/assets/visual/primeiro-motorhome/escolher-prioridades.webp",
    authorName: "Sávio Americano",
    authorBlog: true,
    series: { name: "Meu Primeiro Motorhome", order: 2, total: 10 },
    content: [
      { paragraphs: [
        "Existe uma frase importante para quem está planejando um motorhome: não tente colocar uma casa inteira dentro de um veículo.",
        "O segredo está em descobrir o que realmente precisa estar ali. O guia propõe separar aquilo que é essencial daquilo que é apenas desejável e relacionar essas escolhas ao número de viajantes, duração da viagem, clima e rotina.",
        "É uma distinção aparentemente simples, mas capaz de economizar muito dinheiro e muitos quilos. Para algumas pessoas, banheiro é essencial. Para outras, pode ser dispensável. Alguém que pretende permanecer quinze dias longe de estrutura externa provavelmente valorizará reservatórios maiores, baterias e geração de energia. Quem utiliza o veículo principalmente em campings talvez não precise da mesma autonomia.",
      ] },
      { heading: "Pense em um dia inteiro", paragraphs: [
        "Uma boa maneira de entender suas necessidades é imaginar um dia dentro do futuro motorhome. Você acorda. Onde dormiu? Precisa desmontar a cama para tomar café? Onde coloca a roupa? Onde escova os dentes? Vai trabalhar? Precisa de mesa? Vai cozinhar? Onde ficam panelas e alimentos? Vai tomar banho? Onde a roupa molhada ficará? À noite, precisa rearrumar todo o ambiente para dormir?",
        "Esse exercício revela necessidades que fotos bonitas dificilmente mostram.",
      ] },
      { heading: "O clima também viaja com você", paragraphs: [
        "Viajar principalmente para praias exige preocupações diferentes de quem pretende frequentar serras e regiões frias. Ventilação, isolamento, aquecimento, roupas, armazenamento e consumo energético mudam conforme o clima. Até mesmo a quantidade de tempo passada dentro do veículo muda.",
        "Em um dia agradável, provavelmente estaremos do lado de fora. Em três dias seguidos de chuva, descobriremos imediatamente se o interior realmente funciona.",
      ] },
      { heading: "Menor também pode significar mais liberdade", paragraphs: [
        "Existe ainda um equilíbrio importante entre espaço interno e mobilidade. Veículos maiores oferecem conforto e armazenamento, mas também podem significar maior dificuldade para estacionar, circular em determinadas regiões e acessar certos destinos. Já veículos menores exigem concessões internas, porém frequentemente proporcionam maior mobilidade.",
        "Não existe vencedor nessa disputa. Existe aquilo que combina melhor com seu jeito de viajar.",
      ] },
      { heading: "Faça três listas", paragraphs: [
        "Antes de começar seu projeto, experimente dividir uma folha em três partes: Indispensável — sem isso minha viagem perde sentido ou se torna impraticável. Importante — melhora muito minha experiência, mas posso buscar alternativas. Desejável — seria ótimo ter se houver espaço, peso e orçamento.",
        "Depois revise. Você provavelmente descobrirá que algumas coisas mudaram de categoria. E isso é ótimo. Projetar um motorhome também é aprender a distinguir conforto de excesso.",
      ] },
      { heading: "Dica Rota Plena", paragraphs: [
        "Crie suas três listas — indispensável, importante e desejável — antes de comparar modelos, equipamentos ou layouts.",
        "**No final, liberdade talvez não seja carregar tudo. Talvez seja perceber exatamente o quanto precisamos para seguir viagem.**",
      ] },
    ],
  },
  {
    slug: "escolhendo-o-veiculo-certo-para-motorhome",
    category: "Veículo e documentação",
    title: "Escolhendo o veículo certo: não compre o motorhome antes de entender a base",
    excerpt: "O veículo-base determinará praticamente tudo que virá a seguir.",
    date: "10 de agosto de 2026",
    reading: "5 min",
    imagePosition: "center 55%",
    coverUrl: "/assets/visual/primeiro-motorhome/escolher-veiculo.webp",
    authorName: "Sávio Americano",
    authorBlog: true,
    series: { name: "Meu Primeiro Motorhome", order: 3, total: 10 },
    content: [
      { paragraphs: [
        "A ansiedade de começar pode fazer muita gente comprar primeiro e pensar depois. Mas o veículo-base determinará praticamente tudo que virá a seguir.",
        "O guia recomenda comparar tipos de veículo e, antes da compra, verificar estado mecânico, espaço interno, capacidade de carga, documentação, histórico e possibilidades de regularização da transformação. Essa talvez seja uma das etapas nas quais menos vale a pena agir por impulso.",
      ] },
      { heading: "O veículo precisa servir à viagem", paragraphs: [
        "Antes de apaixonar-se por um modelo, avalie algumas questões muito práticas: altura interna, comprimento útil, largura, acesso lateral e traseiro, capacidade de carga, dirigibilidade, facilidade de manutenção, possibilidade de estacionamento e disponibilidade de peças e assistência.",
        "Uma excelente oportunidade de compra pode se transformar em um péssimo projeto se o veículo não atender ao uso imaginado.",
      ] },
      { heading: "Mecânica primeiro, decoração depois", paragraphs: [
        "Um motorhome bonito parado na oficina continua sendo um motorhome parado. Motor, freios, pneus e suspensão merecem atenção antes de qualquer investimento em revestimento, móveis ou acessórios.",
        "Sempre que possível, faça uma avaliação independente com profissional de confiança antes da aquisição. Considere também sinais de corrosão, vazamentos, reparos anteriores e histórico de manutenção. O investimento em uma boa avaliação pré-compra costuma ser insignificante perto do custo de descobrir problemas estruturais ou mecânicos depois.",
      ] },
      { heading: "Conheça o peso", paragraphs: [
        "Outra questão frequentemente esquecida é a capacidade de carga. O veículo vazio já possui determinado peso. A ele serão acrescentados estrutura, isolamento, móveis, baterias, reservatórios, água, equipamentos, alimentos, bagagem e ocupantes. Cada escolha pesa. Literalmente.",
        "Por isso, um projeto responsável precisa considerar desde o início quanto ainda poderá ser acrescentado ao veículo.",
      ] },
      { heading: "Documentação não deve ficar para o final", paragraphs: [
        "O guia também chama atenção para documentação, histórico e planejamento da regularização antes das modificações. Essa orientação é especialmente importante. As regras aplicáveis devem ser verificadas junto aos órgãos competentes e profissionais habilitados antes da transformação.",
        "Improvisar primeiro e tentar regularizar depois pode resultar em retrabalho, despesas e até impossibilidade de manter determinadas alterações.",
      ] },
      { heading: "Dica Rota Plena", paragraphs: [
        "Antes de comprar, crie quatro checklists: mecânica, estrutura, documentação e adequação ao seu estilo de viagem.",
        "**Um veículo não precisa ser perfeito. Mas você precisa saber exatamente o que está comprando. O melhor motorhome começa com uma base confiável para levar você até onde deseja chegar.**",
      ] },
    ],
  },
  {
    slug: "layout-de-motorhome-que-funciona-para-voce",
    category: "Projeto e layout",
    title: "O layout perfeito não existe — existe o layout que funciona para você",
    excerpt: "Antes de cortar madeira, teste a vida real dentro do espaço.",
    date: "10 de agosto de 2026",
    reading: "5 min",
    imagePosition: "center 50%",
    coverUrl: "/assets/visual/primeiro-motorhome/layout-motorhome.webp",
    authorName: "Sávio Americano",
    authorBlog: true,
    series: { name: "Meu Primeiro Motorhome", order: 4, total: 10 },
    content: [
      { paragraphs: [
        "Depois de comprar a van, aparece uma tentação quase irresistível: começar a construir. Mas uma fita crepe pode ser mais valiosa nesse momento do que uma serra.",
        "Entre os passos de planejamento interno, o guia insiste em planta-base, medições reais, identificação de portas e obstáculos, circulação, cama, cozinha, armazenamento, banheiro e teste do layout em tamanho real antes da execução. Essa provavelmente é uma das melhores recomendações de todo o processo.",
      ] },
      { heading: "Desenhe o vazio primeiro", paragraphs: [
        "Antes de colocar qualquer móvel, desenhe aquilo que já existe: portas, janelas, caixas de roda, colunas, degraus, curvas da carroceria e passagens. Somente depois comece a ocupar o espaço.",
        "O interior de uma van raramente é perfeitamente reto, e centímetros aparentemente irrelevantes no desenho podem fazer muita diferença na realidade.",
      ] },
      { heading: "Circulação também é um equipamento", paragraphs: [
        "Muitas plantas ficam lindas vistas de cima. Até alguém precisar passar entre a cama e a cozinha, abrir uma gaveta, acessar um compartimento técnico ou levantar durante a madrugada enquanto outra pessoa está dormindo. Por isso, circulação precisa ser projetada.",
      ] },
      { heading: "A cama é uma decisão enorme", paragraphs: [
        "Cama fixa oferece praticidade. Camas conversíveis economizam espaço. Configurações longitudinais e transversais aproveitam o veículo de formas diferentes. Nenhuma é universalmente melhor.",
        "**Quantas vezes por dia eu estou disposto a montar e desmontar minha cama?**",
        "Essa resposta pode valer mais do que dezenas de plantas encontradas na internet.",
      ] },
      { heading: "Faça um motorhome de papelão", paragraphs: [
        "Antes de cortar madeira, use fita crepe no piso. Marque cama, bancada, armários e corredor. Empilhe caixas aproximadamente na altura prevista dos móveis. Depois simule a vida: caminhe, sente, deite, abra portas imaginárias, cozinhe imaginariamente, passe uma pessoa pela outra.",
        "Esse simples teste pode revelar erros que custariam caro depois.",
      ] },
      { heading: "O layout deve servir à rotina", paragraphs: [
        "Não pergunte apenas “Cabe?”. Pergunte “Funciona?”. É uma diferença enorme. Motorhome não é fotografia. É movimento: levantar, guardar, abrir, fechar, cozinhar, dormir, trabalhar, trocar roupa e encontrar alguma coisa no escuro.",
      ] },
      { heading: "Dica Rota Plena", paragraphs: [
        "Teste o layout em escala real com fita crepe e caixas antes de comprar ou construir qualquer módulo.",
        "**O melhor layout provavelmente não será aquele que impressionará mais pessoas quando você abrir a porta. Será aquele que, depois de vinte dias viajando, você quase não perceberá, porque tudo estará exatamente onde precisa estar.**",
      ] },
    ],
  },
  {
    slug: "quanto-custa-realizar-o-sonho-do-motorhome",
    category: "Planejamento financeiro",
    title: "Quanto custa realizar o sonho? O orçamento que protege o projeto",
    excerpt: "Não some apenas peças e equipamentos. Pense no projeto inteiro.",
    date: "10 de agosto de 2026",
    reading: "4 min",
    imagePosition: "center 50%",
    coverUrl: "/assets/visual/primeiro-motorhome/orcamento-motorhome.webp",
    authorName: "Sávio Americano",
    authorBlog: true,
    series: { name: "Meu Primeiro Motorhome", order: 5, total: 10 },
    content: [
      { paragraphs: [
        "Existe um erro perigoso ao calcular o preço de um motorhome: somar veículo, madeira, bateria e equipamentos e imaginar que esse será o custo final. Quase nunca é.",
        "O guia dedica vários passos ao orçamento total, divisão por etapas, reserva para imprevistos, sequência de compras e ferramentas. A lógica é muito boa: não pense apenas no preço das peças. Pense no projeto inteiro.",
      ] },
      { heading: "Divida o orçamento", paragraphs: [
        "Uma organização possível é separar: veículo; revisão mecânica; documentação; estrutura; isolamento; elétrica; hidráulica; móveis; acabamentos; equipamentos; ferramentas; mão de obra; acessórios; e reserva para imprevistos.",
        "Isso permite visualizar melhor para onde o dinheiro está indo e evita que os gastos invisíveis apareçam apenas quando o caixa já acabou.",
      ] },
      { heading: "Crie uma reserva", paragraphs: [
        "Projetos reais revelam problemas reais: um componente que não encaixa, uma manutenção que não estava prevista, uma peça substituída, um frete inesperado, um serviço profissional adicional.",
        "Por isso, gastar 100% do orçamento planejado antes da conclusão é arriscado. A reserva não é dinheiro sobrando. Ela faz parte do orçamento.",
      ] },
      { heading: "Compre na ordem certa", paragraphs: [
        "Promoções são sedutoras. Mas comprar algo apenas porque está barato pode significar descobrir meses depois que aquele equipamento não cabe, não atende ao projeto ou exige alterações em outras etapas.",
        "Uma sequência mais racional costuma partir de: veículo → estrutura → sistemas → móveis → acabamento → acessórios.",
      ] },
      { heading: "O projeto mais caro é aquele feito duas vezes", paragraphs: [
        "Retrabalho custa material, mão de obra e tempo. Por isso, medir duas vezes e comprar uma pode ser uma excelente regra. Outra ainda melhor: planejar duas vezes e construir uma.",
        "O objetivo não deveria ser criar o motorhome mais barato possível, nem o mais sofisticado. Deveria ser chegar ao melhor equilíbrio entre aquilo que você deseja, aquilo que realmente usará e aquilo que consegue manter.",
      ] },
      { heading: "Dica Rota Plena", paragraphs: [
        "Monte o orçamento por categorias e preserve uma reserva específica para imprevistos e retrabalho.",
        "**Liberdade financeira também faz parte da viagem. Não adianta construir uma casa sobre rodas tão cara que depois não sobre dinheiro para colocar combustível nela.**",
      ] },
    ],
  },
  {
    slug: "estrutura-isolamento-motorhome-o-que-ninguem-ve",
    category: "Construção do motorhome",
    title: "O que ninguém vê também importa",
    excerpt: "Estrutura, isolamento, piso, paredes e teto são parte do conforto que você sentirá depois.",
    date: "10 de agosto de 2026",
    reading: "4 min",
    imagePosition: "center 55%",
    coverUrl: "/assets/visual/primeiro-motorhome/estrutura-isolamento.webp",
    authorName: "Sávio Americano",
    authorBlog: true,
    series: { name: "Meu Primeiro Motorhome", order: 6, total: 10 },
    content: [
      { paragraphs: [
        "Quando observamos um motorhome pronto, vemos madeira, iluminação, tecidos, bancada e decoração. Mas grande parte da qualidade daquele veículo está escondida.",
        "O guia dedica uma sequência inteira à preparação interna, identificação das áreas estruturais, isolamento térmico e acústico, composição do piso, paredes e teto. São etapas pouco fotogênicas e extremamente importantes.",
      ] },
      { heading: "Respeite a estrutura do veículo", paragraphs: [
        "Antes de cortar, perfurar ou modificar qualquer parte, é necessário compreender onde estão colunas, reforços, pontos estruturais e sistemas originais. Alterações estruturais não são lugar para improvisação. Quando houver dúvida, procure orientação técnica adequada.",
      ] },
      { heading: "Isolamento é conforto invisível", paragraphs: [
        "Calor, frio, ruído e condensação podem transformar uma viagem agradável em desconforto permanente. O isolamento precisa considerar o clima em que o veículo será utilizado, ventilação, umidade e as limitações físicas existentes.",
        "E existe uma questão fundamental: isolamento não substitui ventilação. Uma casa sobre rodas também precisa respirar.",
      ] },
      { heading: "Pense nas instalações antes de fechar", paragraphs: [
        "Antes de revestir paredes e teto, imagine tudo que precisará passar por trás deles: cabos, tubulações, reforços, pontos de fixação e esperas.",
        "O guia recomenda registrar visualmente essas rotas antes de fechar as superfícies, criando memória para futuras manutenções. Fotografe tudo. Meses depois, uma fotografia indicando exatamente por onde passa um cabo pode valer muito.",
      ] },
      { heading: "O acabamento começa muito antes do acabamento", paragraphs: [
        "Uma parede bonita não corrige uma instalação mal planejada. Um piso sofisticado não resolve uma base inadequada. Uma luminária elegante não compensa um sistema elétrico mal dimensionado. O motorhome é um conjunto.",
      ] },
      { heading: "Dica Rota Plena", paragraphs: [
        "Fotografe e registre todas as rotas de cabos, tubulações e reforços antes de fechar paredes, piso e teto.",
        "**Aquilo que estará escondido depois merece tanta atenção quanto aquilo que ficará aparente. Talvez até mais. Porque a verdadeira qualidade costuma morar exatamente onde ninguém vê.**",
      ] },
    ],
  },
  {
    slug: "energia-no-motorhome-autonomia-e-consumo",
    category: "Autonomia e energia",
    title: "Energia no motorhome: autonomia começa entendendo como você vive",
    excerpt: "Antes de escolher bateria e placa solar, descubra quanto e como você consome energia.",
    date: "10 de agosto de 2026",
    reading: "4 min",
    imagePosition: "center 52%",
    coverUrl: "/assets/visual/primeiro-motorhome/energia-motorhome.webp",
    authorName: "Sávio Americano",
    authorBlog: true,
    series: { name: "Meu Primeiro Motorhome", order: 7, total: 10 },
    content: [
      { paragraphs: [
        "Quando se fala em sistema elétrico para motorhome, surgem rapidamente palavras como bateria, inversor, placa solar e controlador. Mas o guia começa de outro lugar: consumo.",
        "Primeiro listar necessidades elétricas. Depois registrar os equipamentos e o tempo de utilização. Somente então planejar bateria, recarga, distribuição dos pontos e acesso para manutenção. Essa ordem é essencial.",
      ] },
      { heading: "Não comece perguntando qual bateria comprar", paragraphs: [
        "Comece perguntando o que você pretende ligar: geladeira, iluminação, notebook, celular, ventilador, bomba d’água, televisão, equipamentos de cozinha. Depois: por quanto tempo? Quantos funcionarão simultaneamente? Com que frequência haverá oportunidade de recarga?",
        "A autonomia necessária nasce dessas respostas.",
      ] },
      { heading: "Trabalho remoto muda tudo", paragraphs: [
        "Para quem pretende trabalhar na estrada, energia deixa de ser apenas conforto. Pode ser infraestrutura profissional. Notebook, monitor, roteador e dispositivos precisam entrar na conta.",
        "Da mesma forma, alguém que passa a maior parte do tempo em campings com energia disponível terá necessidades completamente diferentes.",
      ] },
      { heading: "Pense também na manutenção", paragraphs: [
        "Baterias, proteções e componentes precisam estar instalados em locais apropriados e acessíveis para inspeção e manutenção. Esconder tudo pode deixar o visual bonito — até aparecer um problema.",
      ] },
      { heading: "Iluminação é mais do que claridade", paragraphs: [
        "Uma luz forte para cozinhar, uma iluminação suave à noite, uma luminária direcionada para leitura e pontos de energia perto de onde os dispositivos realmente serão usados fazem enorme diferença no dia a dia.",
      ] },
      { heading: "Segurança vem antes da autonomia", paragraphs: [
        "Sistemas elétricos exigem dimensionamento e execução adequados. O próprio guia recomenda validação profissional e utilização das informações reais fornecidas pelos fabricantes.",
      ] },
      { heading: "Dica Rota Plena", paragraphs: [
        "Antes de dimensionar o sistema, faça uma lista de todos os equipamentos, potência, tempo de uso e possibilidade de recarga.",
        "**O objetivo não é ensinar improvisação elétrica, e sim chegar ao profissional sabendo explicar como pretende utilizar seu motorhome. Autonomia não começa com uma bateria enorme. Começa conhecendo seu próprio consumo.**",
      ] },
    ],
  },
  {
    slug: "agua-banheiro-ventilacao-autonomia-motorhome",
    category: "Água e autonomia",
    title: "Água, banheiro e ventilação: o que realmente define sua autonomia",
    excerpt: "Autonomia não é carregar o máximo. É levar o suficiente para o seu jeito de viajar.",
    date: "10 de agosto de 2026",
    reading: "4 min",
    imagePosition: "center 52%",
    coverUrl: "/assets/visual/primeiro-motorhome/agua-banheiro-ventilacao.webp",
    authorName: "Sávio Americano",
    authorBlog: true,
    series: { name: "Meu Primeiro Motorhome", order: 8, total: 10 },
    content: [
      { paragraphs: [
        "Talvez poucas coisas determinem tanto a autonomia de um motorhome quanto água. Não apenas quanto cabe no reservatório, mas quanto você realmente utiliza.",
        "O guia propõe primeiro estimar o consumo considerando beber, cozinhar, lavar, higiene e demais usos; depois pensar em reservatórios, distribuição de peso, tubulações, bomba, drenagem e acesso para manutenção.",
      ] },
      { heading: "Não existe consumo universal", paragraphs: [
        "Um casal econômico pode utilizar muito menos água que outro. Um viajante que toma banho diariamente dentro do veículo terá uma demanda. Quem utiliza estruturas externas terá outra.",
        "**A pergunta correta não é “Quantos litros um motorhome precisa?”. É “Quantos litros o meu jeito de viajar exige?”.**",
      ] },
      { heading: "Banheiro: necessário ou desejado?", paragraphs: [
        "O guia apresenta alternativas como não ter banheiro, utilizar sanitário portátil ou instalar cabine fixa. Essa discussão vale ouro. Banheiro oferece privacidade e independência, mas também consome espaço e exige água, ventilação, limpeza e manutenção.",
        "Não existe resposta universal.",
      ] },
      { heading: "Água pesa", paragraphs: [
        "Reservatórios também interferem na distribuição de carga. Por isso não devem ser posicionados apenas no lugar onde “sobrou espaço”. O guia chama atenção expressamente para peso e acesso de manutenção ao discutir os reservatórios.",
      ] },
      { heading: "Ventilação não é luxo", paragraphs: [
        "Cozinhar produz calor e umidade. Dormir produz umidade. Banho produz muita umidade. Sol aquece a carroceria. Por isso, entrada e saída de ar precisam fazer parte do planejamento.",
        "Ventilação adequada ajuda no conforto térmico, na renovação do ar e no controle da condensação.",
      ] },
      { heading: "Autonomia é equilíbrio", paragraphs: [
        "Quanto mais independência desejamos, maior tende a ser a necessidade de água, energia e armazenamento. Mas tudo isso acrescenta peso, ocupa espaço e custa dinheiro.",
      ] },
      { heading: "Dica Rota Plena", paragraphs: [
        "Estime seu consumo real de água por atividades e duração de viagem antes de escolher o tamanho dos reservatórios.",
        "**Esse é um dos grandes aprendizados do caravanismo: autonomia não significa carregar tudo. Significa encontrar a quantidade suficiente para viajar bem.**",
      ] },
    ],
  },
  {
    slug: "motorhome-uma-casa-que-se-movimenta",
    category: "Segurança",
    title: "Uma casa que se movimenta",
    excerpt: "Móveis, armazenamento e objetos precisam funcionar parados — e continuar seguros quando tudo começa a balançar.",
    date: "10 de agosto de 2026",
    reading: "4 min",
    imagePosition: "center 54%",
    coverUrl: "/assets/visual/primeiro-motorhome/casa-em-movimento.webp",
    authorName: "Sávio Americano",
    authorBlog: true,
    series: { name: "Meu Primeiro Motorhome", order: 9, total: 10 },
    content: [
      { paragraphs: [
        "Uma das diferenças fundamentais entre uma casa e um motorhome é óbvia, mas frequentemente esquecida durante a construção: o motorhome se movimenta.",
        "O guia aborda materiais e peso dos móveis, fixação, construção modular, móveis multifuncionais, organização da cozinha, acabamentos e iluminação. Depois dedica passos específicos à organização dos objetos e ao teste de portas, gavetas e travas.",
      ] },
      { heading: "Peso importa até nos armários", paragraphs: [
        "Nem sempre o material mais robusto é automaticamente a melhor escolha. Peso, resistência, umidade, manutenção e aplicação precisam ser considerados em conjunto. Cada quilo utilizado nos móveis deixa de estar disponível para água, equipamentos, alimentos ou bagagem.",
      ] },
      { heading: "Multifuncionalidade vale espaço", paragraphs: [
        "Em ambientes pequenos, um mesmo elemento pode desempenhar diferentes funções. Um banco pode armazenar objetos. Uma mesa pode ser dobrável. Um assento pode transformar-se em cama.",
        "Mas existe um cuidado importante: multifuncionalidade só é boa quando não transforma tarefas simples em operações cansativas. Se for necessário desmontar metade do motorhome três vezes por dia, talvez a solução não seja tão inteligente quanto parecia.",
      ] },
      { heading: "Nada pode virar projétil", paragraphs: [
        "Antes de sair, imagine uma freada forte. Panelas, copos, cafeteira, livros, ferramentas e objetos decorativos precisam estar armazenados adequadamente. Portas e gavetas devem permanecer fechadas durante o deslocamento.",
      ] },
      { heading: "Faça o teste do movimento", paragraphs: [
        "Antes da primeira viagem, abra e feche cada gaveta, teste cada porta, verifique dobradiças, teste travas, balance móveis, observe ruídos e procure objetos soltos. Depois faça novamente após os primeiros quilômetros.",
        "Motorhome não é apenas uma pequena casa. É uma pequena casa submetida constantemente a vibração, curvas, frenagens e irregularidades do piso. E isso muda completamente a maneira de pensar cada detalhe.",
      ] },
      { heading: "Dica Rota Plena", paragraphs: [
        "Teste portas, gavetas, travas, móveis e objetos em “modo viagem”, pensando sempre em vibração e frenagem.",
        "**A casa precisa ser confortável quando está parada e segura quando está em movimento. Esse equilíbrio é parte essencial de um bom projeto.**",
      ] },
    ],
  },
  {
    slug: "motorhome-pronto-primeira-viagem-teste",
    category: "Primeira viagem",
    title: "Motorhome pronto? A primeira viagem ainda faz parte do projeto",
    excerpt: "A primeira saída não é a formatura do projeto. É o primeiro grande teste da vida real.",
    date: "10 de agosto de 2026",
    reading: "4 min",
    imagePosition: "center 56%",
    coverUrl: "/assets/visual/primeiro-motorhome/primeira-viagem.webp",
    authorName: "Sávio Americano",
    authorBlog: true,
    series: { name: "Meu Primeiro Motorhome", order: 10, total: 10 },
    content: [
      { paragraphs: [
        "Existe um momento especial em qualquer projeto de motorhome. Você olha para dentro e pensa: acabou. Mas talvez ainda não.",
        "Os últimos passos do guia orientam revisar sistemas com profissionais, conferir peso e distribuição e, finalmente, preparar documentação, inspeção e uma primeira viagem curta. A ideia de começar com uma viagem curta é particularmente inteligente.",
      ] },
      { heading: "Antes de viajar, revise", paragraphs: [
        "Instalações elétricas. Sistema hidráulico. Estrutura. Fixações. Ventilação. Portas. Gavetas. Travas. Documentação. Peso. Distribuição de carga.",
        "A etapa final não deveria ser apenas estética. Deveria ser uma auditoria do projeto.",
      ] },
      { heading: "Pese o veículo", paragraphs: [
        "Água, bagagem, alimentos, bicicletas e acessórios continuam adicionando peso depois que a construção termina. O guia recomenda conferir peso final, eixos, lotação e distribuição. Isso é segurança. E segurança sempre deve ter prioridade sobre conveniência.",
      ] },
      { heading: "A primeira viagem é um teste", paragraphs: [
        "Não escolha necessariamente aquela expedição de 5.000 quilômetros para inaugurar o motorhome. Faça primeiro uma viagem curta. Durma nele. Cozinhe. Tome banho, se houver banheiro. Use energia. Utilize água. Arrume a cama. Guarde tudo. Dirija em diferentes situações.",
        "Depois anote: o que funcionou? O que incomodou? O que faltou? O que você levou e não utilizou? Qual ruído apareceu? Qual gaveta abriu? Qual tomada ficou no lugar errado?",
      ] },
      { heading: "O motorhome nunca fica completamente pronto", paragraphs: [
        "E talvez isso seja uma das partes mais bonitas. Porque ele vai mudando conforme viajamos. A cada estrada descobrimos alguma coisa sobre o veículo, mas também alguma coisa sobre nós mesmos: o que imaginávamos precisar, o que realmente precisamos, o quanto conseguimos viver com menos e o que nos traz liberdade.",
      ] },
      { heading: "Dica Rota Plena", paragraphs: [
        "Comece com uma viagem curta e próxima. Use-a como um teste controlado e registre tudo o que precisa ser corrigido, eliminado ou melhorado.",
        "**A primeira viagem não é o final do projeto. É quando o projeto finalmente começa a viver.**",
      ] },
    ],
  },
  {
    slug: "a-estrada-que-eu-queria-mostrar-a-clara",
    category: "Experiências",
    title: "A estrada que eu queria mostrar à Clara",
    excerpt: "Uma viagem de carro até Caraíva e a escolha de mostrar à Clara não apenas um destino, mas a mudança das paisagens, dos costumes e a verdadeira sensação de liberdade.",
    date: "4 de agosto de 2026",
    reading: "8 min",
    imagePosition: "center 52%",
    coverUrl: "/assets/visual/caraiva-estrada-liberdade-capa.jpg",
    authorName: "Sávio Americano",
    featured: true,
    content: [
      {
        paragraphs: [
          "Poderíamos ter escolhido o caminho mais rápido. Comprar as passagens, entrar em um avião e, poucas horas depois, desembarcar perto de Caraíva.",
          "Mas eu não queria apenas levar a Clara a um destino.",
          "Eu queria mostrar a ela o caminho.",
          "Queria que percebesse o mundo mudando lentamente do lado de fora da janela: as cidades ficando para trás, as montanhas surgindo no horizonte, a vegetação ganhando novas formas e o céu assumindo outras cores.",
          "Queria que ela entendesse que viajar não é apenas sair de um lugar e aparecer em outro. Viajar também é acompanhar a transformação da paisagem, dos costumes, dos sabores, das pessoas e, principalmente, de nós mesmos.",
        ],
      },
      {
        heading: "O Brasil mudando pela janela",
        paragraphs: [
          "Saímos de casa ainda de madrugada, às 4h34, em um Gol 1.0 emprestado pela minha irmã Paula. Éramos eu, Cinthia e Clara, com a Thaynara nos acompanhando e nos ajudando à distância.",
          "Seguimos por São Paulo, Rio de Janeiro, Espírito Santo e Bahia. A cada região, uma experiência diferente.",
          "Vimos o amanhecer na estrada, descemos a Serra das Araras, atravessamos o movimento do Rio de Janeiro e encontramos montanhas, rios, cidades pequenas e grandes centros urbanos. No Espírito Santo, conhecemos a imponente imagem de Buda em Ibiraçu. Mais adiante, já na Bahia, o Monte Pascoal apareceu no horizonte como se anunciasse a chegada a uma terra diferente, carregada de história e natureza.",
          "“Quando viajamos de avião, vemos as nuvens e chegamos rapidamente. Quando viajamos de carro, vemos o país acontecendo.”",
          "Vemos as pessoas abrindo seus comércios, os caminhoneiros seguindo suas jornadas, as pequenas cidades à margem da rodovia, os restaurantes de estrada, os sotaques, os alimentos e os diferentes modos de viver.",
          "A distância deixa de ser apenas um número. Ela se transforma em experiência.",
        ],
      },
      {
        heading: "A liberdade de seguir",
        paragraphs: [
          "Viajar de carro também nos oferece uma sensação difícil de explicar: a liberdade.",
          "Liberdade para parar quando uma paisagem nos encanta. Para conhecer um lugar que não estava no planejamento. Para tomar um café em uma cidade desconhecida. Para mudar o percurso, descansar, conversar e simplesmente olhar ao redor.",
          "A estrada exige cuidado, planejamento e prudência. Mas, quando estamos preparados, existe algo profundamente libertador em seguir adiante sabendo que levamos conosco aquilo de que precisamos.",
          "Naquela viagem, o carro não era apenas um meio de transporte. Era nossa pequena casa em movimento.",
          "Ali, Clara dormiu, brincou, conversou, observou e viveu cada transformação do caminho. E nós tivemos o privilégio de estar presentes enquanto ela descobria um mundo muito maior do que aquele que conhecia.",
        ],
      },
      {
        heading: "Chegar era apenas uma parte",
        paragraphs: [
          "Depois de dois dias de estrada, finalmente chegamos a Caraíva.",
          "Encontramos as ruas de areia, o mar, o rio, o manguezal e a tranquilidade de uma vila onde a vida parece caminhar em outro ritmo.",
          "Clara fez seu primeiro passeio de barco. Cinthia enfrentou seu receio de navegar. Eu observei as duas e compreendi que aquela viagem não havia começado quando chegamos a Caraíva. Ela havia começado ainda de madrugada, diante da porta de nossa casa.",
          "Caraíva foi maravilhosa. Mas a estrada também foi.",
          "Cada parada, cada cidade atravessada, cada dificuldade e cada mudança na paisagem prepararam nossos olhos e nossos sentimentos para a chegada.",
        ],
        image: {
          src: "/assets/visual/caraiva-rio-encontro-mar.jpg",
          alt: "Fim de tarde no rio Caraíva, com barcos sobre a água, vegetação nas margens e a luz do sol refletida no rio.",
          caption: "Em Caraíva, a serenidade da chegada — depois de tudo o que a estrada já havia nos ensinado.",
        },
      },
      {
        heading: "As memórias que desejamos deixar",
        paragraphs: [
          "Talvez Clara não se lembre de todas as cidades pelas quais passamos. Talvez se esqueça do nome de algum restaurante, de um posto ou de uma estrada específica.",
          "Mas acredito que guardará a sensação.",
          "A sensação de estar com os pais, vendo o mundo mudar pela janela. De acordar cedo para continuar a aventura. De perceber que existem muitas paisagens, culturas e formas de viver além da nossa rotina.",
          "E, sobretudo, a sensação de liberdade.",
          "Eu não queria apenas que minha filha conhecesse Caraíva. Queria que ela entendesse que há um mundo inteiro entre o lugar de onde partimos e aquele aonde desejamos chegar — um mundo que não aparece quando apenas sobrevoamos o caminho.",
        ],
      },
      {
        heading: "Por que nasce o Rota Plena",
        paragraphs: [
          "O Rota Plena nasce desse sentimento: da certeza de que a viagem não começa no destino e não se resume aos lugares mais famosos.",
          "Ela acontece nas estradas, nas pequenas paradas, nos encontros inesperados, nas mudanças da paisagem e nas histórias que construímos enquanto seguimos.",
          "Este espaço nasce para compartilhar rotas, experiências, informações e descobertas. Mas nasce, principalmente, para incentivar outras pessoas e famílias a viajarem com mais liberdade, segurança e presença.",
          "Porque viajar não é apenas chegar.",
          "Viajar é sentir o mundo se transformando à nossa volta — e perceber que, durante o caminho, nós também nos transformamos.",
        ],
      },
    ],
  },
  {
    slug: "estacao-energia-placas-solares-caravanismo",
    category: "Autonomia e energia",
    title: "Estação de energia e placas solares: como dimensionar sem comprar no escuro",
    excerpt: "Watts, watt-hora, consumo real, potência do inversor, entrada solar e perdas: um guia para descobrir o que sua Bluetti, EcoFlow ou similar realmente consegue sustentar.",
    date: "31 de julho de 2026",
    reading: "14 min",
    imagePosition: "center 48%",
    coverUrl: "/assets/visual/preparacao-autoral.webp",
    featured: true,
    content: [
      {
        paragraphs: [
          "A dúvida quase sempre começa pela marca ou pelo modelo: qual Bluetti, EcoFlow ou estação similar eu devo comprar? Mas essa não é a primeira pergunta. A pergunta correta é: quanta energia a minha rotina de viagem consome por dia, qual é a maior potência que pode ser exigida ao mesmo tempo e de que forma pretendo repor essa energia?",
          "Uma estação excelente pode ser pequena para uma família e exagerada para outra. A escolha deixa de ser aposta quando consumo, capacidade, potência e geração solar entram na mesma conta.",
        ],
      },
      {
        heading: "W não é Wh: a diferença que muda toda a compra",
        paragraphs: [
          "Watt (W) é potência: mostra quanto um equipamento exige naquele instante. Uma cafeteira de 1.000 W pede muita potência, mesmo funcionando por poucos minutos. Watt-hora (Wh) é energia: mostra quanto foi consumido ou armazenado ao longo do tempo.",
          "A conta básica é: consumo em Wh = potência em W × horas de funcionamento × quantidade. Uma lâmpada de 10 W ligada durante 5 horas consome 50 Wh. Um notebook de 65 W usado por 2 horas consome aproximadamente 130 Wh.",
          "Geladeiras, bombas e aparelhos com termostato não ficam necessariamente ligados na potência máxima durante 24 horas. Use horas equivalentes de funcionamento ou, de preferência, meça o consumo por um dia inteiro com instrumento adequado. A etiqueta informa potência; a rotina revela energia.",
        ],
      },
      {
        heading: "Capacidade anunciada não é toda a energia que chega ao aparelho",
        paragraphs: [
          "Uma estação de 1.024 Wh armazena nominalmente essa quantidade de energia. Na prática, parte pode ficar reservada pelo sistema de gerenciamento da bateria e outra parte é perdida na conversão, no inversor, nos cabos e no consumo interno da própria estação.",
          "Para planejamento conservador, a calculadora do Rota Plena permite reservar uma margem da bateria e aplicar um rendimento global ajustável. Isso não substitui o dado do fabricante nem um teste real: cada modelo, tipo de saída e carga apresentam comportamento diferente.",
          "Sempre que o equipamento aceitar alimentação DC ou USB-C compatível, evitar a conversão desnecessária para tomada AC pode reduzir perdas. Use apenas cabos, tensões, correntes e conectores previstos pelos fabricantes.",
        ],
      },
      {
        heading: "Capacidade e potência são limites diferentes",
        paragraphs: [
          "A capacidade em Wh responde por quanto tempo a energia pode durar. A potência de saída em W responde quais equipamentos podem funcionar e quantos podem operar juntos. As duas especificações precisam atender ao seu uso.",
          "Como referência, a EcoFlow DELTA 2 é especificada com 1.024 Wh de capacidade, saída AC total de 1.800 W e entrada solar de até 500 W, dentro de 11 a 60 V e 15 A. A Bluetti AC50B brasileira informa 448 Wh, saída contínua de 700 W e entrada solar de até 200 W, com faixa de 12 a 28 V e limite de corrente indicado pelo fabricante. São exemplos claros de que Wh, saída AC e entrada solar não significam a mesma coisa.",
          "Motores, compressores e algumas fontes apresentam pico de partida. Verifique potência contínua, capacidade de surto e eventuais modos especiais no manual. Nunca presuma que um modo de elevação de potência torna qualquer aparelho compatível: tensão, forma de onda e funcionamento do equipamento também importam.",
        ],
      },
      {
        heading: "Monte primeiro o seu orçamento de energia",
        paragraphs: [
          "Liste tudo que realmente viajará: geladeira 12 V, iluminação, ventilador, notebook, celulares, câmera, roteador, bomba, CPAP e outros equipamentos. Para cada item, anote potência, quantidade e horas equivalentes por dia.",
          "Some os Wh diários para conhecer a demanda de energia. Some também os watts dos aparelhos que podem funcionar simultaneamente para comparar com a potência contínua do inversor. Para equipamentos médicos, confirme autonomia, compatibilidade e plano de contingência diretamente com o fabricante e o profissional responsável.",
          "Acrescente margem para dias mais quentes, uso maior da geladeira, nuvens, envelhecimento da bateria e mudanças de rotina. Autonomia sem reserva é uma conta bonita, mas frágil.",
        ],
      },
      {
        heading: "Um exemplo realista de um dia",
        paragraphs: [
          "Imagine uma geladeira de 45 W operando por 8 horas equivalentes (360 Wh), iluminação de 12 W por 5 horas (60 Wh), notebook de 65 W por 2 horas (130 Wh), dois celulares somando 80 Wh e ventilador de 30 W por 6 horas (180 Wh). O total aproximado é 810 Wh por dia.",
          "Uma estação nominal de 1.024 Wh, mantendo 15% de reserva e considerando rendimento global de 88%, entregaria para essa conta cerca de 766 Wh úteis. Ou seja: menos de um dia completo sem reposição. O exemplo mostra por que comparar apenas o número 1.024 com o consumo de um único aparelho engana.",
        ],
      },
      {
        heading: "O que a placa solar realmente produz",
        paragraphs: [
          "Uma placa de 400 W não entrega 400 W durante todas as horas de claridade. Sua produção muda com local, estação do ano, nebulosidade, temperatura, inclinação, orientação, sombra, sujeira, cabos e controlador.",
          "Uma estimativa simples para planejamento é: energia solar diária = potência efetivamente aceita pela estação × horas de sol-pico × rendimento solar global. Com 400 W, 4,5 horas de sol-pico e rendimento de 75%, a referência seria 1.350 Wh em um dia favorável. Não é promessa de geração.",
          "O INPE disponibiliza dados de radiação solar para localidades brasileiras, e ferramentas como o PVWatts, do NREL, modelam geração considerando recurso solar e perdas. Para uma viagem, use uma média local conservadora e mantenha alternativa para dias ruins.",
        ],
      },
      {
        heading: "Mais painel nem sempre significa mais carga",
        paragraphs: [
          "A estação limita quanto consegue receber. Se ela aceita no máximo 500 W de entrada solar, instalar 800 W em painéis não fará entrar 800 W. Dependendo do equipamento, algum sobredimensionamento pode ser admitido, mas somente dentro das regras expressas no manual.",
          "O limite mais crítico é elétrico: a tensão de circuito aberto (Voc) e a corrente de curto-circuito (Isc) do conjunto devem permanecer dentro da faixa da entrada solar, inclusive considerando a variação da tensão com a temperatura. Exceder limites pode danificar o controlador e criar risco.",
          "Em série, as tensões dos painéis se somam e a corrente permanece próxima à de um painel. Em paralelo, as correntes se somam e a tensão permanece próxima à de um painel. O manual da Bluetti ressalta essa diferença e orienta compatibilizar o conjunto com os limites da estação; a documentação técnica da Victron também exige respeito ao Voc máximo e à corrente do arranjo.",
        ],
      },
      {
        heading: "Painel portátil, sombra e vida real",
        paragraphs: [
          "Painéis portáteis funcionam melhor apontados para o sol, sem sombra e com superfície limpa e ventilada. Uma sombra pequena pode reduzir muito a produção, especialmente conforme a ligação entre módulos.",
          "No caravanismo existe um conflito saudável: estacionar o veículo na sombra melhora o conforto térmico, enquanto o painel precisa de sol. Painel portátil com cabo adequado pode ajudar a separar as duas necessidades, desde que seja instalado com segurança, sem bloquear circulação e respeitando limites de queda de tensão e comprimento informados pelo fabricante.",
        ],
      },
      {
        heading: "Como interpretar o resultado da calculadora",
        paragraphs: [
          "Consumo diário mostra o que sua rotina pede. Capacidade útil estima o que a estação consegue entregar depois da reserva e das perdas adotadas. Autonomia sem sol divide uma pela outra.",
          "Geração solar diária estima o que pode voltar para a bateria em um dia de referência. O saldo compara geração e consumo. Painel necessário indica a potência nominal aproximada para compensar a demanda nas condições informadas — mas o resultado só é viável se respeitar o limite de entrada solar, a faixa de tensão e a corrente da estação.",
          "Faça três cenários: dia bom, dia mediano e dia ruim. Se o sistema só fecha no cenário perfeito, ele não oferece autonomia; oferece esperança meteorológica.",
        ],
      },
      {
        heading: "Checklist antes de comprar ou conectar",
        paragraphs: [
          "Confira capacidade em Wh, química da bateria, potência contínua e de surto, tensão da versão brasileira, tipos de saída, limite solar em W, faixa de tensão, corrente máxima, conectores, temperatura de carga e descarga, garantia e assistência.",
          "Nos painéis, confira potência, Voc, Isc, Vmp, Imp, tipo de conector e compatibilidade da associação. Não improvise adaptadores, polaridade, cabos ou fusíveis. Se houver dúvida sobre arranjos em série ou paralelo, peça dimensionamento a profissional habilitado ou ao suporte oficial.",
          "Por fim, teste em casa. Ligue a rotina real, observe potência de partida, consumo acumulado, temperatura, ruído e tempo de recarga. A melhor estação não é a maior: é a que sustenta seu modo de viajar com margem e segurança.",
        ],
      },
    ],
  },
  {
    slug: "car-camping-liberdade-porta-malas",
    category: "Comece aqui",
    title: "Car Camping: a liberdade que cabe no porta-malas",
    excerpt: "O carro que já está na sua garagem pode ser o começo: uma introdução inspiradora e responsável ao jeito mais simples de dormir perto da estrada.",
    date: "30 de julho de 2026",
    reading: "12 min",
    imagePosition: "center 58%",
    coverUrl: "/assets/visual/car-camping-autoral.webp",
    featured: true,
    content: [
      {
        paragraphs: [
          "Existe uma hora, no fim da tarde, em que a estrada muda de cor.",
          "O asfalto esfria, a serra fica azul e o motorista comum começa a fazer aquela conta silenciosa: quantos quilômetros ainda faltam até a próxima cidade, quanto custa a diária, se ainda tem vaga.",
          "Quem faz car camping pode escolher outra conta. Encosta o carro em um local permitido e adequado, rebate os bancos, estende o colchão, abre a porta traseira e fica ali, olhando a luz ir embora devagar. A cama já estava no carro o tempo todo. E o mundo lá fora, inteiro, virou varanda.",
        ],
      },
      {
        heading: "O que é, afinal, esse tal de car camping",
        paragraphs: [
          "A ideia é quase infantil de tão simples: em vez de carregar uma casa, você transforma o que já tem em um abrigo temporário.",
          "O carro deixa de ser apenas transporte e vira abrigo. O porta-malas vira quarto. O compartimento de baixo pode virar despensa e cozinha. Uma gaveta guarda o fogareiro, outra guarda o café, e um caixote bem pensado resolve a louça.",
          "Não é motorhome. Não quer ser. É outra filosofia: menos estrutura, mais estrada.",
          "Essa leveza reduz a barreira de entrada no caravanismo. Você não precisa comprar outro veículo, financiar um trailer ou esperar “o dia em que der”. O carro que está na sua garagem agora, esse mesmo, pode ser o começo.",
        ],
      },
      {
        heading: "Por que essa ideia combina tanto com o Brasil",
        paragraphs: [
          "Porque existe um país inteiro do lado de fora. A Serra da Mantiqueira num domingo de neblina. As enseadas do Litoral Norte. O Vale do Paraíba de estradas rurais, cachoeiras e cidades pequenas onde ainda se toma café na varanda.",
          "E existe uma descoberta mais sutil: boa parte do cansaço de viajar não vem da viagem. Vem da logística — reserva, check-in, horários, malas e um roteiro que precisa fechar.",
          "O car camping simplifica essa equação. Se o lugar for bom e a permanência estiver autorizada, você fica. Se não for, segue. Se der vontade de esticar mais um dia, estica. O itinerário deixa de ser contrato e volta a ser sugestão.",
        ],
      },
      {
        heading: "Degrau 1 — o carro que já é seu",
        paragraphs: [
          "Um colchonete, telas de mosquiteiro apropriadas, caixa térmica, fogareiro portátil usado somente em local seguro e ventilado, e um galão de água. Custa relativamente pouco, cabe em um fim de semana e responde à pergunta mais importante: eu gosto disso?",
        ],
      },
      {
        heading: "Degrau 2 — a plataforma removível",
        paragraphs: [
          "Aqui a organização ganha conforto. Uma estrutura modular e removível pode nivelar o piso do porta-malas, formar a cama e criar espaços de armazenamento. O café da manhã servido pela tampa traseira, com vista para o vale, é tão bom na prática quanto parece — desde que tudo esteja dimensionado, apoiado e preso com segurança.",
        ],
      },
      {
        heading: "Degrau 3 — autonomia",
        paragraphs: [
          "Estação de energia portátil, geladeira de compressor 12 V, painel solar dobrável, toldo e, quando compatível com o veículo, barraca de teto. É quando diminui a dependência de tomada, gelo e estrutura externa.",
          "O bonito é que cada degrau já permite uma viagem completa. Não existe “car camping de verdade” apenas no fim da escada. Existe o que funciona para você, para o seu carro e para o momento da sua família.",
        ],
      },
      {
        heading: "O detalhe que os vídeos bonitos quase nunca contam",
        paragraphs: [
          "Adaptar o carro exige distinguir organização removível de alteração das características do veículo. O Código de Trânsito Brasileiro determina autorização prévia da autoridade de trânsito quando há modificação de característica original; a regularização pode envolver inspeção, Certificado de Segurança Veicular e atualização do registro, conforme o tipo de transformação.",
          "Colchão, caixas, organizadores, geladeira portátil, estação de energia independente e módulos verdadeiramente removíveis podem funcionar como bagagem e equipamento de viagem. Isso, porém, não é uma autorização genérica: fixações permanentes, retirada de bancos, mudanças estruturais, elétricas ou de carroceria, alteração de lotação, dimensões ou peso exigem análise específica.",
          "Antes de cortar, furar, retirar bancos, mexer no teto, na suspensão ou na instalação elétrica do veículo, consulte o Detran do seu Estado e, quando necessário, uma instituição técnica licenciada. O projeto deve respeitar também a capacidade de carga e as orientações do fabricante.",
        ],
      },
      {
        heading: "Duas atenções que valem a viagem",
        paragraphs: [
          "Nada solto no habitáculo. Em uma frenagem ou colisão, caixas, botijões, equipamentos e utensílios podem se tornar perigosos. Use pontos adequados de fixação e nunca improvise com gás, chama ou bateria.",
          "O teto tem limite. Peso estático, peso em movimento e capacidade do rack não são a mesma coisa. Consulte o manual do veículo e as especificações do sistema antes de instalar barraca de teto, toldo ou bagageiro.",
          "Quem desejar transformar formalmente o veículo em motor-casa deve seguir o procedimento legal aplicável. Esse caminho merece um guia próprio — e será tratado com fontes oficiais no Rota Plena.",
        ],
      },
      {
        heading: "E onde é que se dorme?",
        paragraphs: [
          "O Código de Trânsito não tipifica, de forma geral, o simples ato de dormir dentro de um veículo regularmente estacionado. Isso não significa que todo lugar permita pernoite.",
          "Regras de estacionamento, leis municipais, normas ambientais, horários, restrições de praias e parques e direitos do proprietário continuam valendo. Em área privada, peça autorização. Em postos e pontos de apoio, converse com o responsável. E nunca confunda um local possível com um local seguro.",
          "Na hora de escolher onde parar, algumas perguntas ajudam: a permanência é autorizada? há acesso e saída seguros? existe iluminação e movimento adequados? há sinal de celular? o clima pode mudar? existe uma segunda opção?",
          "Campings, pontos de apoio e áreas privadas preparadas continuam sendo as escolhas mais previsíveis para uma noite tranquila. É justamente esse mapa que o Rota Plena constrói, ponto por ponto, com confirmação e responsabilidade.",
        ],
      },
      {
        heading: "O convite",
        paragraphs: [
          "Car camping não é apenas sobre economizar hotel.",
          "É sobre acordar com a porta aberta e a serra inteira dentro do quadro. É sobre o cheiro de café num lugar escolhido com liberdade e cuidado. É descobrir que talvez a primeira viagem não exigisse um veículo de trezentos mil reais — mas um colchão, uma boa ideia, planejamento e a decisão de sair.",
          "O seu carro talvez já saiba o caminho. Falta você dizer quando.",
          "Na Rota Plena a gente testa, mede, erra, ajusta e conta tudo. Nos próximos textos: como planejar uma plataforma removível, energia off-grid com segurança e pontos de pernoite que valem o desvio no Vale do Paraíba e no Litoral Norte.",
          "Boa estrada. E que ela seja plena.",
        ],
      },
    ],
  },
  {
    slug: "estrada-nao-e-fuga",
    category: "Manifesto",
    title: "A estrada não é fuga: é uma forma de voltar para si",
    excerpt: "Existe uma liberdade que não cabe apenas no destino. Ela mora no café feito sem pressa, na conversa de fim de tarde e na coragem de fazer menos, mas viver mais.",
    date: "29 de julho de 2026",
    reading: "6 min",
    imagePosition: "center 62%",
    coverUrl: "/assets/visual/vida-livre-vale.webp",
    content: [
      { paragraphs: ["Durante muito tempo aprendemos a medir a vida pelo quanto conseguimos acumular, cumprir e alcançar. A estrada propõe outra medida: o quanto conseguimos estar presentes.", "Viajar sobre rodas não elimina preocupações nem transforma todo amanhecer em fotografia perfeita. Há imprevistos, cansaço, manutenção, chuva e decisões difíceis. Mas há também uma qualidade de atenção que a rotina frequentemente nos toma."] },
      { heading: "Liberdade com responsabilidade", paragraphs: ["Liberdade não é seguir sem preparo. É poder escolher porque conhecemos o caminho, os limites do veículo, os recursos disponíveis e o impacto das nossas decisões.", "No Rota Plena, a estrada nunca será tratada como cenário vazio. Ela atravessa cidades, comunidades, propriedades, áreas de preservação e histórias. Viajar bem também é respeitar quem já estava ali."] },
      { heading: "Voltar para o essencial", paragraphs: ["Quando a casa cabe em poucos metros, cada objeto precisa justificar sua presença. O mesmo começa a acontecer com pensamentos, compromissos e pressas.", "Talvez a estrada não nos leve para longe de quem somos. Talvez ela apenas retire, aos poucos, o barulho que nos impedia de perceber."] },
    ],
  },
  {
    slug: "primeira-viagem-motorhome",
    category: "Comece aqui",
    title: "Primeira viagem de motorhome: o que realmente precisa estar pronto",
    excerpt: "Um guia direto para organizar veículo, documentos, água, energia, pernoite e rotina sem transformar a estreia numa prova de resistência.",
    date: "27 de julho de 2026",
    reading: "9 min",
    imagePosition: "center 48%",
    coverUrl: "/assets/visual/acampamento-serra-dourado.webp",
    content: [
      { paragraphs: ["A melhor primeira viagem não é a mais longa. É aquela que permite aprender sem transformar cada dúvida em urgência. Escolha um destino próximo, com chegada durante o dia e estrutura conhecida.", "Faça uma revisão do veículo e teste, ainda em casa, tudo que pretende usar: abastecimento de água, bomba, energia, gás, geladeira, iluminação, banheiro e fechamento de portas e janelas."] },
      { heading: "Documentos e segurança", paragraphs: ["Confira habilitação compatível, documentação do veículo e do reboque, seguro, contatos de assistência e regras dos locais de parada. Compartilhe seu roteiro com alguém de confiança.", "Pneus, estepe, calibragem, ferramentas básicas e itens de sinalização merecem atenção antes de utensílios e decoração. Segurança essencial nunca é detalhe."] },
      { heading: "A primeira noite", paragraphs: ["Chegue com luz natural. Observe acesso, inclinação do terreno, circulação de outros veículos, iluminação, sinal de celular e regras do local. Se algo não parecer confortável, siga para uma alternativa já salva.", "Leve uma lista curta do que funcionou, do que faltou e do que sobrou. Essa lista vale mais do que qualquer catálogo: ela começa a revelar o seu jeito de viajar."] },
    ],
  },
  {
    slug: "escolher-pernoite-seguro",
    category: "Segurança",
    title: "Como escolher um pernoite seguro sem depender apenas de avaliações",
    excerpt: "Localização, chegada, iluminação, regras e plano alternativo: critérios simples para uma decisão mais consciente.",
    date: "25 de julho de 2026",
    reading: "7 min",
    imagePosition: "78% center",
    coverUrl: "/assets/visual/acampamento-serra-dourado.webp",
    content: [
      { paragraphs: ["Avaliações ajudam, mas envelhecem. Um bom pernoite precisa ser analisado no contexto da sua viagem, do tamanho do conjunto, do horário de chegada, do clima e de quem está com você.", "Comece pelo acesso: tipo de piso, largura, inclinação, altura livre, possibilidade de manobra e saída. Um local agradável pode ser inadequado para um veículo maior."] },
      { heading: "Leia o entorno", paragraphs: ["Observe iluminação, movimento, sinal de celular, proximidade de apoio e regras informadas pelo responsável. Em áreas públicas, confirme se a permanência é permitida. Em propriedade privada, peça autorização.", "Nunca trate localização compartilhada pela comunidade como garantia permanente. Condições mudam e a decisão final é sempre de quem está viajando."] },
      { heading: "Tenha uma segunda opção", paragraphs: ["Salve pelo menos uma alternativa antes de seguir. A liberdade de mudar de plano é uma das formas mais concretas de segurança.", "Ao contribuir com o Rota Plena, registre a data da visita e descreva fatos observáveis. Uma informação clara ajuda mais do que uma nota isolada."] },
    ],
  },
  {
    slug: "viajar-devagar",
    category: "Vida sobre rodas",
    title: "Ir devagar é uma escolha, não uma falta de rumo",
    excerpt: "Viajar devagar é abrir espaço para reparar no que antes passava depressa demais.",
    date: "22 de julho de 2026",
    reading: "5 min",
    imagePosition: "center",
    coverUrl: "/assets/visual/estrada-mantiqueira-viva.webp",
    content: [
      { paragraphs: ["Há uma ansiedade silenciosa em transformar a viagem numa coleção de destinos. Quantos lugares, quantos quilômetros, quantas fotografias. Mas a estrada não precisa ser vencida.", "Ir devagar permite conhecer a feira pequena, conversar com quem cuida do camping, esperar a chuva passar e mudar o roteiro porque o lugar pediu mais um dia."] },
      { heading: "Um ritmo possível", paragraphs: ["Reduzir a pressa também reduz desgaste, consumo e decisões tomadas no limite. O planejamento fica mais humano quando inclui pausas verdadeiras.", "Não existe ritmo correto para todos. Existe o ritmo que preserva a alegria, a segurança e a convivência de quem viaja junto."] },
    ],
  },
  {
    slug: "viajar-com-pets",
    category: "Família e pets",
    title: "Viajar com pets: preparação, segurança e respeito ao ritmo do animal",
    excerpt: "Documentos, saúde, transporte, calor, paradas e regras: um guia para que o pet participe da viagem com proteção e bem-estar.",
    date: "30 de julho de 2026",
    reading: "10 min",
    imagePosition: "65% center",
    coverUrl: "/assets/visual/pets-viagem-autoral.webp",
    content: [
      { paragraphs: ["Levar um animal para a estrada exige mais do que separar ração e guia. O veículo, o clima, as paradas e o destino precisam ser avaliados pelo impacto que terão na saúde e no comportamento do pet.", "Antes da viagem, converse com o médico-veterinário, atualize vacinação e controle de parasitas e confirme quais documentos são exigidos no trajeto. Identificação com telefone atualizado e microchip, quando disponível, aumentam as chances de reencontro em caso de fuga."] },
      { heading: "Transporte é parte da segurança", paragraphs: ["O animal não deve viajar solto nem no colo do condutor. Use caixa de transporte, cinto peitoral próprio ou sistema compatível com espécie, porte e veículo. Faça adaptação progressiva antes de uma viagem longa.", "Nunca deixe o pet sozinho no veículo fechado. A temperatura interna pode subir rapidamente mesmo em dias que parecem amenos. Planeje abastecimento, refeições e passeios considerando que algumas paradas não aceitam animais."] },
      { heading: "Rotina, água e pausas", paragraphs: ["Mantenha alimentação e medicação nos horários habituais sempre que possível. Leve água conhecida, comedouros, cama, itens de higiene e uma pequena reserva além do previsto.", "Pausas devem respeitar espécie, idade e condição clínica. Cães precisam de saída segura, sempre com guia; gatos e outros animais exigem manejo específico para evitar fuga. Recolha resíduos e preserve áreas comuns."] },
      { heading: "Confirme as regras do destino", paragraphs: ["O termo pet friendly pode significar coisas muito diferentes. Pergunte sobre áreas permitidas, tamanho aceito, cobrança, exigência de carteira de vacinação e convivência com outros animais.", "Em parques, praias e unidades de conservação podem existir proibições ou restrições. A melhor experiência nasce quando a liberdade da família respeita o bem-estar do animal, as regras locais e as outras pessoas."] },
    ],
  },
  {
    slug: "documentos-e-copias-offline",
    category: "Preparação",
    title: "Documentos e cópias offline: o que organizar antes de perder o sinal",
    excerpt: "Uma biblioteca simples de documentos, contatos e informações para quando a internet não estiver disponível.",
    date: "30 de julho de 2026",
    reading: "7 min",
    imagePosition: "center 42%",
    coverUrl: "/assets/visual/preparacao-autoral.webp",
    content: [
      { paragraphs: ["A vida conectada cria a sensação de que tudo estará disponível quando precisarmos. Na estrada, o sinal pode falhar justamente quando surge uma pane, uma mudança de rota ou a necessidade de apresentar um documento.", "Mantenha originais obrigatórios conforme a legislação e cópias digitais protegidas dos documentos do veículo, reboque, condutores, seguro e assistência. Evite deixar arquivos sensíveis expostos na galeria do celular."] },
      { heading: "O que guardar", paragraphs: ["Além dos documentos, salve contatos da assistência, seguradora, fabricante, oficinas de referência e pessoas da família. Baixe mapas da região e registre informações de saúde realmente necessárias para emergências.", "Organize por pastas com nomes claros e teste se os arquivos abrem sem conexão. Uma cópia adicional, protegida e acessível em outro dispositivo, reduz o risco de depender de um único aparelho."] },
      { heading: "Privacidade também viaja", paragraphs: ["Colete e carregue apenas o necessário. Proteja dispositivos com senha, mantenha sistemas atualizados e evite compartilhar documentos em grupos ou mensagens sem necessidade.", "Se perder um aparelho, altere acessos relevantes e use recursos de bloqueio remoto quando disponíveis. Preparação offline e proteção de dados fazem parte da mesma autonomia."] },
    ],
  },
];
