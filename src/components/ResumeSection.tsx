import { RESUME } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function ResumeSection() {
  return (
    <section id="curriculo" className="section" aria-labelledby="curriculo-title">
      <div className="container">
        <SectionHeader
          number="03"
          title="Formação e currículo"
          headingId="curriculo-section-title"
          className="section-header--resume"
        />

        <div className="resume-toolbar no-print">
          <span className="resume-toolbar__hint">
            Versão resumida em uma página A4 disponível para download direto em PDF.
          </span>
          <a
            href={RESUME.pdfDownloadPath}
            download={RESUME.pdfDownloadFilename}
            className="btn btn--primary"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            <span>Baixar currículo em PDF</span>
          </a>
        </div>

        <article className="resume-sheet reveal" aria-label="Currículo simplificado">
          <header className="resume-header">
            <div>
              <h3 id="curriculo-title" className="resume-header__name">
                {RESUME.personal.name}
              </h3>
              <p className="resume-header__role">
                Estudante de Ensino Médio integrado ao Técnico em Informática
              </p>
            </div>

            <div className="resume-contacts">
              <div className="resume-contact-row">
                <span>{RESUME.personal.city}</span>
              </div>
              <div className="resume-contact-row">
                <a href={RESUME.personal.phoneHref} className="resume-contact-link">
                  {RESUME.personal.phone}
                </a>
              </div>
              <div className="resume-contact-row">
                <a href={RESUME.personal.emailHref} className="resume-contact-link">
                  {RESUME.personal.email}
                </a>
              </div>
            </div>
          </header>

          <div className="resume-body">
            <div className="resume-block">
              <h4 className="resume-block__label">Objetivo</h4>
              <p>{RESUME.objective}</p>
            </div>

            <div className="resume-block">
              <h4 className="resume-block__label">Formação acadêmica</h4>
              <div>
                <p className="resume-edu__inst">{RESUME.education.institution}</p>
                <p className="resume-edu__course">{RESUME.education.course}</p>
                <p className="resume-edu__status">{RESUME.education.status}</p>
              </div>
            </div>

            <div className="resume-block">
              <h4 className="resume-block__label">Curso complementar</h4>
              <ul className="resume-courses-list">
                {RESUME.complementaryCourses.map((course) => (
                  <li key={course.title}>
                    <span className="resume-edu__inst">{course.title}</span>
                    <span className="resume-edu__status"> — {course.status}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Hard Skills e Soft Skills lado a lado no desktop */}
            <div className="resume-skills-split">
              <div className="resume-skills-col">
                <h4 className="resume-block__label">
                  Conhecimentos técnicos
                  <span className="resume-block__sublabel">Hard Skills</span>
                </h4>
                <ul className="hard-skills-list">
                  {RESUME.hardSkills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>

              <div className="resume-skills-col resume-skills-col--soft">
                <h4 className="resume-block__label">
                  Competências comportamentais
                  <span className="resume-block__sublabel">Soft Skills</span>
                </h4>
                <dl className="soft-skills-list">
                  {RESUME.softSkills.map((skill) => (
                    <div key={skill.title} className="soft-skill-item">
                      <dt className="soft-skill-item__title">{skill.title}</dt>
                      <dd className="soft-skill-item__desc">{skill.description}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="resume-block">
              <h4 className="resume-block__label">Projetos e experiências práticas</h4>
              <ul className="resume-experiences">
                {RESUME.practicalExperiences.map((exp) => (
                  <li key={exp.title} className="resume-experience-item">
                    <p className="resume-experience-item__title">{exp.title}</p>
                    <p className="resume-experience-item__desc">{exp.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="resume-honesty-note">
            Nota: experiências práticas desenvolvidas por iniciativa própria durante o Ensino Médio,
            sem vínculo empregatício formal.
          </p>
        </article>
      </div>
    </section>
  );
}
