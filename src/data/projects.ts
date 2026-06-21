export interface Project {
  title: string
  slug: string
  category: string
  role: string
  description: string
  longDescription: string
  technologies: string[]
  highlights: string[]
  image: string
  gallery?: string[]
  video?: string
  videos?: string[]
  github?: string
  demo?: string
  embedUrl?: string
  featured: boolean
  priority?: number
  year: string
}

export const projects: Project[] = [
  {
    title: "Revista Trivento",
    slug: "revista-trivento",
    category: "Plataforma Editorial",
    role: "Líder da Equipe de Desenvolvimento",
    description:
      "Plataforma digital desenvolvida para a Revista Trivento, projeto de extensão acadêmica coordenado pela Faculdade Serra Dourada.",
    longDescription:
      "Atuei como Líder da Equipe de Desenvolvimento na criação da plataforma editorial da Revista Trivento, com foco em performance, organização do conteúdo e experiência do leitor. O projeto envolveu decisões técnicas, alinhamento com stakeholders e entrega contínua.",
    technologies: ["Next.js", "TypeScript", "TailwindCSS", "SEO", "UI/UX"],
    highlights: [
      "Liderança técnica",
      "Plataforma editorial",
      "Gestão de conteúdo",
      "Performance de navegação",
    ],
    image: "/projects/loginRevistaTrivento.png",
    gallery: [
      "/projects/loginRevistaTrivento.png",
      "/projects/imgaparecemeunomecomoautorrevistatrivento.png",
    ],
    demo: "https://revistatrivento.com.br",
    embedUrl: "https://revistatrivento.com.br",
    featured: true,
    priority: 5,
    year: "2025",
  },
  {
    title: "Moschen Stone",
    slug: "moschen-stone",
    category: "Website Internacional",
    role: "Desenvolvedor Full Stack",
    description:
      "Website institucional internacional para apresentar o catálogo de pedras naturais da empresa para clientes de diversos mercados globais.",
    longDescription:
      "Projeto internacional com foco em SEO multilíngue, performance e uma experiência premium alinhada a um público global. A entrega priorizou arquitetura limpa, consistência visual e otimização para indexação e conversão.",
    technologies: ["Next.js", "TypeScript", "TailwindCSS", "SEO Internacional", "Performance"],
    highlights: [
      "SEO internacional",
      "Design premium",
      "Mercado global",
      "Experiência do usuário",
    ],
    image: "/projects/SiteMoschenStone1.png",
    gallery: [
      "/projects/SiteMoschenStone1.png",
      "/projects/SiteMoschenStone2.png",
      "/projects/SiteMoschenStone3.png",
      "/projects/SiteMoschenStone4.png",
      "/projects/SiteMoschenStone5.png",
    ],
    demo: "https://www.moschenstone.com.br/en",
    embedUrl: "https://www.moschenstone.com.br/en",
    featured: true,
    priority: 4,
    year: "2026",
  },
  {
    title: "OdontoFlow",
    slug: "odontoflow",
    category: "SaaS para Clínicas",
    role: "Desenvolvedor Full Stack",
    description:
      "Sistema de gestão para clínicas odontológicas com agenda, controle financeiro, retorno de pacientes, relatórios e dashboards.",
    longDescription:
      "SaaS de gestão para clínicas odontológicas, pensado para centralizar operação, reduzir fricção do time e melhorar retenção com recursos como agenda, retornos e relatórios. O sistema inclui envio de lembretes via WhatsApp, dashboards com indicadores e perfis de acesso personalizados (ex.: recepção, dentistas, admin).",
    technologies: ["React", "Node.js", "PostgreSQL", "SaaS", "Dashboards", "WhatsApp"],
    highlights: [
      "Agenda e operação clínica",
      "Controle financeiro",
      "Relatórios e indicadores",
      "Arquitetura escalável",
    ],
    image: "/projects/img_odontoflow.png",
    video: "/projects/videoOdontoFlow.mp4",
    featured: true,
    priority: 9,
    year: "2025",
  },
  {
    title: "Sistema AESUT",
    slug: "sistema-aesut",
    category: "Sistema Institucional",
    role: "Coordenador de Tecnologia",
    description:
      "Sistema completo desenvolvido para a Associação de Estudantes Universitários e Técnicos Brasil Novo, com forte atuação em backend e liderança técnica.",
    longDescription:
      "Projeto institucional desenvolvido ao longo da minha atuação de dois anos como Coordenador de Tecnologia da AESUT. Conduzi a evolução de um sistema completo em PHP com Laravel, trabalhando lado a lado com um programador sênior para entregar uma solução robusta, alinhada aos processos internos da associação e sustentada por decisões técnicas consistentes. O case reforça minha experiência com liderança, colaboração entre perfis seniores e construção de soluções backend modernas.",
    technologies: ["Laravel", "PHP", "MySQL", "Blade", "Arquitetura Backend"],
    highlights: [
      "Coordenação de tecnologia por 2 anos",
      "Sistema completo em Laravel",
      "Trabalho colaborativo com dev sênior",
      "Liderança técnica e organização",
    ],
    image: "/projects/loginAESUT.png",
    featured: true,
    priority: 3,
    year: "2024",
  },
  {
    title: "CaixaManager CRM",
    slug: "caixamanager-crm",
    category: "CRM / SaaS",
    role: "Fundador e Desenvolvedor Full Stack",
    description:
      "CRM criado sob demanda para varejo e evoluído para uma plataforma SaaS escalável, com foco em vendas, operação e monetização recorrente.",
    longDescription:
      "O CaixaManager nasceu como uma solução sob demanda para organizar o fluxo comercial de uma loja varejista e evoluiu para uma plataforma SaaS com mensalidades acessíveis. Desenvolvi uma arquitetura orientada a produto, com módulos para CRUD de clientes, cadastro de produtos, PDV dinâmico, controle de vendas, crediário próprio, emissão de notas fiscais e automações via WhatsApp. Além da operação das lojas usuárias, mantive um painel administrativo central para gestão dos tenants cadastrados, evidenciando minha capacidade de transformar uma demanda local em um produto escalável e rentável.",
    technologies: ["React", "Node.js", "PostgreSQL", "SaaS", "Multi-tenant", "WhatsApp API"],
    highlights: [
      "Evolução de projeto local para SaaS",
      "PDV dinâmico e crediário próprio",
      "Painel admin para gestão de lojas",
      "Integração com WhatsApp e NF",
    ],
    image: "/projects/dashCaixaManager.png",
    featured: true,
    priority: 1,
    year: "2026",
  },
  {
    title: "Quiz Segmenta",
    slug: "quiz-segmenta",
    category: "Growth / Conversão",
    role: "Arquiteto & Desenvolvedor Full Stack",
    description:
      "Solução completa para otimizar jornada do usuário e aumentar conversão com fluxo dinâmico de direcionamento e dashboard operacional.",
    longDescription:
      "Projeto desenvolvido com foco em conversão e jornada do usuário, indo muito além do front-end. Estruturei a arquitetura da solução desde a entrada do tráfego até a conversão final, com regras de negócio dinâmicas, roteamento inteligente baseado em múltiplos critérios e monitoramento do funil em tempo real. A solução inclui painel administrativo para questionários configuráveis, gestão de cidades e rotas, captura e tratamento de dados com conformidade LGPD, além de controle de acesso e segurança.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Cloud", "LGPD"],
    highlights: [
      "Roteamento inteligente por critérios",
      "Dashboard com métricas em tempo real",
      "Regras dinâmicas configuráveis",
      "LGPD e segurança",
    ],
    image: "/projects/quizSegmenta.png",
    featured: true,
    priority: 2,
    year: "2026",
  },
  {
    title: "AgroTech (Flutter)",
    slug: "agrotech-flutter",
    category: "Mobile Multiplataforma",
    role: "Desenvolvedor Mobile",
    description:
      "Aplicação mobile desenvolvida em Flutter durante atividades acadêmicas focadas em desenvolvimento multiplataforma.",
    longDescription:
      "Aplicação mobile criada com Flutter, priorizando navegação fluida, UX consistente e estrutura preparada para evolução. O projeto reforçou a base de desenvolvimento multiplataforma e organização de telas e estados.",
    technologies: ["Flutter", "Dart", "Mobile", "UX", "Navegação"],
    highlights: [
      "Flutter multiplataforma",
      "Navegação mobile",
      "UX consistente",
      "Base para evolução futura",
    ],
    image: "/projects/img_menu_agrotech_flutter.png",
    featured: false,
    year: "2024",
  },
  {
    title: "Clinix",
    slug: "clinix",
    category: "Mobile / Saúde",
    role: "Desenvolvedor Mobile",
    description:
      "Aplicativo mobile para fisioterapeutas com foco em usabilidade clínica, cadastro e acompanhamento de pacientes, e estrutura pensada para escalar.",
    longDescription:
      "O Clinix é um aplicativo mobile desenvolvido para otimizar a rotina do fisioterapeuta, permitindo cadastro e gestão de pacientes, ficha de anamnese digital e registro de evolução clínica. O projeto foi construído com visão de MVP e escalabilidade, utilizando Flutter + boas práticas de arquitetura e armazenamento em nuvem via Firebase. O case também representa uma conquista acadêmica, premiado em 1º lugar entre projetos do semestre.",
    technologies: ["Flutter", "Dart", "Firebase", "Clean Architecture", "UX"],
    highlights: [
      "CRUD de pacientes",
      "Anamnese e evolução clínica",
      "Cloud com Firebase",
      "UX orientado ao ambiente clínico",
    ],
    image: "/projects/tela_login_clean.png",
    featured: false,
    year: "2025",
  },
  {
    title: "Sistema Hoteleiro",
    slug: "sistema-hoteleiro",
    category: "Sistema Acadêmico",
    role: "Desenvolvedor Full Stack",
    description:
      "Sistema acadêmico para gestão interna de hotéis com reservas, controle operacional e gestão administrativa.",
    longDescription:
      "Projeto acadêmico com visão de produto: gestão de reservas, controle operacional e rotinas administrativas. Mesmo sem assets visuais, a apresentação aqui reflete uma abordagem moderna de UI e arquitetura para expansão futura.",
    technologies: ["TypeScript", "Node.js", "PostgreSQL", "Modelagem", "Clean Code"],
    highlights: [
      "Gestão de reservas",
      "Controle operacional",
      "Rotinas administrativas",
      "Modelagem de sistema",
    ],
    image: "",
    featured: false,
    year: "2023",
  },
  {
    title: "Landing Page Auto Posto",
    slug: "landing-page-auto-posto",
    category: "Conversão & SEO",
    role: "Desenvolvedor Frontend",
    description:
      "Landing page institucional criada para apresentação comercial e geração de contatos, com foco em SEO e conversão.",
    longDescription:
      "Landing page desenhada para conversão, com hierarquia clara, CTA bem posicionado e boas práticas de SEO. Layout responsivo e performance como prioridade para maximizar captação de leads.",
    technologies: ["Next.js", "SEO", "TailwindCSS", "Performance", "Responsivo"],
    highlights: [
      "Conversão orientada a negócio",
      "SEO técnico",
      "Design responsivo",
      "CTA bem distribuído",
    ],
    image: "/projects/img_lp_auto_posto.png",
    featured: false,
    year: "2025",
  },
  {
    title: "Brimports Landing Page",
    slug: "brimports-landing-page",
    category: "Landing Page Comercial",
    role: "Desenvolvedor Frontend",
    description:
      "Landing page criada para apoiar a inauguração da Brimports, combinando design atrativo, clareza comercial e foco em conversão.",
    longDescription:
      "A landing page da Brimports foi desenvolvida para acelerar a comunicação da inauguração da loja e fortalecer a presença digital da marca. Estruturei uma experiência focada em conversão, com navegação intuitiva, informações claras sobre acessórios tecnológicos e assistência técnica, além de um layout pensado para transformar visitas em contatos e vendas. O projeto demonstra domínio em desenvolvimento front-end orientado à experiência do usuário e a resultados comerciais.",
    technologies: ["Next.js", "TailwindCSS", "UI/UX", "Conversão", "Responsivo"],
    highlights: [
      "Apoio ao lançamento de negócio",
      "Foco em conversão",
      "Clareza comercial",
      "Experiência do usuário",
    ],
    image: "/projects/lpBrunoImports.png",
    demo: "https://landing-page-br-imports.vercel.app/",
    embedUrl: "https://landing-page-br-imports.vercel.app/",
    video: "/projects/videoapresntaLPBrunoImportMobile.mp4",
    featured: false,
    year: "2026",
  },
  {
    title: "BloodLink",
    slug: "bloodlink",
    category: "Hackathon / Impacto Social",
    role: "Co-criador (Hackathon)",
    description:
      "Plataforma inteligente para conectar hemocentros e doadores, reduzindo tempo de resposta em situações críticas.",
    longDescription:
      "Projeto desenvolvido em poucas horas durante um hackathon, com foco em impacto social: conectar hemocentros e doadores de sangue para acelerar resposta em situações críticas. A solução foi construída como MVP funcional, aplicando engenharia de software, arquitetura de sistemas, UX/UI, desenvolvimento full stack e prototipação rápida com apoio de IA.",
    technologies: ["Next.js", "TypeScript", "UX/UI", "Arquitetura", "IA"],
    highlights: [
      "1º lugar no Hackathon TRAE.AI (12/06/2026)",
      "MVP funcional em horas",
      "Impacto social real",
      "Entrega sob pressão",
    ],
    image: "/projects/BloodLink.jpeg",
    featured: true,
    priority: 6,
    year: "2026",
  },
  {
    title: "SIEM v2.0",
    slug: "siem-v2",
    category: "Infra & Segurança",
    role: "Arquiteto & Desenvolvedor",
    description:
      "Plataforma educacional inspirada em SOC para coleta, processamento e monitoramento de eventos de segurança em tempo real.",
    longDescription:
      "Projeto desenvolvido na disciplina de Experiência Aplicada em Infraestrutura e Segurança: um SIEM educacional inspirado em práticas de SOC, com pipeline distribuído composto por Collector, Ingest Service, RabbitMQ, Worker, banco de dados e dashboard. Inclui classificação automática de ameaças, trilha de auditoria, RBAC e análise de eventos em tempo real. Demonstra aplicação prática de sistemas distribuídos, segurança e infraestrutura.",
    technologies: ["Python", "Flask", "Docker", "RabbitMQ", "RBAC", "Sistemas Distribuídos"],
    highlights: [
      "Arquitetura distribuída (Collector → Ingest → Queue → Worker)",
      "Monitoramento em tempo real",
      "Classificação de ameaças e auditoria",
      "RBAC e segurança",
    ],
    image: "",
    video: "/projects/videoDashSIEM.mp4",
    featured: true,
    priority: 7,
    year: "2026",
  },
  {
    title: "ENEM Analytics",
    slug: "enem-analytics",
    category: "Dados & Insights",
    role: "Desenvolvedor / Analista de Dados",
    description:
      "Projeto de análise de dados usando microdados do ENEM para transformar grandes volumes em insights para educação.",
    longDescription:
      "Projeto voltado para análise de dados em larga escala a partir dos microdados do ENEM, com foco em transformar volume em informação acionável. Estruturei um pipeline de tratamento e exploração de dados e apresentei resultados de forma clara para apoiar decisões e discussões sobre educação.",
    technologies: ["Python", "Pandas", "Análise de Dados", "Visualização", "ETL"],
    highlights: [
      "Tratamento de dados em larga escala",
      "Insights acionáveis",
      "Visualização e storytelling",
      "Organização de pipeline",
    ],
    image: "",
    video: "/projects/videoEnemAnalytics.mp4",
    featured: false,
    year: "2026",
  },
  {
    title: "Construtor Pro (AI Builders Hackathon)",
    slug: "construtor-pro",
    category: "Hackathon / PWA",
    role: "Co-criador (Hackathon)",
    description:
      "PWA para gestão de obras com dashboards, projetos, orçamento e calculadoras — campeã em hackathon de IA.",
    longDescription:
      "Projeto vencedor desenvolvido em duas horas: um Progressive Web App (PWA) para modernizar gestão de obras e facilitar a operação no canteiro. Inclui dashboard inteligente, gestão de projetos, orçamento detalhado, base de recursos personalizável e calculadoras. Por ser PWA, funciona offline e pode ser instalado em dispositivos. Stack: Next.js (App Router), React/TypeScript, Firebase/Firestore em tempo real, shadcn/ui e Tailwind.",
    technologies: ["Next.js", "TypeScript", "Firebase", "PWA", "shadcn/ui", "TailwindCSS"],
    highlights: [
      "1º lugar no AI Builders Hackathon (14/06/2025)",
      "PWA instalável com offline",
      "MVP em 2 horas",
      "Dashboards e orçamento",
    ],
    image: "/projects/hackathonBuildersAI.png",
    gallery: ["/projects/img_construpro_campeão_hackthon.png", "/projects/img_construpro_campeão_hackthon_2.png"],
    featured: true,
    priority: 8,
    year: "2025",
  },
]

export const featuredProjects = projects
  .filter((p) => p.featured)
  .sort((a, b) => (a.priority ?? 999) - (b.priority ?? 999) || Number(b.year) - Number(a.year))
