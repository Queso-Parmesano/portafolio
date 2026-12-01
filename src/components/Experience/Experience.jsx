import { experienceData, educationData, skillsMatrix } from '../../data/portfolioData';
import styles from './Experience.module.css';

export default function Experience() {
  return (
    <section id="trayectoria" className={styles.section}>
      <header className={styles.sectionHeader}>
        <span className={styles.sectionTag}>04 / TRAYECTORIA & FORMACIÓN</span>
        <h2 className={styles.sectionHeading}>
          Experiencia laboral, <em>estudios</em> y stack
        </h2>
      </header>

      <div className={styles.group}>
        <h3 className={styles.groupLabel}>Experiencia</h3>
        <div className={styles.rows}>
          {experienceData.map((job) => (
            <article key={`${job.company}-${job.period}`} className={styles.row}>
              <span className={styles.period}>{job.period}</span>
              <div className={styles.rowBody}>
                <h4 className={styles.roleTitle}>{job.role}</h4>
                <p className={styles.company}>{job.company}</p>
                <ul className={styles.bullets}>
                  {job.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className={styles.group}>
        <h3 className={styles.groupLabel}>Educación</h3>
        <div className={styles.rows}>
          {educationData.map((edu) => (
            <div key={edu.degree} className={styles.row}>
              <span className={styles.period}>{edu.period}</span>
              <div className={styles.rowBody}>
                <h4 className={styles.roleTitle}>{edu.degree}</h4>
                <p className={styles.company}>{edu.institution}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.group}>
        <h3 className={styles.groupLabel}>Conocimientos & Herramientas</h3>
        <dl className={styles.skillsLedger}>
          {skillsMatrix.map((group) => (
            <div key={group.category} className={styles.skillRow}>
              <dt className={styles.skillCat}>{group.category}</dt>
              <dd className={styles.skillList}>{group.items.join(' · ')}</dd>
            </div>
          ))}
          <div className={styles.skillRow}>
            <dt className={styles.skillCat}>Idiomas</dt>
            <dd className={styles.skillList}>Español nativo · Inglés (Oral intermedio / Escrito básico)</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
