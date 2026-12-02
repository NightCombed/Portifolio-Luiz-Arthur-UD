import { DIGITAL_PRESENCE_PARAGRAPHS } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function DigitalPresenceSection() {
  return (
    <section id="presenca-digital" className="section" aria-labelledby="presenca-title">
      <div className="container">
        <SectionHeader number="05" title="Presença digital" headingId="presenca-title" />

        <div className="essay-layout">
          <aside className="reveal">
            <blockquote className="essay-pullquote">
              “Prefiro desenvolver ideias com discrição e compartilhar resultados quando já estão
              suficientemente estruturados.”
            </blockquote>
          </aside>

          <article className="essay-body reveal" aria-label="Reflexão sobre presença digital">
            {DIGITAL_PRESENCE_PARAGRAPHS.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </article>
        </div>
      </div>
    </section>
  );
}
