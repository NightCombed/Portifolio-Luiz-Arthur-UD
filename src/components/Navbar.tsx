import { useState } from 'react';
import { NAV_ITEMS } from '../data/portfolio';

interface NavbarProps {
  activeId: string;
}

export function Navbar({ activeId }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a
          href="#apresentacao"
          className="brand"
          aria-label="Luiz Arthur Silva Lima — Ir para o início"
        >
          <span className="brand__mark" aria-hidden="true">
            L
          </span>
          <span>Luiz Arthur</span>
        </a>

        <nav className="nav-desktop" aria-label="Navegação principal">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'location' : undefined}
              >
                <span className="nav-link__num">{item.number}</span>
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span>{menuOpen ? 'Fechar' : 'Menu'}</span>
        </button>
      </div>

      {menuOpen ? (
        <nav id="mobile-navigation" className="nav-mobile" aria-label="Navegação móvel">
          <div className="container">
            <ul className="nav-mobile__list">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`nav-mobile__link ${isActive ? 'is-active' : ''}`}
                      onClick={handleLinkClick}
                      aria-current={isActive ? 'location' : undefined}
                    >
                      <span>{item.label}</span>
                      <span className="nav-link__num">{item.number}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
