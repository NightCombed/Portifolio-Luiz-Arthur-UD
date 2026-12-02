import { useEffect, useState } from 'react';
import {
  LULIE_PROJECT,
  RUMONAUTA_PROJECT,
  SCALIUS_PROJECT,
  type ProjectMedia,
} from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

interface MediaCaptionProps {
  media: ProjectMedia;
}

function MediaCaption({ media }: MediaCaptionProps) {
  return (
    <figcaption className="project-figure__caption">
      <p className="project-figure__desc">{media.caption}</p>
      <div className="project-figure__learning-block">
        <span className="project-figure__learning-label">Aprendizado</span>
        <p className="project-figure__learning-text">{media.learning}</p>
      </div>
    </figcaption>
  );
}

export function ProjectsSection() {
  const [selectedMedia, setSelectedMedia] = useState<ProjectMedia | null>(null);

  useEffect(() => {
    if (!selectedMedia) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedMedia(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedMedia]);

  return (
    <section id="projetos" className="section" aria-labelledby="projetos-title">
      <div className="container">
        <SectionHeader
          number="02"
          title="Projetos em destaque"
          headingId="projetos-title"
          lead="Iniciativas autorais desenvolvidas durante o Ensino Médio, reunindo sistemas contínuos, produtos digitais e exploração conceitual — com registros reais integrados à narrativa."
        />

        <div className="projects-editorial">
          {/* PROJETO 01 — LULIE AI */}
          <article className="project-entry reveal" aria-labelledby="project-lulie">
            <header className="project-entry__header">
              <div className="project-entry__kicker">
                <span className="project-entry__num">{LULIE_PROJECT.number}</span>
                <span>{LULIE_PROJECT.meta}</span>
              </div>
              <h3 id="project-lulie" className="project-entry__title">
                {LULIE_PROJECT.name}
              </h3>
              <p className="project-entry__subtitle">{LULIE_PROJECT.subtitle}</p>
            </header>

            {/* 1. Apresentação e infraestrutura */}
            <div className="project-lulie__stage">
              <div className="project-prose project-prose--two-col">
                {LULIE_PROJECT.introParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* 2. Arquitetura (diagrama em destaque com legenda e aprendizado separados lateralmente) */}
            <div className="project-lulie__stage project-lulie__architecture">
              <figure className="project-figure project-figure--architecture">
                <button
                  type="button"
                  className="project-figure__frame"
                  onClick={() => setSelectedMedia(LULIE_PROJECT.architectureImage)}
                  aria-label="Ampliar diagrama da arquitetura da Lulie AI"
                >
                  <img
                    src={LULIE_PROJECT.architectureImage.src}
                    alt={LULIE_PROJECT.architectureImage.alt}
                    loading="lazy"
                  />
                  <span className="project-figure__zoom" aria-hidden="true">
                    Ampliar
                  </span>
                </button>
                <MediaCaption media={LULIE_PROJECT.architectureImage} />
              </figure>
            </div>

            {/* 3. Capacidades e organização inteligente */}
            <div className="project-lulie__stage project-lulie__capabilities">
              <div className="project-prose project-prose--two-col">
                {LULIE_PROJECT.capabilitiesParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* 4. Aplicações práticas + captura real do Telegram */}
            <div className="project-lulie__stage project-lulie__practical">
              <div className="project-prose">
                {LULIE_PROJECT.practicalParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <figure className="project-figure project-figure--chat">
                <button
                  type="button"
                  className="project-figure__frame"
                  onClick={() => setSelectedMedia(LULIE_PROJECT.interactionImage)}
                  aria-label="Ampliar captura de interação da Lulie AI no Telegram"
                >
                  <img
                    src={LULIE_PROJECT.interactionImage.src}
                    alt={LULIE_PROJECT.interactionImage.alt}
                    loading="lazy"
                  />
                  <span className="project-figure__zoom" aria-hidden="true">
                    Ampliar
                  </span>
                </button>
                <MediaCaption media={LULIE_PROJECT.interactionImage} />
              </figure>
            </div>
          </article>

          {/* PROJETO 02 — SCALIUS */}
          <article className="project-entry reveal" aria-labelledby="project-scalius">
            <header className="project-entry__header">
              <div className="project-entry__kicker">
                <span className="project-entry__num">{SCALIUS_PROJECT.number}</span>
                <span>{SCALIUS_PROJECT.meta}</span>
              </div>
              <h3 id="project-scalius" className="project-entry__title">
                {SCALIUS_PROJECT.name}
              </h3>
              <p className="project-entry__subtitle">{SCALIUS_PROJECT.subtitle}</p>
            </header>

            <div className="project-prose project-prose--two-col project-prose--spaced">
              {SCALIUS_PROJECT.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="project-scalius__gallery">
              {SCALIUS_PROJECT.images.map((media) => (
                <figure key={media.id} className="project-figure">
                  <button
                    type="button"
                    className="project-figure__frame"
                    onClick={() => setSelectedMedia(media)}
                    aria-label={`Ampliar captura do Scalius: ${media.caption}`}
                  >
                    <img src={media.src} alt={media.alt} loading="lazy" />
                    <span className="project-figure__zoom" aria-hidden="true">
                      Ampliar
                    </span>
                  </button>
                  <MediaCaption media={media} />
                </figure>
              ))}
            </div>
          </article>

          {/* PROJETO 03 — RUMONAUTA */}
          <article
            className="project-entry project-entry--compact reveal"
            aria-labelledby="project-rumonauta"
          >
            <div className="project-rumonauta__grid">
              <header className="project-entry__header">
                <div className="project-entry__kicker">
                  <span className="project-entry__num">{RUMONAUTA_PROJECT.number}</span>
                  <span>{RUMONAUTA_PROJECT.meta}</span>
                </div>
                <h3 id="project-rumonauta" className="project-entry__title">
                  {RUMONAUTA_PROJECT.name}
                </h3>
                <p className="project-entry__subtitle">{RUMONAUTA_PROJECT.subtitle}</p>
              </header>

              <div className="project-prose">
                {RUMONAUTA_PROJECT.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>

      {selectedMedia ? (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-caption"
          onClick={() => setSelectedMedia(null)}
        >
          <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-dialog__bar">
              <span className="lightbox-dialog__title">Registro visual do projeto</span>
              <button
                type="button"
                className="lightbox-dialog__close"
                onClick={() => setSelectedMedia(null)}
                autoFocus
              >
                Fechar (ESC)
              </button>
            </div>
            <div className="lightbox-dialog__img-wrap">
              <img src={selectedMedia.src} alt={selectedMedia.alt} />
            </div>
            <div id="lightbox-caption" className="lightbox-dialog__caption">
              <p>{selectedMedia.caption}</p>
              <p className="lightbox-dialog__learning">
                <strong>Aprendizado:</strong> {selectedMedia.learning}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
