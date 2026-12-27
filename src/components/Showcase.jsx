import { caseStudies, guildFortressProject, backendLabProject, nubankProject } from "../data/projects.js";
import { ProjectGallery, TechnologyTags } from "./Projects.jsx";

export function FeaturedProject({ onOpen }) {
  const project = guildFortressProject;
  return (
    <section className="featured-section" id="projeto-principal" aria-labelledby="featured-title" tabIndex={-1}>
      <div className="page-wrap">
        <div className="section-kicker">
          <span>PROJETO EM DESTAQUE</span>
          <span className="kicker-rule" aria-hidden="true" />
          <span>CONTRIBUIÇÃO FULL-STACK</span>
        </div>
        <article className="featured-card">
          <div className="featured-copy">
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
              <span>INTERFACE DO PORTAL</span>
            </div>
            {project.previews?.[0] && <figure className="featured-capture">
              <a href={project.previews[0].src} target="_blank" rel="noopener noreferrer" aria-label="Abrir captura do portal em tamanho original">
                <img src={project.previews[0].src} alt={project.previews[0].alt} width={project.previews[0].width} height={project.previews[0].height} loading="lazy" decoding="async" />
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
              <div><strong>2</strong><span>Pull requests<br />integradas</span></div>
              <div><strong>Full-stack</strong><span>Frontend próprio, contribuições<br />ao backend existente</span></div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

export function CaseStudies() {
  return (
    <section className="case-section page-wrap" id="estudos" aria-labelledby="cases-title" tabIndex={-1}>
      <div className="section-heading">
        <div>
          <h2 id="cases-title">Estudos <span className="gold-dot">de caso.</span></h2>
        </div>
        <p>Conheça os desafios, as soluções e os resultados de três projetos.</p>
      </div>
      <div className="case-list">
        {caseStudies.map(study => {
          const relatedProject = study.id === "guild-fortress" ? guildFortressProject : study.id === "backend-cognitive-lab" ? backendLabProject : nubankProject;
          return (
          <details className="case-card" key={study.id} id={"caso-" + study.id}>
            <summary className="case-summary">
              <div>
                <p className="eyebrow">{study.eyebrow.replace(/^\d+ · /, "")}</p>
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
              </div>
              {relatedProject.previews?.length > 0 && <div className="case-part case-gallery"><ProjectGallery project={relatedProject} /></div>}
              <div className="case-part"><h4>Minha contribuição</h4><ul>{study.contribution.map(item => <li key={item}>{item}</li>)}</ul></div>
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
