import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div>
          <p className="site-footer__name">
            {PROFILE.fullName}
            <span className="site-footer__accent">.</span>
          </p>
          <p className="site-footer__quote">{PROFILE.footerQuote}</p>
        </div>

        <div className="site-footer__meta">
          <p>IFTO — Campus Palmas</p>
          <p>{PROFILE.city}</p>
          <p>Portfólio Profissional do Futuro</p>
        </div>
      </div>
    </footer>
  );
}
