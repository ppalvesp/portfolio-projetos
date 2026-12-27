import { useEffect, useRef, useState } from "react";

export function ProjectGallery({ project }) {
  const [index, setIndex] = useState(() => {
    const still = project.previews?.findIndex(preview => !preview.src.endsWith(".gif")) ?? -1;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches && still >= 0 ? still : 0;
  });
  const [imageFailed, setImageFailed] = useState(false);
  if (!project.previews?.length) return null;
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
              loading="lazy"
              decoding="async"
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
              Captura {imageIndex + 1}{image.src.endsWith(".gif") ? " (animação)" : ""}
            </button>
          ))}
        </div>
      )}
      <p className="gallery-hint">Clique na imagem para abrir em tamanho original.</p>
    </section>
  );
}

export function ProjectDetails({ project, onDismiss }) {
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
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onDismiss();
      return;
    }
    setClosing(true);
    closeTimerRef.current = window.setTimeout(onDismiss, 210);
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
          {project.repositoryLabel ?? "Ver repositório"} <span aria-hidden="true">↗</span>
        </a>
      ) : (
        <p className="project-status">{project.status}</p>
      )}
    </dialog>
  );
}

export function TechnologyTags({ technologies, label = "Tecnologias" }) {
  return (
    <ul className="technology-list" aria-label={label}>
      {technologies.map(technology => (
        <li key={technology}>{technology}</li>
      ))}
    </ul>
  );
}

export function ProjectCard({ project, onOpen }) {
  return (
    <article className="project-card">
      <div className="card-heading">
        <span className="card-number" aria-hidden="true">{project.number}</span>
        <p className="card-category">{project.category}</p>
      </div>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      {project.evidence && <p className="card-evidence">{project.evidence}</p>}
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
          {project.repositoryLabel ?? "Ver repositório"} <span aria-hidden="true">↗</span>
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
