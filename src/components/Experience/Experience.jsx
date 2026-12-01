import { Briefcase, GraduationCap, Wrench } from 'lucide-react';
import { experienceData, educationData, skillsMatrix } from '../../data/portfolioData';
import styles from './Experience.module.css';

export default function Experience() {
  return (
    <section id="trayectoria" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionIndex}>04 // TRAYECTORIA LABORAL & FORMACIÓN</span>
          <h2 className={styles.sectionTitle}>Experiencia, estudios y herramientas</h2>
        </div>

        <div className={styles.twoCol}>
          <div className={styles.leftCol}>
            <div className={styles.colHeading}>
              <Briefcase size={16} className={styles.headingIcon} />
              <span>EXPERIENCIA LABORAL</span>
            </div>

            <div className={styles.timeline}>
              {experienceData.map((job) => (
                <article key={`${job.company}-${job.period}`} className={styles.timelineItem}>
                  <span className={styles.period}>{job.period}</span>
                  <h3 className={styles.roleTitle}>{job.role}</h3>
                  <p className={styles.company}>{job.company}</p>
                  <ul className={styles.bulletList}>
                    {job.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          <div className={styles.rightCol}>
            <div className={styles.sideBlock}>
              <div className={styles.colHeading}>
                <GraduationCap size={16} className={styles.headingIcon} />
                <span>EDUCACIÓN</span>
              </div>

              <div className={styles.eduList}>
                {educationData.map((edu) => (
                  <div key={edu.degree} className={styles.eduCard}>
                    <span className={styles.period}>{edu.period}</span>
                    <h3 className={styles.eduDegree}>{edu.degree}</h3>
                    <p className={styles.eduInst}>{edu.institution}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.sideBlock}>
              <div className={styles.colHeading}>
                <Wrench size={16} className={styles.headingIcon} />
                <span>HABILIDADES & STACK</span>
              </div>

              <div className={styles.skillsStack}>
                {skillsMatrix.map((group) => (
                  <div key={group.category} className={styles.skillGroup}>
                    <h4 className={styles.skillCat}>{group.category}</h4>
                    <div className={styles.skillTags}>
                      {group.items.map((item) => (
                        <span key={item} className={styles.skillTag}>
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className={styles.langNote}>
                <span>Idiomas:</span> Español nativo · Inglés (Oral intermedio / Escrito básico)
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
