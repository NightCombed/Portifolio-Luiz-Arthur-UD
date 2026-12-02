import { useEffect, useState } from 'react';
import { DigitalPresenceSection } from './components/DigitalPresenceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PdiSection } from './components/PdiSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeSection } from './components/ResumeSection';
import { NAV_ITEMS } from './data/portfolio';

export function App() {
  const [activeId, setActiveId] = useState<string>('apresentacao');

  useEffect(() => {
    const trackedIds = NAV_ITEMS.map((item) => item.id);
    const elements = trackedIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -60% 0px',
        threshold: 0,
      }
    );

    elements.forEach((el) => sectionObserver.observe(el));

    const revealElements = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: '0px 0px -6% 0px',
        threshold: 0.05,
      }
    );

    revealElements.forEach((el) => {
      if (!el.classList.contains('is-visible')) {
        revealObserver.observe(el);
      }
    });

    return () => {
      sectionObserver.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  return (
    <>
      <a href="#conteudo-principal" className="skip-link">
        Pular para o conteúdo principal
      </a>

      <Navbar activeId={activeId} />

      <main id="conteudo-principal">
        <HeroSection />
        <ProjectsSection />
        <ResumeSection />
        <PdiSection />
        <DigitalPresenceSection />
      </main>

      <Footer />
    </>
  );
}

export default App;
