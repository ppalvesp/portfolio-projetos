import { useEffect, useRef, useState } from "react";

const previewUrl = path => `${import.meta.env.BASE_URL}${path}`;

const previousProjects = [
  {
    number: "06",
    category: "FERRAMENTA DE DESENVOLVIMENTO",
    title: "Agente de desenvolvimento com IA",
    description:
      "Agente coordenador reutilizável que encaminha tarefas delimitadas a especialistas, integra os resultados e segue as instruções do projeto.",
    technologies: ["JavaScript", "GitHub Copilot", "Avaliações automatizadas"],
    areas: ["IA"],
    features: ["Coordenação e delegação entre especialistas", "Regras e decisões reutilizáveis entre projetos", "Avaliações para verificar consistência"],
    challenge: "Reutilizar práticas de trabalho sem misturar regras, tecnologias ou decisões específicas de projetos diferentes.",
    status: "Em desenvolvimento · Código-fonte privado",
    previewNote: "Este agente é usado dentro do VS Code e não possui uma interface própria para capturar.",
  },
  {
    number: "07",
    category: "VISUALIZAÇÃO DE AGENTES",
    title: "IDE de visualização de agentes",
    description:
      "Monitor local que representa agentes de IA como redes animadas e acompanha delegações e retornos observados numa sessão autorizada.",
    technologies: ["JavaScript", "Node.js", "Canvas"],
    areas: ["Web", "IA"],
    features: ["Redes animadas de agentes", "Acompanhamento de delegações e retornos", "Estados e ferramentas quando disponíveis na sessão"],
    challenge: "Representar a atividade observada na sessão sem apresentar animações como evidência de trabalho real.",
    status: "Protótipo funcional · Código-fonte privado",
    previews: [
      {
        src: previewUrl("previews/agent-ide-demo.gif"),
        alt: "Demonstração 3D de agentes de desenvolvimento conectados por fluxos animados.",
        caption: "Demonstração visual com dados simulados; os estados e fluxos não representam atividade real de uma sessão.",
        width: 1024,
        height: 768,
      },
      {
        src: previewUrl("previews/agent-ide.png"),
        alt: "Interface do monitor de agentes com lista, área de visualização e inspetor.",
        caption: "Interface real sem eventos carregados. Nenhuma conversa ou atividade privada foi capturada.",
      },
    ],
  },
  {
    number: "08",
    category: "AUTOMAÇÃO PARA WINDOWS",
    title: "Otimizador de Windows",
    description:
      "Ferramenta para investigar problemas de desempenho e preparar propostas de ajustes reversíveis, sempre com revisão e aprovação humana.",
    technologies: ["Python", "APIs de IA", "Testes automatizados"],
    areas: ["IA", "Automação", "Windows"],
    features: ["Investigação de desempenho", "Propostas de ajustes reversíveis", "Revisão e aprovação humana antes de alterações"],
    challenge: "Preparar ajustes reversíveis sem aplicar mudanças no computador antes da revisão humana.",
    status: "Em desenvolvimento · Código-fonte privado",
    previews: [
      {
        src: previewUrl("previews/optimizer.png"),
        alt: "Tela de acesso local do otimizador, com navegação e aviso de acesso restrito.",
        caption: "Tela real de acesso restrito, sem backend conectado. Nenhum diagnóstico ou ajuste foi executado.",
      },
    ],
  },
  {
    number: "09",
    category: "COMUNIDADE · DISCORD",
    title: "Bot de acompanhamento",
    description:
      "Bot que ajuda a organizar um processo probatório: registra participantes, acompanha etapas, documenta avaliações e envia lembretes.",
    technologies: ["TypeScript", "SQLite", "Docker"],
    areas: ["Automação", "Discord"],
    features: ["Registro de participantes", "Acompanhamento de etapas e avaliações", "Envio de lembretes"],
    challenge: "Organizar o acompanhamento dos participantes e manter o registro das etapas e avaliações.",
    status: "Projeto pessoal · Código-fonte privado",
    previewNote: "Ainda não há uma captura de uma conversa de teste do bot sem dados da comunidade.",
  },
  {
    number: "10",
    category: "PRIMEIROS PASSOS NA WEB",
    title: "Portfólio pessoal",
    description: "Projeto de estudo em HTML e CSS, com páginas de apresentação pessoal e currículo.",
    technologies: ["HTML", "CSS"],
    areas: ["Web"],
    features: ["Páginas de apresentação pessoal", "Currículo", "Código disponível em repositório público"],
    challenge: "Explorar a construção de páginas de apresentação com HTML e CSS.",
    repository: "https://github.com/ppalvesp/primeiro-projeto-em-html-css",
    previewNote: "A cópia local deste projeto não está disponível para captura. O repositório público pode ser consultado abaixo.",
  },
  {
    number: "04",
    category: "APP WINDOWS · TREINO DE MIRA",
    title: "Aim Log",
    description:
      "Aplicativo desktop para organizar treinos de mira, acompanhar benchmarks e consultar a evolução das habilidades no KovaaK's.",
    technologies: ["JavaScript", "React", "Electron", "GitHub Actions"],
    areas: ["Windows", "Automação"],
    features: ["Rotina de treino e benchmarks guiados", "Importação automatizada de resultados e persistência local", "Testes de armazenamento e atualização", "Distribuição por GitHub Releases e pipeline de build Windows"],
    evidence: "Versão 1.1.5 disponibilizada publicamente para Windows.",
    challenge: "Organizar sessões de treino e benchmarks sem perder o histórico local e sem confundir resultados de modos diferentes.",
    status: "Aplicativo Windows · Código-fonte privado",
    repository: "https://github.com/ppalvesp/aim-progress-app",
    previewNote: "A distribuição pública contém instaladores e metadados; o código-fonte não é publicado.",
  },
  {
    number: "11",
    category: "AUTOMAÇÃO · PREPARAÇÃO DO WINDOWS",
    title: "Script de preparação pós-formatação",
    description:
      "Projeto para agilizar a configuração do computador e a instalação de aplicativos depois de formatar o Windows.",
    technologies: ["Windows", "Automação"],
    areas: ["Windows", "Automação"],
    features: ["Preparação inicial do computador após a formatação", "Automatização de tarefas repetitivas de configuração"],
    challenge: "Reduzir o trabalho manual para deixar o computador pronto para uso após uma instalação limpa.",
    status: "Projeto pessoal · Código-fonte privado",
    previewNote: "O repositório é privado e não possui uma captura pública do script.",
  },
];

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
  areas: ["Web", "Backend"],
  title: "Calculadora de HP efetivo",
  category: "BLACK DESERT ONLINE · PvP",
  description: "Análise de dano, sobrevivência e melhorias de equipamento para guerras de larga escala em Black Desert Online.",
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
  status: "Em desenvolvimento · Código-fonte privado",
  previews: [
    {
      src: previewUrl("previews/calculator-builder.png"),
      alt: "Tela Montar build da calculadora com estilos, equipamentos e resumo de status.",
      caption: "Montar build — captura real no modo visitante, com o estado inicial da aplicação.",
    },
    {
      src: previewUrl("previews/calculator-combat.png"),
      alt: "Calculadora de combate mostrando os campos do atacante e defensor e o resultado de HP efetivo.",
      caption: "Calculadora — dano, HP efetivo e comparação de defesas com os valores iniciais da aplicação.",
    },
  ],
};

const guildFortressProject = {
  number: "01",
  category: "PROJETO COLABORATIVO · FULL-STACK",
  title: "Guild Fortress Portal",
  description: "Contribuição full-stack para uma plataforma de gestão de comunidades, incluindo integração com Discord, implementação de fluxos de recrutamento, alterações em APIs, migrações de banco de dados e testes automatizados.",
  technologies: ["React", "TypeScript", "Python", "REST APIs", "MySQL", "SQLite (testes)", "Discord OAuth2", "Testes automatizados", "Git"],
  areas: ["Web", "Backend", "Discord"],
  contribution: "Desenvolvimento do portal do jogador e da equipe administrativa, integrado ao sistema existente. O backend original pertence ao mantenedor do Guild Fortress; minhas contribuições ampliaram serviços, rotas, regras de negócio e modelos de dados do recrutamento.",
  features: [
    "Integração do fluxo de login Discord, gestão de sessão e interfaces por perfil de acesso",
    "Avaliação PvP e estágio probatório: etapas, decisões administrativas, cargos e mensagens",
    "Alterações em serviços Python, endpoints da API, modelos de dados e migração SQL",
    "Correções de configuração, mensagens de onboarding e transições de cargos",
    "Testes de regressão no backend e testes da interface, incluindo navegador",
  ],
  challenge: "Integrar novas funcionalidades ao backend existente sem quebrar permissões, consistência dos dados ou fluxos de recrutamento; trabalhar com branches, revisão e integração das contribuições pelo mantenedor.",
  evidence: "Duas pull requests com alterações efetivas de código foram incorporadas à branch principal pelo mantenedor. Uma contribuição registra 210 testes de backend e 134 de frontend aprovados; a seguinte registra 214 testes de backend e 134 de frontend. O backend original não é de minha autoria.",
  status: "Colaboração em projeto existente · Repositórios privados",
  previews: [{
    src: previewUrl("previews/guild-fortress-portal-login-demo.jpg"),
    alt: "Interface real de acesso ao Guild Fortress, com login Discord, requisitos de acesso e etapas de conexão.",
    caption: "Tela original de acesso do portal em ambiente local demonstrativo, com sessão não autenticada simulada; sem dados de membros.",
    width: 1348,
    height: 926,
  }],
};

const backendLabProject = {
  number: "02",
  category: "APLICATIVO DESKTOP · BACKEND / IA",
  title: "Backend Cognitive Lab",
  description: "Aplicativo para estudar engenharia backend com aprendizagem ativa, tutor de IA, prática em Python e SQL e revisão espaçada.",
  technologies: ["Python", "FastAPI", "Next.js", "TypeScript", "SQLAlchemy", "SQLite", "JWT", "RAG", "MCP", "Tauri / Rust"],
  areas: ["Web", "Backend", "IA", "Windows"],
  features: [
    "API FastAPI com cadastro e login por e-mail e senha, JWT e persistência de dados",
    "Banco SQLite embarcado, modelos de dados e migrações",
    "Tutor com RAG e integração MCP; exercícios de Python e SQL",
    "Empacotamento desktop para Windows, atualizações assinadas e testes automatizados",
  ],
  challenge: "Integrar uma aplicação de aprendizado com um motor local de IA e uma API Python, mantendo persistência, distribuição e atualização do aplicativo.",
  evidence: "Versão 0.3.42 publicada com instalador Windows, assinatura e metadados de atualização.",
  repository: "https://github.com/ppalvesp/backend-cognitive-lab",
  status: "Projeto pessoal · Código-fonte público",
  previews: [{
    src: previewUrl("previews/backend-cognitive-lab-demo.jpg"),
    alt: "Tela inicial real do Backend Cognitive Lab, com painel de estudo e seis fases do roadmap de backend.",
    caption: "Interface original em execução local, com perfil de estudo demonstrativo e progresso inicial.",
    width: 1363,
    height: 936,
  }],
};

const nubankProject = {
  number: "03",
  category: "AUTOMAÇÃO · INTEGRAÇÃO DE DADOS",
  title: "Nubank → Notion Sync",
  description: "Automação em Python que importa CSVs de transações para o Notion, conciliando registros, categorizando despesas e evitando lançamentos duplicados.",
  technologies: ["Python", "Notion API", "CSV", "Testes de regressão"],
  areas: ["Backend", "Automação"],
  features: [
    "Normalização de dados de fatura e extrato, regras de categorização e deduplicação",
    "Simulação prévia da importação e retentativas em falhas de API",
    "Preservação do CSV quando há importação parcial; reexecução sem duplicar registros",
    "Testes automatizados com dados fictícios e respostas de API simuladas",
  ],
  challenge: "Garantir consistência numa integração de dados sujeita a falhas parciais e limites da API, sem expor informações financeiras.",
  evidence: "Sete testes de regressão aprovados para cenários incluindo falhas de API, duplicidade e reimportação.",
  status: "Automação pessoal · Código-fonte privado",
  previewNote: "O projeto é descrito sem expor transações, documentos, credenciais ou dados pessoais.",
};

const projects = [
  backendLabProject,
  nubankProject,
  previousProjects.find(project => project.title === "Aim Log"),
  calculatorProject,
  ...previousProjects.filter(project => project.title !== "Aim Log"),
];

const caseStudies = [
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
    decisions: "A aplicação precisava preservar permissões e cargos compartilhados durante mudanças de etapa. As alterações foram organizadas em branches e pull requests, com integração pelo mantenedor. O frontend novo consome a API existente; o backend original é de autoria do mantenedor, não minha.",
    result: "Duas pull requests com alterações efetivas incorporadas à main. As validações registradas nas contribuições incluem 210 e 214 testes de backend, respectivamente, além de 134 testes de frontend em cada uma. Na primeira validação, os testes usaram SQLite de contingência; isso não comprova funcionamento em produção.",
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
    result: "Código-fonte público e instalador Windows v0.3.42 publicado com assinatura e metadados de atualização. O README documenta os testes e a reprodução do build.",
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
    result: "Sete testes de regressão aprovados, incluindo falhas de API, reimportação e duplicidade. O projeto é privado: não são publicados extratos, credenciais, valores financeiros ou código-fonte.",
    technologies: ["Python", "CSV", "Notion API", "Testes de regressão"],
  },
];

const navigation = [
  { id: "projeto-principal", label: "Destaque" },
  { id: "estudos", label: "Estudos" },
  { id: "projetos", label: "Projetos" },
  { id: "sobre", label: "Sobre" },
];

function useActiveSection() {
  const [activeSection, setActiveSection] = useState("inicio");
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const sections = ["inicio", ...navigation.map(item => item.id)];
      const current = sections.findLast(id => document.getElementById(id).getBoundingClientRect().top <= window.innerHeight * 0.35);
      const atBottom = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      setActiveSection(atBottom ? "sobre" : current ?? "inicio");
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  return activeSection;
}

function useScrollReveal() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" },
    );

    document.querySelectorAll("[data-reveal]").forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);
}

function useSmoothAnchorNavigation() {
  useEffect(() => {
    let frame = 0;
    let startTime = 0;

    const stopAnimation = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    };

    const animateTo = (target, hash) => {
      stopAnimation();
      const start = window.scrollY;
      const scrollPadding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      const destination = Math.max(0, target.getBoundingClientRect().top + start - scrollPadding);
      const distance = destination - start;
      startTime = 0;
      window.history.pushState(null, "", hash);

      const step = timestamp => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / 850, 1);
        const eased = progress < 0.5
          ? 4 * progress ** 3
          : 1 - Math.pow(-2 * progress + 2, 3) / 2;
        window.scrollTo({ top: start + distance * eased, behavior: "instant" });

        if (progress < 1) frame = requestAnimationFrame(step);
        else frame = 0;
      };

      frame = requestAnimationFrame(step);
    };

    const handleClick = event => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const link = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
      if (!link || link.classList.contains("skip-link")) return;

      const hash = link.getAttribute("href");
      const target = document.getElementById(hash.slice(1));
      if (!target) return;

      event.preventDefault();
      animateTo(target, hash);
    };

    const stopOnInput = () => stopAnimation();
    document.addEventListener("click", handleClick);
    window.addEventListener("wheel", stopOnInput, { passive: true });
    window.addEventListener("touchstart", stopOnInput, { passive: true });
    return () => {
      document.removeEventListener("click", handleClick);
      window.removeEventListener("wheel", stopOnInput);
      window.removeEventListener("touchstart", stopOnInput);
      stopAnimation();
    };
  }, []);
}

function ProjectGallery({ project }) {
  const [index, setIndex] = useState(0);
  const [imageFailed, setImageFailed] = useState(false);
  if (!project.previews?.length) {
    return (
      <section className="project-gallery" aria-label="Prévia visual">
        <h3>Prévia visual</h3>
        <p>{project.previewNote}</p>
      </section>
    );
  }
  const preview = project.previews[index];
  return (
    <section className="project-gallery" aria-label="Capturas reais do projeto">
      <h3>Prévia do projeto</h3>
      <figure>
        {imageFailed ? (
          <p role="alert">Não foi possível carregar esta captura. Recarregue a página para tentar novamente.</p>
        ) : (
          <a href={preview.src} target="_blank" rel="noopener noreferrer" aria-label="Abrir captura em tamanho original">
            <img
              src={preview.src}
              alt={preview.alt}
              width={preview.width ?? 1440}
              height={preview.height ?? 1000}
              onError={() => setImageFailed(true)}
            />
          </a>
        )}
        <figcaption aria-live="polite">{preview.caption}</figcaption>
      </figure>
      {project.previews.length > 1 && (
        <div className="gallery-controls" role="group" aria-label="Escolher captura">
          {project.previews.map((image, imageIndex) => (
            <button
              type="button"
              key={image.src}
              aria-pressed={index === imageIndex}
              onClick={() => {
                setIndex(imageIndex);
                setImageFailed(false);
              }}
            >
              Captura {imageIndex + 1}
            </button>
          ))}
        </div>
      )}
      <p className="gallery-hint">Clique na imagem para abrir em tamanho original.</p>
    </section>
  );
}

function ProjectDetails({ project, onDismiss }) {
  const dialogRef = useRef(null);
  const closeTimerRef = useRef(0);
  const [visible, setVisible] = useState(false);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    document.documentElement.classList.add("has-project-dialog");
    const frame = requestAnimationFrame(() => setVisible(true));
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(closeTimerRef.current);
      if (dialog.open) dialog.close();
      document.documentElement.classList.remove("has-project-dialog");
    };
  }, []);

  function dismiss() {
    if (closing || closeTimerRef.current) return;
    setClosing(true);
    closeTimerRef.current = window.setTimeout(onDismiss, 270);
  }

  return (
    <dialog
      ref={dialogRef}
      className={`project-dialog${visible ? " is-visible" : ""}${closing ? " is-closing" : ""}`}
      aria-labelledby="dialog-title"
      onCancel={event => {
        event.preventDefault();
        dismiss();
      }}
    >
      <div className="dialog-heading">
        <p className="eyebrow">{project.category}</p>
        <button type="button" className="dialog-close" onClick={dismiss} autoFocus>
          Fechar <span aria-hidden="true">×</span>
        </button>
      </div>
      <h2 id="dialog-title">{project.title}</h2>
      <p className="dialog-description">{project.description}</p>
      {project.contribution && <><h3>Minha contribuição</h3><p>{project.contribution}</p></>}
      {project.evidence && <><h3>Resultados e validação</h3><p>{project.evidence}</p></>}
      <ProjectGallery project={project} />
      <h3>Recursos</h3>
      <ul className="dialog-features">
        {project.features.map(feature => <li key={feature}>{feature}</li>)}
      </ul>
      <h3>Desafio do projeto</h3>
      <p>{project.challenge}</p>
      <h3>Tecnologias</h3>
      <TechnologyTags technologies={project.technologies} />
      {project.repository ? (
        <a className="card-link" href={project.repository} target="_blank" rel="noopener noreferrer">
          Ver repositório público <span aria-hidden="true">↗</span>
        </a>
      ) : (
        <p className="project-status">{project.status}</p>
      )}
    </dialog>
  );
}

function TechnologyTags({ technologies, label = "Tecnologias" }) {
  return (
    <ul className="technology-list" aria-label={label}>
      {technologies.map(technology => (
        <li key={technology}>{technology}</li>
      ))}
    </ul>
  );
}

function ProjectCard({ project, onOpen }) {
  return (
    <article className="project-card">
      <div className="card-heading">
        <span className="card-number">{project.number}</span>
      </div>
      <p className="card-category">{project.category}</p>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      {project.title === "Backend Cognitive Lab" && project.previews?.[0] && <figure className="card-capture">
        <img src={project.previews[0].src} alt={project.previews[0].alt} width={project.previews[0].width} height={project.previews[0].height} loading="lazy" />
        <figcaption>Interface real · ambiente de demonstração</figcaption>
      </figure>}
      <TechnologyTags technologies={project.technologies} />
      <button
        type="button"
        className="project-details-button"
        aria-haspopup="dialog"
        aria-label={`Conhecer projeto: ${project.title}`}
        onClick={event => onOpen(project, event.currentTarget)}
      >
        Conhecer projeto <span aria-hidden="true">↗</span>
      </button>
      {project.repository ? (
        <a className="card-link" href={project.repository} target="_blank" rel="noopener noreferrer">
          Ver repositório <span aria-hidden="true">↗</span>
        </a>
      ) : (
        <p className="project-status">
          <span className="status-dot" aria-hidden="true" />
          {project.status}
        </p>
      )}
    </article>
  );
}

function HeroArtwork() {
  return (
    <div className="hero-art" aria-hidden="true">
      <div className="art-grid" />
      <div className="art-panel panel-main">
        <span className="panel-label">PRODUTO</span>
        <strong>IDEIA</strong>
        <span className="panel-arrow">→</span>
        <strong>FERRAMENTA</strong>
      </div>
      <div className="art-panel panel-small panel-top">
        <span>WEB</span>
        <b>01</b>
      </div>
      <div className="art-panel panel-small panel-bottom">
        <span>IA</span>
        <b>02</b>
      </div>
      <div className="art-stamp">
        <span>P⁴</span>
        <small>PROGRAMADOR</small>
      </div>
    </div>
  );
}

function FeaturedProject({ onOpen }) {
  const project = guildFortressProject;
  return (
    <section className="featured-section" id="projeto-principal" aria-labelledby="featured-title" data-reveal>
      <div className="page-wrap">
        <div className="section-kicker">
          <span>01 — PROJETO EM DESTAQUE</span>
          <span className="kicker-rule" aria-hidden="true" />
          <span>CONTRIBUIÇÃO FULL-STACK</span>
        </div>
        <article className="featured-card">
          <div className="featured-copy">
            <p className="eyebrow">DESENVOLVIMENTO COLABORATIVO</p>
            <h2 id="featured-title">Guild Fortress<br /><em>Portal</em></h2>
            <p>{project.description}</p>
            <ul className="feature-list" aria-label="Principais recursos">
              <li>Portal do jogador e da staff</li>
              <li>Autenticação integrada ao Discord</li>
              <li>Regras de negócio e migrações SQL</li>
            </ul>
            <TechnologyTags technologies={project.technologies} />
            <button
              type="button"
              className="project-details-button"
              aria-haspopup="dialog"
              aria-label={"Conhecer projeto: " + project.title}
              onClick={event => onOpen(project, event.currentTarget)}
            >
              Conhecer projeto <span aria-hidden="true">↗</span>
            </button>
            <p className="project-status"><span className="status-dot" aria-hidden="true" />{project.status}</p>
          </div>
          <div className="featured-visual contribution-visual" aria-label="Resumo técnico das contribuições">
            <div className="contribution-caption">
              <span>EVIDÊNCIA VISUAL · INTERFACE</span>
              <span>GUILD FORTRESS</span>
            </div>
            {project.previews?.[0] && <figure className="featured-capture">
              <a href={project.previews[0].src} target="_blank" rel="noopener noreferrer" aria-label="Abrir captura do portal em tamanho original">
                <img src={project.previews[0].src} alt={project.previews[0].alt} width={project.previews[0].width} height={project.previews[0].height} />
              </a>
              <figcaption>{project.previews[0].caption}</figcaption>
            </figure>}
            {!project.previews?.length && <div className="contribution-flow">
              <div className="contribution-layer">
                <span className="layer-index">01</span>
                <div><h3>Interface web</h3><p>React · TypeScript · portal do jogador e da staff</p></div>
              </div>
              <div className="contribution-layer">
                <span className="layer-index">02</span>
                <div><h3>API e regras de negócio</h3><p>Python · recrutamento · integração com Discord</p></div>
              </div>
              <div className="contribution-layer">
                <span className="layer-index">03</span>
                <div><h3>Persistência e validação</h3><p>MySQL · migrações · testes de regressão</p></div>
              </div>
            </div>}
            <div className="contribution-proof">
              <div><strong>2</strong><span>PRs com alterações<br />incorporadas à main</span></div>
              <div><strong>Full-stack</strong><span>Frontend próprio, contribuições<br />ao backend existente</span></div>
            </div>
            <p className="contribution-note">Contribuição ao projeto existente; o backend original é do mantenedor.</p>
          </div>
        </article>
      </div>
    </section>
  );
}

function CaseStudies() {
  return (
    <section className="case-section page-wrap" id="estudos" aria-labelledby="cases-title" data-reveal>
      <div className="section-heading">
        <div>
          <p className="eyebrow">ENGENHARIA EM PRÁTICA</p>
          <h2 id="cases-title">Estudos <span className="gold-dot">de caso.</span></h2>
        </div>
        <p>Três projetos para entender o problema, a arquitetura, as decisões técnicas e as evidências de resultado.</p>
      </div>
      <div className="case-list">
        {caseStudies.map(study => {
          const relatedProject = study.id === "guild-fortress" ? guildFortressProject : study.id === "backend-cognitive-lab" ? backendLabProject : nubankProject;
          return (
          <details className="case-card" key={study.id} id={"caso-" + study.id}>
            <summary className="case-summary">
              <div>
                <p className="eyebrow">{study.eyebrow}</p>
                <h3>{study.title}</h3>
                <p>{study.focus}</p>
              </div>
              <span className="case-toggle" aria-hidden="true"></span>
            </summary>
            <div className="case-body">
              <div className="case-part"><h4>Problema</h4><p>{study.problem}</p></div>
              <div className="case-part"><h4>Arquitetura</h4>
                <div className="case-flow">
                  {study.architecture.map(([label, detail]) => (
                    <div key={label}><strong>{label}</strong><p>{detail}</p></div>
                  ))}
                </div>
                <p className="case-note">Esquema técnico de alto nível; não representa a infraestrutura de produção.</p>
              </div>
              {relatedProject.previews?.length > 0 && <div className="case-part case-gallery"><ProjectGallery project={relatedProject} /></div>}
              <div className="case-part"><h4>Contribuições do projeto</h4><ul>{study.contribution.map(item => <li key={item}>{item}</li>)}</ul></div>
              <div className="case-part"><h4>Decisões e desafios</h4><p>{study.decisions}</p></div>
              <div className="case-part case-result"><h4>Resultados e validação</h4><p>{study.result}</p></div>
              <TechnologyTags technologies={study.technologies} />
              {study.repository && <div className="case-links">
                <a className="text-link" href={study.repository} target="_blank" rel="noopener noreferrer">Código e documentação</a>
                <a className="text-link" href={study.release} target="_blank" rel="noopener noreferrer">Versão publicada</a>
              </div>}
            </div>
          </details>
          );
        })}
      </div>
    </section>
  );
}

function App() {
  const [area, setArea] = useState("Todos");
  const [selectedProject, setSelectedProject] = useState(null);
  const openerRef = useRef(null);
  const activeSection = useActiveSection();
  useScrollReveal();
  useSmoothAnchorNavigation();
  const visibleProjects = projects.filter(project => area === "Todos" || project.areas.includes(area));

  function openProject(project, opener) {
    openerRef.current = opener;
    setSelectedProject(project);
  }

  function dismissProject() {
    setSelectedProject(null);
  }

  useEffect(() => {
    if (!selectedProject && openerRef.current?.isConnected) openerRef.current.focus();
  }, [selectedProject]);

  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <header className="site-header">
        <a className="wordmark" href="#inicio" aria-label="Início do portfólio de Pedro Paulo Pessoa">
          <span className="wordmark-mark" aria-hidden="true">
            P⁴
          </span>
          <span className="wordmark-name">
            PROGRAMADOR PEDRO PAULO PESSOA
            <span className="wordmark-divider"> / PORTFÓLIO</span>
          </span>
        </a>
        <nav className="site-nav" aria-label="Navegação principal">
          {navigation.map(item => (
            <a key={item.id} href={`#${item.id}`} aria-current={activeSection === item.id ? "location" : undefined}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="header-link" href="https://github.com/ppalvesp" target="_blank" rel="noopener noreferrer">
          GitHub <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main id="conteudo">
        <section className="hero page-wrap" id="inicio" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="status-dot" aria-hidden="true" />
              DESENVOLVIMENTO DE SOFTWARE / AUTOMAÇÃO / IA
            </p>
            <h1 id="hero-title">
              Pedro Paulo
              <br />
              <em>Pessoa.</em>
            </h1>
            <p className="hero-role">Desenvolvimento de software · Em formação</p>
            <p className="hero-description">
              Projetos pessoais e contribuições colaborativas em desenvolvimento web, backend, APIs, bancos de dados, automação e inteligência artificial, com foco em resolver problemas reais.
            </p>
            <div className="hero-actions">
              <a className="text-link" href="#projetos">Explorar projetos <span aria-hidden="true">↓</span></a>
              <a className="text-link" href="#sobre">Contato</a>
              <a className="text-link" href={previewUrl("curriculo/Pedro-Paulo-Pessoa-Curriculo.pdf")} target="_blank" rel="noopener noreferrer">Currículo (PDF)</a>
            </div>
          </div>
          <HeroArtwork />
          <div className="hero-index">
            <span>01</span>
            <span className="index-line" aria-hidden="true" />
            <span>PORTFÓLIO</span>
          </div>
        </section>

        <FeaturedProject onOpen={openProject} />

        <CaseStudies />

        <section className="projects-section page-wrap" id="projetos" aria-labelledby="projects-title" data-reveal>
          <div className="section-heading">
            <div>
              <p className="eyebrow">PROJETOS E COMPETÊNCIAS</p>
              <h2 id="projects-title">
                Projetos<span className="gold-dot"> selecionados.</span>
              </h2>
            </div>
            <p>Aplicações, integrações e ferramentas em diferentes estágios, da automação à entrega de software.</p>
          </div>
          <div className="project-filters" role="group" aria-label="Filtrar outros projetos por área">
            {["Todos", "Web", "Backend", "IA", "Automação", "Discord", "Windows"].map(filter => (
              <button key={filter} type="button" aria-pressed={area === filter} onClick={() => setArea(filter)}>
                {filter}
              </button>
            ))}
          </div>
          <p className="filter-summary" role="status">
            {visibleProjects.length} {visibleProjects.length === 1 ? "projeto" : "projetos"}
            {area === "Todos" ? " em todas as áreas" : ` na área ${area}`}. O Guild Fortress permanece em destaque acima.
          </p>
          <div className="project-grid">
            {visibleProjects.map(project => (
              <ProjectCard key={project.number} project={project} onOpen={openProject} />
            ))}
          </div>
        </section>

        <section className="about-section" id="sobre" aria-labelledby="about-title" data-reveal>
          <div className="page-wrap about-inner">
            <p className="eyebrow">SOBRE ESTE ESPAÇO</p>
            <div className="about-copy">
              <h2 id="about-title">
                Construir para aprender.
                <br />
                Aprender para <em>construir melhor.</em>
              </h2>
              <div>
                <p>
                  Este portfólio reúne projetos pessoais e contribuições colaborativas em desenvolvimento de software. A seleção apresenta o problema resolvido, as tecnologias utilizadas, as contribuições efetivas e o estágio de cada trabalho. Projetos privados são descritos sem publicar seus dados ou código-fonte.
                </p>
                <a className="text-link" href="https://github.com/ppalvesp" target="_blank" rel="noopener noreferrer">
                  Acompanhe no GitHub <span aria-hidden="true">↗</span>
                </a>
                <div className="contact-details">
                  <h3>Contato</h3>
                  <a className="text-link" href="mailto:ppalvesp.med@gmail.com">
                    ppalvesp.med@gmail.com <span aria-hidden="true">↗</span>
                  </a>
                  <a className="text-link" href="https://www.linkedin.com/in/pedro-paulo-alves-pessoa-9ba343368/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                  <a className="text-link" href={previewUrl("curriculo/Pedro-Paulo-Pessoa-Curriculo.pdf")} target="_blank" rel="noopener noreferrer">
                    Currículo em PDF
                  </a>
                  <a className="text-link" href={previewUrl("curriculo/Pedro-Paulo-Pessoa-Curriculo.docx")} download>
                    Currículo em DOCX
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer page-wrap">
        <a className="wordmark" href="#inicio">
          <span className="wordmark-mark" aria-hidden="true">
            P⁴
          </span>
          <span className="wordmark-name">PROGRAMADOR PEDRO PAULO PESSOA</span>
        </a>
        <p>Feito com curiosidade e vontade de aprender.</p>
        <a href="https://github.com/ppalvesp" target="_blank" rel="noopener noreferrer">
          GitHub <span aria-hidden="true">↗</span>
        </a>
        <span className="footer-year">PORTFÓLIO · {new Date().getFullYear()}</span>
      </footer>
      {selectedProject && <ProjectDetails project={selectedProject} onDismiss={dismissProject} />}
    </>
  );
}

export default App;
