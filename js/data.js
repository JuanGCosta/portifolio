/**
 * Fonte única de dados dos projetos.
 * Para adicionar um projeto novo, basta acrescentar um objeto a PROJECTS.
 * Ele aparece automaticamente em /projects.html e, se featured=true, na home.
 *
 * status: "publicado" | "desenvolvimento" | "concluido"
 * visual é usado apenas quando o projeto não possui uma imagem de capa.
 * category: "aplicacoes" | "plataformas" | "jogos" | "sites" | "academicos"
 */

window.CATEGORIES = [
  { id: "todos", label: "Todos" },
  { id: "aplicacoes", label: "Aplicações" },
  { id: "plataformas", label: "Plataformas" },
  { id: "jogos", label: "Jogos" },
  { id: "sites", label: "Sites" },
  { id: "academicos", label: "Projetos acadêmicos" },
];

window.STATUS_LABELS = {
  publicado: "Publicado",
  desenvolvimento: "Em desenvolvimento",
  concluido: "Concluído",
};

window.PROJECTS = [

{
  id: "conecta",
  title: "Conecta",
  category: "plataformas",
  year: 2026,
  visual: "conecta",
  status: "publicado",
  featured: true,
  shortDescription:
    "Marketplace de serviços locais que conecta clientes a profissionais por meio de perfis, portfólios, avaliações e chat.",
  problem:
    "Prestadores de serviço autônomos costumam depender de indicação boca a boca ou de redes sociais genéricas para conseguir clientes. O Conecta busca dar a eles um espaço próprio para mostrar trabalho e serem encontrados.",
  solution:
    "O Conecta permite encontrar profissionais por serviço e localização, consultar portfólios e avaliações, conversar pelo chat e publicar pedidos de serviço. A plataforma utiliza Firebase para autenticação, armazenamento e dados em tempo real.",
  role: "Projeto solo: criação do produto, desenvolvimento da plataforma, integração com Firebase, publicação e manutenção.",
  stack: ["HTML", "CSS", "JavaScript", "Firebase"],
  features: [
    "Cadastro e autenticação com verificação por e-mail",
    "Perfis profissionais com portfólio e avaliações",
    "Busca por serviço, categoria e localização",
    "Chat interno e solicitação de contato por WhatsApp",
    "Publicação e encerramento de pedidos de serviço",
    "Firebase Hosting, Firestore e Storage",
  ],
  coverImage: "assets/projects/conecta/conecta-home-2026.webp",
  images: [
    { src: "assets/projects/conecta/conecta-home-2026.webp", alt: "Tela inicial do Conecta em desktop" },
    { src: "assets/projects/conecta/conecta-servicos-2026.webp", alt: "Seção de categorias e serviços do Conecta" },
    { src: "assets/projects/conecta/conecta-pedidos-2026.webp", alt: "Área de pedidos de serviço e oportunidades do Conecta" },
    { src: "assets/projects/conecta/conecta-chat-2026.webp", alt: "Chat interno do Conecta para conversa entre cliente e profissional" },
    { src: "assets/projects/conecta/conecta-perfil-2026.webp", alt: "Perfil profissional no Conecta" }
  ],
  videos: [],
  github: "",
  live: "https://conectasjc.com.br",
},
  {
    id: "refrao",
    title: "Refrão",
    category: "jogos",
    year: 2026,
    visual: "generic",
    status: "publicado",
    featured: true,
    shortDescription:
      "Jogo musical multiplayer em tempo real em que os jogadores disputam para reconhecer a música antes dos adversários.",
    problem:
      "A ideia era criar um jogo musical rápido e social, que funcionasse direto no navegador e transformasse a disputa para reconhecer músicas em uma experiência multiplayer simples de entrar e divertida de repetir.",
    solution:
      "O Refrão permite criar uma sala, compartilhar um código com os amigos e configurar a partida. A cada rodada uma música toca e os jogadores escolhem entre alternativas, recebendo mais pontos conforme a velocidade da resposta. O jogo também possui modo solo, diferentes dificuldades, placar por rodada e estatísticas ao final da partida.",
    role: "Projeto solo: conceito do jogo, identidade visual, experiência multiplayer, interface e desenvolvimento da aplicação.",
    stack: ["JavaScript", "Node.js", "Socket.IO"],
    features: [
      "Salas multiplayer com código de convite",
      "Modo solo e partidas com até 4 jogadores",
      "Configuração de rodadas, tempo e dificuldade",
      "Pontuação baseada na velocidade da resposta",
      "Catálogo musical com diferentes estilos e artistas",
      "Placar por rodada, resultado final e estatísticas da partida"
    ],
    coverImage: "assets/projects/refrao/home.png",
    images: [
      { src: "assets/projects/refrao/home.png", alt: "Tela inicial do jogo Refrão" },
      { src: "assets/projects/refrao/sala.png", alt: "Sala multiplayer e configurações de partida do Refrão" },
      { src: "assets/projects/refrao/contagem.png", alt: "Contagem regressiva antes de uma rodada" },
      { src: "assets/projects/refrao/rodada.png", alt: "Rodada musical com alternativas de resposta" },
      { src: "assets/projects/refrao/resultado-rodada.png", alt: "Resultado de uma rodada no Refrão" },
      { src: "assets/projects/refrao/fim-partida.png", alt: "Tela final com vencedor e estatísticas da partida" }
    ],
    videos: [],
    github: "",
    live: "https://refrao-game.onrender.com/",
  },
  {
    id: "calculadora-windows-ios",
    title: "Calculadora Windows + iOS",
    category: "aplicacoes",
    year: "2024",
    visual: "calculator",
    status: "concluido",
    featured: false,
    shortDescription:
      "Calculadora funcional com visual inspirado no iOS dentro de um desktop web inspirado no Windows.",
    problem:
      "O desafio era transformar uma calculadora simples em uma experiência visual completa, indo além do componente isolado e simulando um pequeno ambiente de desktop no navegador.",
    solution:
      "Foi criada uma interface híbrida com desktop, papel de parede clássico, ícones, barra de tarefas, relógio e uma janela de aplicativo contendo uma calculadora inspirada no iOS. A janela pode ser minimizada, maximizada e fechada, e o menu Iniciar e os elementos do desktop também possuem interações.",
    role: "Projeto solo: conceito visual, interface, interações e desenvolvimento completo em HTML, CSS e JavaScript.",
    stack: ["HTML", "CSS", "JavaScript"],
    features: [
      "Calculadora funcional com operações básicas",
      "Janela com minimizar, maximizar e fechar",
      "Desktop inspirado no Windows",
      "Menu Iniciar e barra de tarefas interativos",
      "Ícones personalizados e relógio em tempo real",
      "Interface responsiva e acabamento visual híbrido Windows + iOS"
    ],
    coverImage: "assets/projects/calculadora/calculadora-desktop.png",
    images: [
      { src: "assets/projects/calculadora/calculadora-desktop.png", alt: "Desktop com a calculadora aberta" },
      { src: "assets/projects/calculadora/calculadora-menu-iniciar.png", alt: "Desktop com menu Iniciar e calculadora aberta" }
    ],
    videos: [],
    github: "",
    live: "",
  },
  {
    id: "water-battle",
    title: "Water Battle",
    category: "aplicacoes",
    year: 2026,
    visual: "water",
    status: "publicado",
    featured: false,
    shortDescription:
      "Aplicação multiplayer para acompanhar consumo de água em forma de disputa entre duas pessoas.",
    problem:
      "Manter o hábito de beber água é chato quando ninguém está olhando. A ideia era transformar isso em algo social e competitivo, para que a hidratação virasse um jogo entre duas pessoas em vez de mais uma meta esquecida.",
    solution:
      "Um app onde dois usuários entram na mesma sala através de um código de convite, definem metas de hidratação e registram o consumo ao longo do dia. Um placar em tempo real mostra quem está mais próximo da meta, com histórico de dias anteriores para acompanhar a evolução.",
    role: "Projeto solo: concepção, design de interface e desenvolvimento completo do front-end e da integração com o back-end.",
    stack: ["HTML", "CSS", "JavaScript", "Firebase"],
    features: [
      "Criação de salas com código de convite exclusivo",
      "Autenticação de usuários",
      "Metas de hidratação personalizadas",
      "Placar em tempo real via Realtime Database",
      "Histórico de consumo por dia",
    ],
    coverImage: "assets/projects/water-battle/home.png",
    images: [
      {
        src: "assets/projects/water-battle/home.png",
        alt: "Tela inicial do Water Battle para criar ou entrar em uma batalha"
      },
      {
        src: "assets/projects/water-battle/batalha-desktop.png",
        alt: "Placar sincronizado e registro de hidratação do Water Battle no desktop"
      },
      {
        src: "assets/projects/water-battle/batalha-mobile.png",
        alt: "Interface responsiva do Water Battle em dispositivo móvel"
      }
    ],
    videos: [],
    github: "https://github.com/JuanGCosta/water-battle",
    live: "https://water-battlee.web.app",
  },

{
  id: "a2",
  title: "A2",
  category: "aplicacoes",
  year: 2026,
  visual: "generic",
  status: "concluido",
    featured: true,
  shortDescription: "Aplicativo web mobile-first para casais, com jogos, atividades compartilhadas e um espaço digital a dois.",
  problem: "A proposta é reunir atividades, memórias e momentos do casal em um único espaço digital simples de acessar no celular.",
  solution: "O A2 é uma aplicação web pensada primeiro para smartphones, com acesso por código da sala do casal, sincronização de dados e atividades interativas para usar em dupla. A experiência tem foco no uso mobile e em recursos compartilhados.",
  role: "Projeto solo: conceito, interface, desenvolvimento e integração com Firebase.",
  stack: [
    "HTML",
    "CSS",
    "JavaScript",
    "Firebase",
    "PWA"
  ],
  features: [
    "Vinculação do casal por código",
    "Jogos e perguntas para casais",
    "Match Movie e Match Date",
    "Cartas de amor e atividades compartilhadas",
    "Jardim virtual e acompanhamento de conquistas"
  ],
  coverImage: "assets/projects/a2/a2-entrada-mobile.webp",
  images: [
    { src: "assets/projects/a2/a2-entrada-mobile.webp", alt: "Tela de entrada do A2 na versão mobile" },
    { src: "assets/projects/a2/a2-inicio-mobile.webp", alt: "Tela inicial do A2 na versão mobile" },
    { src: "assets/projects/a2/a2-jogos-mobile.webp", alt: "Seção de jogos do A2 na versão mobile" },
    { src: "assets/projects/a2/a2-atividades-mobile.webp", alt: "Seção de atividades do A2 na versão mobile: diário, receitas, calendário e conquistas" },
    { src: "assets/projects/a2/a2-jardim-mobile.webp", alt: "Tela do jardim do A2 na versão mobile" },
    { src: "assets/projects/a2/a2-nos-mobile.webp", alt: "Tela Nós do A2 na versão mobile" }
  ],
  videos: [],
  github: "",
  live: ""
},

{
  id: "tom",
  title: "TOM · Agente Financeiro",
  category: "aplicacoes",
  year: 2026,
  visual: "generic",
  status: "publicado",
  featured: false,
  shortDescription: "Aplicação web para organização e acompanhamento das finanças pessoais, com visual próprio e instalação como PWA.",
  problem: "Organizar entradas, gastos, contas recorrentes e metas financeiras de um jeito prático no dia a dia.",
  solution: "O TOM reúne controle de movimentações, contas do mês e metas em uma interface web com identidade própria, pensada para uso recorrente no navegador e com suporte à instalação como aplicativo.",
  role: "Projeto solo: conceito, desenvolvimento, identidade visual e publicação da aplicação.",
  stack: [
    "HTML",
    "CSS",
    "JavaScript",
    "PWA",
    "Vercel"
  ],
  features: [
    "Dashboard com visão geral do saldo",
    "Registro de entradas e gastos",
    "Controle de contas do mês",
    "Metas financeiras com acompanhamento",
    "Acesso pelo navegador e instalação como PWA"
  ],
  coverImage: "assets/projects/tom/tom-dashboard.webp",
  images: [
    { src: "assets/projects/tom/tom-dashboard.webp", alt: "Dashboard principal do TOM" },
    { src: "assets/projects/tom/tom-entradas-gastos.webp", alt: "Tela de entradas e gastos do TOM" },
    { src: "assets/projects/tom/tom-contas-mes.webp", alt: "Tela de contas do mês do TOM" },
    { src: "assets/projects/tom/tom-metas.webp", alt: "Tela de metas financeiras do TOM" }
  ],
  videos: [],
  github: "",
  live: "https://tom-agente-financeiro.vercel.app"
},

{
  id: "palavra-do-dia",
  title: "Palavra do Dia",
  category: "aplicacoes",
  year: 2026,
  visual: "generic",
  status: "concluido",
  featured: false,
  shortDescription: "Aplicação mobile de leitura bíblica, meditação e reflexão diária, pensada para fortalecer a rotina de fé.",
  problem: "Criar um espaço digital acolhedor para transformar leitura bíblica, oração e reflexão em parte da rotina diária.",
  solution: "A aplicação reúne a Palavra do Dia, exercícios de meditação, momentos guiados de oração e um espaço para conversar sobre dúvidas e reflexões. A experiência foi pensada para uso mobile, com uma interface simples e contemplativa.",
  role: "Projeto solo: concepção, interface e desenvolvimento da aplicação.",
  stack: [
    "HTML",
    "CSS",
    "JavaScript",
    "Vercel"
  ],
  features: [
    "Palavra do dia",
    "Exercícios de meditação",
    "Temporizador de oração",
    "Espaço de conversa e reflexão",
    "Interface simples para uso diário"
  ],
  coverImage: "assets/projects/palavra-do-dia/palavra-home.webp",
  images: [
    { src: "assets/projects/palavra-do-dia/palavra-home.webp", alt: "Tela inicial do Palavra do Dia na versão mobile" },
    { src: "assets/projects/palavra-do-dia/palavra-meditar.webp", alt: "Tela de exercícios de meditação do Palavra do Dia na versão mobile" },
    { src: "assets/projects/palavra-do-dia/palavra-temporizador.webp", alt: "Temporizador de oração do Palavra do Dia na versão mobile" },
    { src: "assets/projects/palavra-do-dia/palavra-conversar.webp", alt: "Tela de conversa e reflexão do Palavra do Dia na versão mobile" }
  ],
  videos: [],
  github: "",
  live: ""
},
  {
    id: "aprova-mais",
    title: "Aprova+",
    category: "plataformas",
    year: 2026,
    visual: "aprova",
    status: "desenvolvimento",
    featured: false,
    shortDescription:
      "Plataforma de apoio aos estudos para vestibulares e concursos, com simulados, redação e cronograma.",
    problem:
      "Quem estuda para vestibular ou concurso lida com material espalhado em vários lugares diferentes: simulados aqui, redação ali, cronograma em outro app. O Aprova+ nasceu da ideia de reunir esse fluxo de estudo em um único lugar, adaptado ao tipo de prova que a pessoa está encarando.",
    solution:
      "Uma plataforma com simulados e provas anteriores, módulo de redação com correção e acompanhamento de evolução, cronograma de estudos, mapas mentais e materiais complementares. O dashboard muda de acordo com o vestibular ou concurso escolhido pelo usuário.",
    role: "Projeto solo: arquitetura da plataforma, modelagem de dados e desenvolvimento do front-end e back-end.",
    stack: ["HTML", "CSS", "JavaScript", "Firebase", "Supabase"],
    features: [
      "Simulados e provas por vestibular ou concurso",
      "Módulo de redação com correção e acompanhamento",
      "Cronograma de estudos",
      "Mapas mentais e materiais complementares",
      "Dashboard adaptado ao tipo de prova",
    ],
    coverImage: "assets/projects/aprova-mais/home.png",
    images: [
      {
        src: "assets/projects/aprova-mais/home.png",
        alt: "Página inicial do Aprova+"
      },
      {
        src: "assets/projects/aprova-mais/dashboard-enem.png",
        alt: "Dashboard do Aprova+ para preparação do ENEM"
      },
      {
        src: "assets/projects/aprova-mais/mapa-mental.png",
        alt: "Editor de mapa mental do Aprova+"
      },
      {
        src: "assets/projects/aprova-mais/flashcards.png",
        alt: "Sistema de flashcards do Aprova+"
      }
    ],
    videos: [],
    github: "",
    live: "https://aprovaplus-6bec5.web.app",
  },
  {
    id: "sentrus-safety",
    title: "Sentrus Safety",
    category: "academicos",
    year: 2025,
    visual: "sentrus",
    status: "publicado",
    featured: false,
    shortDescription:
      "Projeto acadêmico de segurança do trabalho com câmera inteligente para identificar uso de EPI.",
    problem:
      "Acidentes de trabalho por ausência de equipamento de proteção individual continuam sendo um problema real em canteiros e indústrias. O projeto propõe usar visão computacional para apoiar a fiscalização do uso correto de EPIs em tempo real.",
    solution:
      "Uma solução que usa câmera inteligente para identificar a presença ou ausência de equipamentos de proteção individual, apresentada como estudo acadêmico com casos de uso, vídeos demonstrativos e um formulário de contato para apresentação do projeto.",
    role: "Desenvolvimento do site de apresentação do projeto e estruturação do material acadêmico.",
    stack: ["HTML", "CSS", "JavaScript"],
    features: [
      "Apresentação do funcionamento da solução",
      "Casos de uso aplicados",
      "Vídeos demonstrativos",
      "Formulário de contato",
      "Material de apresentação acadêmica",
    ],
    coverImage: "assets/projects/sentrus-safety/home.png",
    images: [
      {
        src: "assets/projects/sentrus-safety/home.png",
        alt: "Página inicial do Sentrus Safety"
      },
      {
        src: "assets/projects/sentrus-safety/tecnologia.png",
        alt: "Seção de tecnologia e integração do Sentrus Safety"
      },
      {
        src: "assets/projects/sentrus-safety/assistente-ai.png",
        alt: "Assistente virtual com inteligência artificial do Sentrus Safety"
      }
    ],
    videos: [],
    github: "",
    live: "https://sentrus-safety0.netlify.app",
  },
  {
    id: "mais-perto-do-que-voce-imagina",
    title: "Mais perto do que você imagina",
    category: "academicos",
    year: 2026,
    visual: "generic",
    status: "publicado",
    featured: false,
    shortDescription:
      "Experiência digital de conscientização sobre os cinco tipos de violência contra a mulher reconhecidos pela Lei Maria da Penha.",
    problem:
      "Muitas formas de violência doméstica não são reconhecidas de imediato porque não deixam marcas físicas. O projeto precisava apresentar o tema de forma clara, responsável e acessível, ajudando a identificar sinais de violência psicológica, moral, patrimonial, física e sexual.",
    solution:
      "Uma experiência web narrativa e interativa que explica os cinco tipos de violência, apresenta situações do cotidiano para reflexão, relaciona casos discutidos no trabalho acadêmico e reúne referências e canais oficiais de orientação e atendimento.",
    role: "Desenvolvimento da experiência web e estruturação da apresentação digital do projeto acadêmico.",
    stack: ["HTML", "CSS", "JavaScript"],
    features: [
      "Conteúdo sobre os cinco tipos de violência",
      "Situações interativas para reconhecer sinais de alerta",
      "Casos e referências usados no trabalho acadêmico",
      "Fontes oficiais e base conceitual",
      "Canais oficiais de orientação e atendimento",
    ],
    coverImage: "assets/projects/violencia/violencia-home.png",
    images: [
      { src: "assets/projects/violencia/violencia-home.png", alt: "Página inicial do projeto Mais perto do que você imagina" },
      { src: "assets/projects/violencia/violencia-contexto.png", alt: "Introdução sobre as diferentes formas de violência" },
      { src: "assets/projects/violencia/violencia-psicologica.png", alt: "Seção sobre violência psicológica" },
      { src: "assets/projects/violencia/violencia-moral.png", alt: "Seção sobre violência moral" },
      { src: "assets/projects/violencia/violencia-patrimonial.png", alt: "Seção sobre violência patrimonial" },
      { src: "assets/projects/violencia/violencia-fisica.png", alt: "Seção sobre violência física" },
      { src: "assets/projects/violencia/violencia-sexual.png", alt: "Seção sobre violência sexual" },
      { src: "assets/projects/violencia/violencia-situacoes.png", alt: "Exercício interativo para reconhecer situações de violência" },
      { src: "assets/projects/violencia/violencia-casos.png", alt: "Casos citados no material acadêmico" },
      { src: "assets/projects/violencia/violencia-ajuda.png", alt: "Seção com canais oficiais de informação e ajuda" }
    ],
    videos: [],
    github: "",
    live: "https://violenciaprojeto.netlify.app",
  },

  {
    id: "forca-da-quimica",
    title: "Forca da Química",
    category: "aplicacoes",
    year: 2023,
    visual: "generic",
    status: "concluido",
    featured: false,
    shortDescription:
      "Jogo da forca com tema de química criado durante os primeiros estudos de desenvolvimento front-end.",
    problem:
      "A proposta era praticar lógica de programação e manipulação do DOM criando algo mais interativo do que os exercícios tradicionais de início dos estudos.",
    solution:
      "Desenvolvi um jogo da forca temático de química, com categorias, dicas, controle de erros, teclado virtual e contador de vitórias. O projeto registra uma fase inicial da minha evolução com JavaScript.",
    role: "Projeto solo de estudo: HTML, CSS, lógica do jogo e interações em JavaScript.",
    stack: ["HTML", "CSS", "JavaScript"],
    features: [
      "Categorias de elementos químicos, laboratório e conceitos básicos",
      "Modo misturado",
      "Dicas para cada palavra",
      "Teclado virtual e controle de tentativas",
      "Contador de vitórias"
    ],
    coverImage: "assets/projects/forca-quimica/home.png",
    images: [
      { src: "assets/projects/forca-quimica/home.png", alt: "Tela inicial do jogo Forca da Química" },
      { src: "assets/projects/forca-quimica/laboratorio.png", alt: "Partida na categoria Laboratório" },
      { src: "assets/projects/forca-quimica/misturado.png", alt: "Partida no modo Misturado" }
    ],
    videos: [],
    github: "",
    live: "demo/forca-quimica/jogo-da-forca-quimica-iniciante/index.html",
  },
  {
    id: "jogo-da-velha",
    title: "Jogo da Velha",
    category: "jogos",
    year: 2023,
    visual: "generic",
    status: "concluido",
    featured: false,
    shortDescription:
      "Jogo da velha para dois jogadores criado durante os primeiros estudos de lógica e JavaScript.",
    problem:
      "A proposta era praticar lógica de programação, eventos e manipulação do DOM com um jogo clássico e fácil de testar diretamente no navegador.",
    solution:
      "Desenvolvi um jogo da velha local para duas pessoas, com nomes personalizados, placar de vitórias e empates, identificação automática do vencedor, opção de nova partida e reinício do placar.",
    role: "Projeto solo de estudo: estrutura HTML, estilização CSS e lógica completa do jogo em JavaScript.",
    stack: ["HTML", "CSS", "JavaScript"],
    features: [
      "Partidas locais para dois jogadores",
      "Nomes personalizados para X e O",
      "Detecção automática de vitória e empate",
      "Placar acumulado entre partidas",
      "Nova partida e opção de zerar o placar"
    ],
    coverImage: "assets/projects/jogo-da-velha/home.png",
    images: [
      { src: "assets/projects/jogo-da-velha/home.png", alt: "Tela inicial do Jogo da Velha" },
      { src: "assets/projects/jogo-da-velha/vitoria.png", alt: "Partida encerrada com vitória do jogador X" },
      { src: "assets/projects/jogo-da-velha/empate.png", alt: "Partida encerrada em empate" }
    ],
    videos: [],
    github: "",
    live: "demo/jogo-da-velha/jogo-da-velha-iniciante/index.html",
  },
  {
    id: "calculadora-simples",
    title: "Calculadora Simples",
    category: "aplicacoes",
    year: 2023,
    visual: "simplecalc",
    status: "concluido",
    featured: false,
    shortDescription:
      "Uma das primeiras aplicações que desenvolvi para praticar lógica, DOM, eventos e operações básicas com JavaScript.",
    problem:
      "No início dos estudos em desenvolvimento web, eu precisava transformar conceitos básicos de HTML, CSS e JavaScript em algo funcional, visual e fácil de testar no navegador.",
    solution:
      "Criei uma calculadora simples com teclado numérico, operações matemáticas básicas, botão de limpar, apagar o último caractere e uma interface construída com CSS Grid. O projeto representa uma etapa inicial da minha evolução no front-end.",
    role: "Projeto solo de estudo: estrutura HTML, estilização CSS e lógica em JavaScript.",
    stack: ["HTML", "CSS", "JavaScript"],
    features: [
      "Operações de soma, subtração, multiplicação e divisão",
      "Botão para limpar a operação",
      "Remoção do último caractere digitado",
      "Teclado organizado com CSS Grid",
      "Interface simples e responsiva"
    ],
    coverImage: "assets/projects/calculadora-simples/inicial.png",
    images: [
      { src: "assets/projects/calculadora-simples/inicial.png", alt: "Tela inicial da Calculadora Simples" },
      { src: "assets/projects/calculadora-simples/operacao.png", alt: "Calculadora Simples com uma operação digitada" },
      { src: "assets/projects/calculadora-simples/resultado.png", alt: "Resultado exibido após o cálculo" }
    ],
    videos: [],
    github: "",
    live: "demo/calculadora-iniciante/index.html",
  },
  {
    id: "clima-agora",
    title: "Clima Agora",
    category: "aplicacoes",
    year: 2023,
    visual: "generic",
    status: "concluido",
    featured: false,
    shortDescription:
      "Aplicação de previsão do tempo criada durante os estudos iniciais de JavaScript e consumo de dados externos.",
    problem:
      "A proposta era praticar uma aplicação baseada em busca, trabalhando com dados climáticos e atualização dinâmica da interface a partir da cidade informada pelo usuário.",
    solution:
      "Desenvolvi uma aplicação de clima com pesquisa por cidade, condições atuais, sensação térmica, umidade, vento, temperaturas máxima e mínima e previsão dos próximos dias.",
    role: "Projeto solo de estudo: interface, lógica de busca e integração dos dados climáticos com JavaScript.",
    stack: ["HTML", "CSS", "JavaScript"],
    features: [
      "Pesquisa de clima por cidade",
      "Temperatura e condição atual",
      "Sensação térmica, umidade e vento",
      "Temperaturas máxima e mínima",
      "Previsão para os próximos dias"
    ],
    coverImage: "assets/projects/clima-agora/home.png",
    images: [
      { src: "assets/projects/clima-agora/home.png", alt: "Tela inicial do Clima Agora" },
      { src: "assets/projects/clima-agora/sao-paulo.png", alt: "Previsão do tempo para São Paulo" },
      { src: "assets/projects/clima-agora/sjc.png", alt: "Previsão do tempo para São José dos Campos" }
    ],
    videos: [],
    github: "",
    live: "demo/clima-agora/app-clima-iniciante/index.html",
  },

  {
    id: "meu-financeiro",
    title: "Meu Financeiro",
    category: "aplicacoes",
    year: 2023,
    visual: "generic",
    status: "concluido",
    featured: false,
    shortDescription:
      "Aplicação de controle financeiro pessoal criada para praticar formulários, manipulação de dados e atualização dinâmica da interface com JavaScript.",
    problem:
      "O objetivo era criar uma aplicação intermediária capaz de registrar receitas e despesas e apresentar de forma simples a situação financeira do usuário.",
    solution:
      "Desenvolvi um painel financeiro com saldo atual, totais de receitas e despesas, cadastro e exclusão de lançamentos, histórico, filtros e resumo de gastos por categoria.",
    role: "Projeto solo de estudo: estrutura da interface, estilização, regras de negócio e manipulação dos lançamentos com JavaScript.",
    stack: ["HTML", "CSS", "JavaScript"],
    features: [
      "Cadastro de receitas e despesas",
      "Cálculo automático do saldo atual",
      "Histórico de lançamentos",
      "Filtro por tipo de movimentação",
      "Resumo de despesas por categoria",
      "Exclusão e limpeza dos dados"
    ],
    coverImage: "assets/projects/meu-financeiro/inicial.png",
    images: [
      { src: "assets/projects/meu-financeiro/inicial.png", alt: "Tela inicial do Meu Financeiro" },
      { src: "assets/projects/meu-financeiro/equilibrado.png", alt: "Meu Financeiro com receitas e despesas equilibradas" },
      { src: "assets/projects/meu-financeiro/despesa-adicionada.png", alt: "Meu Financeiro após adicionar uma nova despesa" }
    ],
    videos: [],
    github: "",
    live: "demo/meu-financeiro/controle-financeiro-intermediario/index.html",
  },

];
