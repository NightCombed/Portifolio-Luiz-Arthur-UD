import { PROFILE } from '../data/portfolio';

export function HeroSection() {
  return (
    <section id="apresentacao" className="section section--hero" aria-labelledby="hero-name">
      <div className="container">
        <div className="hero-top reveal is-visible">
          <p className="hero-context">
            <span className="hero-context__dot" aria-hidden="true" />
            <span>{PROFILE.contextLine}</span>
          </p>

          <h1 id="hero-name" className="hero-name">
            {PROFILE.fullName}
          </h1>

          <p className="hero-headline">
            Curiosidade para entender<span className="hero-headline__accent">.</span> Iniciativa para
            construir<span className="hero-headline__accent">.</span>
          </p>
        </div>

        <div className="hero-editorial reveal is-visible">
          <div className="hero-meta">
            <p className="hero-meta__item">
              <span className="hero-meta__label">Localidade</span>
              <span>{PROFILE.city}</span>
            </p>
            <p className="hero-meta__item">
              <span className="hero-meta__label">Áreas de interesse</span>
              <span>{PROFILE.interests}</span>
            </p>
            <div className="hero-actions">
              <a href="#projetos" className="btn btn--primary">
                <span>Explorar projetos</span>
                <span aria-hidden="true">↓</span>
              </a>
              <a href="#curriculo" className="btn btn--secondary">
                <span>Currículo</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          <div className="hero-prose">
            {PROFILE.aboutParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
