export const previewUrl = path => `${import.meta.env.BASE_URL}${path}`;

const aimLogProject = {
  number: "04",
  category: "APLICATIVO DESKTOP · MÉTRICAS E HISTÓRICO",
  title: "Aim Log",
  description:
    "Aplicativo desktop de acompanhamento de desempenho no KovaaK's, com importação automatizada de resultados, histórico de métricas e rotina de avaliação.",
  technologies: ["JavaScript", "React", "Electron", "GitHub Actions"],
  features: ["Rotina de treino e benchmarks guiados", "Importação automatizada de resultados e persistência local", "Testes de armazenamento e atualização", "Distribuição por GitHub Releases e pipeline de build Windows"],
  evidence: "Versão 1.1.5 disponibilizada publicamente para Windows.",
  challenge: "Organizar sessões de treino e benchmarks sem perder o histórico local e sem confundir resultados de modos diferentes.",
  status: "Aplicativo Windows",
  repository: "https://github.com/ppalvesp/aim-progress-app",
  repositoryLabel: "Ver aplicativo",
};

const calculatorTechnologies = [
  "React 18",
  "TypeScript",
  "Vite",
  "Node.js",
  "Go",
  "Web Workers",
  "Tesseract.js",
  "jsPDF",
  "Supabase · protótipo A+",
  "Docker",
  "Nginx",
];

const calculatorProject = {
  number: "05",
  title: "Calculadora de HP efetivo",
  category: "APLICAÇÃO WEB · SIMULAÇÃO E ANÁLISE",
  description: "Aplicação de simulação para Black Desert Online, com análise de dano e sobrevivência, processamento paralelo de cálculos, leitura de imagens por OCR e geração de relatórios em PDF.",
  technologies: calculatorTechnologies,
  features: [
    "Montagem de equipamento, cristais, consumíveis e buffs",
    "Busca de builds sugeridas para diferentes estilos de jogo",
    "Curvas de dano e sobrevivência por classe",
    "Guia de upgrade considerando desempenho e custo",
    "Leitura de prints com OCR e exportação em PDF",
    "Cálculos em Web Workers e resultados guardados no navegador",
  ],
  challenge: "Manter os cálculos compatíveis com os dados do jogo e executar buscas de builds sem bloquear a interface.",
  status: "Em desenvolvimento",
  previews: [
    {
      src: previewUrl("previews/calculator-builder.png"),
      alt: "Tela Montar build da calculadora com estilos, equipamentos e resumo de status.",
      caption: "Montagem de equipamento no modo visitante.",
    },
    {
      src: previewUrl("previews/calculator-combat.png"),
      alt: "Calculadora de combate mostrando os campos do atacante e defensor e o resultado de HP efetivo.",
      caption: "Comparação de dano, HP efetivo e defesas com os valores iniciais.",
    },
  ],
};

export const guildFortressProject = {
  number: "01",
  category: "PROJETO COLABORATIVO · FULL-STACK",
  title: "Guild Fortress Portal",
  description: "Portal de gestão de comunidades com autenticação via Discord, controle de acesso por perfil e fluxos de recrutamento. Contribuição full-stack, da interface às regras de negócio e à persistência de dados.",
  technologies: ["React", "TypeScript", "Python", "REST APIs", "MySQL", "SQLite (testes)", "Discord OAuth2", "Testes automatizados", "Git"],

  contribution: "Desenvolvi o portal do jogador e da equipe administrativa e contribuí para o backend existente, ampliando os serviços, as APIs e os modelos de dados do recrutamento.",
  features: [
    "Integração do fluxo de login Discord, gestão de sessão e interfaces por perfil de acesso",
    "Avaliação PvP e estágio probatório: etapas, decisões administrativas, cargos e mensagens",
    "Alterações em serviços Python, endpoints da API, modelos de dados e migração SQL",
    "Correções de configuração, mensagens de onboarding e transições de cargos",
    "Testes de regressão no backend e testes da interface, incluindo navegador",
  ],
  challenge: "Integrar novas etapas de recrutamento ao sistema existente, preservando as permissões de acesso, a consistência dos dados e os fluxos da comunidade.",
  evidence: "Duas pull requests integradas à branch principal, com validação de backend e frontend. A contribuição mais recente registra 214 testes de backend e 134 de frontend aprovados.",
  status: "Colaboração em projeto existente",
  previews: [{
    src: previewUrl("previews/guild-fortress-portal-login-demo.jpg"),
    alt: "Interface real de acesso ao Guild Fortress, com login Discord, requisitos de acesso e etapas de conexão.",
    caption: "Portal de acesso com autenticação via Discord, em ambiente de demonstração.",
    width: 1348,
    height: 926,
  }],
};

export const backendLabProject = {
  number: "02",
  category: "APLICATIVO DESKTOP · BACKEND / IA",
  title: "Backend Cognitive Lab",
  description: "Plataforma de aprendizagem de engenharia backend com autenticação de usuários, tutor de IA, exercícios em Python e SQL e acompanhamento de progresso.",
  technologies: ["Python", "FastAPI", "Next.js", "TypeScript", "SQLAlchemy", "SQLite", "JWT", "RAG", "MCP", "Tauri / Rust"],
  features: [
    "API FastAPI com cadastro e login por e-mail e senha, JWT e persistência de dados",
    "Banco SQLite embarcado, modelos de dados e migrações",
    "Tutor com RAG e integração MCP; exercícios de Python e SQL",
    "Empacotamento desktop para Windows, atualizações assinadas e testes automatizados",
  ],
  challenge: "Integrar uma aplicação de aprendizado com um motor local de IA e uma API Python, mantendo persistência, distribuição e atualização do aplicativo.",
  evidence: "Versão 0.3.42 publicada com instalador Windows, assinatura e metadados de atualização.",
  repository: "https://github.com/ppalvesp/backend-cognitive-lab",
  status: "Projeto pessoal",
  previews: [{
    src: previewUrl("previews/backend-cognitive-lab-demo.jpg"),
    alt: "Tela inicial real do Backend Cognitive Lab, com painel de estudo e seis fases do roadmap de backend.",
    caption: "Painel de estudo com roadmap e progresso inicial demonstrativo.",
    width: 1363,
    height: 936,
  }],
};

export const nubankProject = {
  number: "03",
  category: "AUTOMAÇÃO · INTEGRAÇÃO DE DADOS",
  title: "Nubank → Notion Sync",
  description: "Integração de dados em Python que automatiza o registro de transações no Notion, com importação de CSV, categorização, prevenção de duplicidades e recuperação de falhas.",
  technologies: ["Python", "Notion API", "CSV", "Testes de regressão"],
  features: [
    "Normalização de dados de fatura e extrato, regras de categorização e deduplicação",
    "Simulação prévia da importação e retentativas em falhas de API",
    "Preservação do CSV quando há importação parcial; reexecução sem duplicar registros",
    "Testes automatizados com dados fictícios e respostas de API simuladas",
  ],
  challenge: "Manter a consistência dos registros mesmo quando a API falha durante uma importação.",
  evidence: "Sete testes de regressão aprovados para cenários incluindo falhas de API, duplicidade e reimportação.",
  status: "Automação pessoal",
};

export const projects = [
  backendLabProject,
  nubankProject,
  aimLogProject,
  calculatorProject,
];

export const caseStudies = [
  {
    id: "guild-fortress",
    eyebrow: "01 · SISTEMA COLABORATIVO",
    title: "Guild Fortress Portal",
    focus: "Autenticação, autorização e regras de negócio em uma aplicação existente.",
    problem: "O recrutamento de jogadores exigia acompanhamento de etapas, avaliações e decisões da equipe. O portal precisava organizar essas informações e aproveitar as permissões e serviços já existentes no Guild Fortress.",
    architecture: [
      ["Interface", "Portal web em React e TypeScript, com área do jogador e da equipe administrativa."],
      ["Integração", "Login via Discord no backend existente; o frontend consulta a sessão e as permissões por API."],
      ["Backend e dados", "Serviços Python, rotas de recrutamento, modelos e migrações SQL para acompanhar o fluxo."],
    ],
    contribution: [
      "Desenvolvimento do frontend integrado e representação dos estados de sessão e acesso.",
      "Contribuições aos recursos de avaliação PvP, estágio probatório, cargos e mensagens de onboarding.",
      "Alterações em serviços, endpoints, modelos, migrações e testes de regressão.",
    ],
    decisions: "Preservar permissões e cargos compartilhados durante mudanças de etapa foi uma prioridade. O novo portal utiliza a API existente, e as contribuições ao backend foram integradas após revisão do mantenedor.",
    result: "Duas pull requests incorporadas à branch principal. As validações registraram 210 e 214 testes de backend, respectivamente, e 134 testes de frontend em cada contribuição.",
    technologies: ["React", "TypeScript", "Python", "REST APIs", "MySQL", "SQLite", "Discord OAuth2", "Git"],
  },
  {
    id: "backend-cognitive-lab",
    eyebrow: "02 · APLICAÇÃO BACKEND",
    title: "Backend Cognitive Lab",
    focus: "Integração de uma interface de aprendizado, um backend local e distribuição desktop.",
    problem: "Transformar o estudo de backend em uma experiência prática e organizada: exercícios, revisão espaçada, progresso e um tutor que usa material de referência.",
    architecture: [
      ["Interface", "Next.js e TypeScript exportados para execução no desktop com Tauri."],
      ["API", "FastAPI e serviços Python para autenticação, estudo, recuperação de contexto e tutoria."],
      ["Persistência e entrega", "SQLAlchemy e SQLite embarcado; empacotamento Windows com Tauri/Rust e atualizações assinadas."],
    ],
    contribution: [
      "Aplicação com cadastro e login por e-mail e senha, uso de JWT e persistência de progresso.",
      "Fluxos de treino em Python e SQL, revisão espaçada, tutor RAG e integração MCP.",
      "Pipeline de build e distribuição de instaladores Windows com teste de saúde do backend.",
    ],
    decisions: "Uma base SQLite local mantém os dados disponíveis sem depender de um servidor de banco separado. O aplicativo reúne frontend e motor Python no instalador; a atualização preserva os dados locais e exige confirmação do usuário.",
    result: "Instalador Windows v0.3.42 publicado, com assinatura e atualização integrada. As instruções de build e testes acompanham a versão.",
    repository: "https://github.com/ppalvesp/backend-cognitive-lab",
    release: "https://github.com/ppalvesp/backend-cognitive-lab/releases/tag/v0.3.42",
    technologies: ["FastAPI", "Python", "Next.js", "SQLAlchemy", "SQLite", "JWT", "RAG", "MCP", "Tauri"],
  },
  {
    id: "nubank-notion-sync",
    eyebrow: "03 · AUTOMAÇÃO DE DADOS",
    title: "Nubank → Notion Sync",
    focus: "Importação idempotente e tratamento de falhas em integração com API.",
    problem: "Registrar transações provenientes de arquivos CSV sem precisar reintroduzir manualmente cada lançamento, evitando duplicidades ao atualizar a mesma base.",
    architecture: [
      ["Entrada", "Leitura dos CSVs exportados e normalização dos registros."],
      ["Processamento", "Regras de categorização, deduplicação e simulação por linha de comando."],
      ["Saída", "Integração com a API do Notion, tratamento de falhas e novas tentativas."],
    ],
    contribution: [
      "Automação em Python para transformar fatura e extrato em registros estruturados.",
      "Regras de deduplicação e correção de importações parciais com reexecução segura.",
      "Testes de regressão usando CSVs fictícios e respostas simuladas do Notion.",
    ],
    decisions: "Uma importação que falha no meio não deve arquivar o CSV como se estivesse concluída. O arquivo fica na entrada para nova tentativa, enquanto o controle de duplicidade evita recriar transações já registradas.",
    result: "Sete testes de regressão aprovados, incluindo falhas de API, reimportação e duplicidade.",
    technologies: ["Python", "CSV", "Notion API", "Testes de regressão"],
  },
];
