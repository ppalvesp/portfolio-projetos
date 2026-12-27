import { useEffect, useRef, useState } from "react";
import { previewUrl, projects } from "./data/projects.js";
import { navigation, useActiveSection, useAnchorNavigation } from "./hooks/navigation.js";
import { ProjectCard, ProjectDetails } from "./components/Projects.jsx";
import { CaseStudies, FeaturedProject } from "./components/Showcase.jsx";
import { WorkIndex } from "./components/WorkIndex.jsx";

function App() {
  const [area, setArea] = useState("Todos");
  const [selectedProject, setSelectedProject] = useState(null);
  const openerRef = useRef(null);
  const activeSection = useActiveSection();
  useAnchorNavigation();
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

      <main id="conteudo" tabIndex={-1}>
        <section className="hero page-wrap" id="inicio" aria-labelledby="hero-title" tabIndex={-1}>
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
              <a className="primary-link" href="#projetos">Explorar projetos <span aria-hidden="true">↓</span></a>
              <a className="text-link" href="#sobre">Contato</a>
              <a className="text-link" href={previewUrl("curriculo/Pedro-Paulo-Pessoa-Curriculo.pdf")} target="_blank" rel="noopener noreferrer">Currículo (PDF)</a>
            </div>
          </div>
          <WorkIndex />
        </section>

        <FeaturedProject onOpen={openProject} />

        <CaseStudies />

        <section className="projects-section page-wrap" id="projetos" aria-labelledby="projects-title" tabIndex={-1}>
          <div className="section-heading">
            <div>
              <h2 id="projects-title">
                Projetos<span className="gold-dot"> selecionados.</span>
              </h2>
            </div>
            <p>Aplicações, integrações e ferramentas de software.</p>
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
            {area === "Todos" ? " em todas as áreas" : ` na área ${area}`}.
          </p>
          <div className="project-grid">
            {visibleProjects.map(project => (
              <ProjectCard key={project.number} project={project} onOpen={openProject} />
            ))}
          </div>
        </section>

        <section className="about-section" id="sobre" aria-labelledby="about-title" tabIndex={-1}>
          <div className="page-wrap about-inner">
            <div className="about-copy">
              <h2 id="about-title">
                Construir para aprender.
                <br />
                Aprender para <em>construir melhor.</em>
              </h2>
              <div>
                <p>
                  Sou desenvolvedor em formação, com interesse em backend, aplicações web, automação e inteligência artificial. Busco transformar problemas do cotidiano em ferramentas úteis, aprendendo na prática com projetos pessoais e colaborativos.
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
