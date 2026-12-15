const projectsData = [
  {
    id: 1,
    title: "Portal ASA Minas",
    category: "frontend",
    badge: "Em Homologação",
    description: "Desenvolvimento de interfaces responsivas (mobile-first), páginas institucionais de notícias, projetos, rodapé e carrossel dinâmico de parceiros.",
    techs: ["HTML5", "Tailwind CSS", "JavaScript", "Django"],
    image: "./static/img/projects/asa-minas.webp", // Se não tiver print ainda, mude para null
    repoUrl: null,
    liveUrl: null,
    statusText: "Aguardando publicação oficial"
  },
  {
    id: 2,
    title: "Site Institucional DGM Brasil",
    category: "frontend",
    badge: "Em Homologação",
    description: "Criação de website institucional moderno e responsivo, focado em apresentação profissional de serviços, identidade visual e experiência do usuário.",
    techs: ["HTML5", "Tailwind CSS", "JavaScript", "UI Design"],
    image: "./static/img/projects/dgm-brasil.webp", // Se não tiver print ainda, mude para null
    repoUrl: null,
    liveUrl: null,
    statusText: "Aguardando publicação oficial"
  },
  {
    id: 3,
    title: "Study Assistant",
    category: "fullstack",
    badge: "Desktop App",
    description: "Aplicação em Python com interface gráfica criada para organizar estudos do vestibular, permitindo cadastrar e controlar tarefas, prazos e conteúdos de forma intuitiva.",
    techs: ["Python", "Tkinter", "JSON"],
    image: "./static/img/projects/study-assistant.webp",
    repoUrl: "https://github.com/Simelya01/Study-Assistant",
    liveUrl: null,
    statusText: null
  },
  {
    id: 4,
    title: "Automação de Envio de E-mails",
    category: "tools",
    badge: "Automação & n8n",
    description: "Fluxo automatizado construído no n8n para disparo, triagem e roteamento inteligente de e-mails, eliminando tarefas manuais repetitivas.",
    techs: ["n8n", "Webhooks", "Automação", "SMTP / APIs"],
    image: null, // Gera capa técnica automática
    repoUrl: null,
    liveUrl: null,
    statusText: "Workflow Interno"
  },
  {
    id: 5,
    title: "WhatsApp Web Prefixer",
    category: "tools",
    badge: "Extensão & Bugfix",
    description: "Manutenção e correção de bugs em extensão interna do CAA-NM para padronização de prefixos de atendimento no WhatsApp Web após atualizações da plataforma.",
    techs: ["JavaScript", "DOM Manipulation", "Browser Extension"],
    image: "./static/img/projects/demonstracao.gif",
    repoUrl: "https://github.com/Simelya01/whatsapp-web-prefixer",
    liveUrl: null,
    statusText: null
  }
];