import { useState, type KeyboardEvent } from 'react';
import { PDI_HORIZONS } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function PdiSection() {
  const [activeHorizonId, setActiveHorizonId] = useState<string>(PDI_HORIZONS[0].id);

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      const nextIndex = (index + 1) % PDI_HORIZONS.length;
      setActiveHorizonId(PDI_HORIZONS[nextIndex].id);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      const prevIndex = (index - 1 + PDI_HORIZONS.length) % PDI_HORIZONS.length;
      setActiveHorizonId(PDI_HORIZONS[prevIndex].id);
    }
  };

  return (
    <section id="pdi" className="section" aria-labelledby="pdi-title">
      <div className="container">
        <SectionHeader
          number="04"
          title="Plano de desenvolvimento"
          headingId="pdi-title"
          lead="Explore os três horizontes temporais do planejamento, conectando cada objetivo futuro às habilidades necessárias e às ações práticas correspondentes."
        />

        <div className="pdi-interactive reveal">
          <div className="pdi-tabs no-print" role="tablist" aria-label="Horizontes do PDI">
            {PDI_HORIZONS.map((horizon, index) => {
              const isSelected = horizon.id === activeHorizonId;
              return (
                <button
                  key={horizon.id}
                  id={`pdi-tab-${horizon.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`pdi-panel-${horizon.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  className={`pdi-tab ${isSelected ? 'is-selected' : ''}`}
                  onClick={() => setActiveHorizonId(horizon.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                >
                  <span className="pdi-tab__num">{horizon.number}</span>
                  <span className="pdi-tab__label">{horizon.term}</span>
                </button>
              );
            })}
          </div>

          <div className="pdi-panels">
            {PDI_HORIZONS.map((horizon) => {
              const isSelected = horizon.id === activeHorizonId;
              return (
                <article
                  key={horizon.id}
                  id={`pdi-panel-${horizon.id}`}
                  role="tabpanel"
                  aria-labelledby={`pdi-tab-${horizon.id}`}
                  className={`pdi-panel ${isSelected ? 'is-active' : 'pdi-panel--hidden'}`}
                >
                  <header className="pdi-panel__header">
                    <span className="pdi-panel__horizon-tag">
                      {horizon.number} — {horizon.term}
                    </span>
                    <p className="pdi-panel__timeframe">{horizon.timeframe}</p>
                  </header>

                  <div className="pdi-goals-grid">
                    {horizon.goals.map((goal) => (
                      <section key={goal.title} className="pdi-goal-column">
                        <div className="pdi-goal-column__head">
                          <span className="pdi-goal-column__num">{goal.label}</span>
                          <h3 className="pdi-goal-column__title">{goal.title}</h3>
                          <p className="pdi-goal-column__desc">{goal.description}</p>
                        </div>

                        <dl className="pdi-goal-column__details">
                          <div className="pdi-detail-row pdi-detail-row--skills">
                            <dt>Habilidades relacionadas</dt>
                            <dd>{goal.skills}</dd>
                          </div>
                          <div className="pdi-detail-row">
                            <dt>Ações práticas</dt>
                            <dd>{goal.action}</dd>
                          </div>
                        </dl>
                      </section>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
