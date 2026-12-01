import { useState } from 'react';
import { productionProjects, labProjects } from '../../data/portfolioData';
import styles from './Projects.module.css';

function ProjectChapter({ project, indexLabel }) {
  const [showArch, setShowArch] = useState(false);

  return (
    <article className={styles.chapter}>
      <div className={styles.chapterMeta}>
        <span className={styles.chapterNum}>{indexLabel}</span>
        <span className={styles.chapterStatus}>{project.status}</span>
      </div>

      <h3 className={styles.chapterTitle}>{project.title}</h3>
      <p className={styles.chapterSubtitle}>{project.subtitle}</p>

      {/* Franja editorial de cifras clave sin cajas */}
      <dl className={styles.metricsRow}>
        {project.metrics.map((m) => (
          <div key={m.detail} className={styles.metricCell}>
            <dt className={styles.metricValue}>{m.metric}</dt>
            <dd className={styles.metricDetail}>{m.detail}</dd>
          </div>
        ))}
      </dl>

      <div className={styles.twoColProse}>
        <div>
          <h4 className={styles.subLabel}>El problema</h4>
          <p className={styles.prose}>{project.problem}</p>
        </div>
        <div>
          <h4 className={styles.subLabel}>La solución en producción</h4>
          <p className={styles.prose}>{project.solution}</p>
        </div>
      </div>

      <div className={styles.pointsBlock}>
        <h4 className={styles.subLabel}>Puntos técnicos clave</h4>
        <ul className={styles.dashList}>
          {project.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <div className={styles.actionRow}>
        <button
          type="button"
          className={styles.archToggle}
          onClick={() => setShowArch((prev) => !prev)}
          aria-expanded={showArch}
        >
          {showArch ? 'Ocultar arquitectura técnica [−]' : 'Ver arquitectura técnica [+]'}
        </button>

        <span className={styles.stackInline}>{project.stack.join(' · ')}</span>
      </div>

      <div
        className={`${styles.archCollapse} ${showArch ? styles.archOpen : ''}`}
        aria-hidden={!showArch}
      >
        <div className={styles.archCollapseInner}>
          <div className={styles.archDrawer}>
            <div className={styles.archGroup}>
              <h4 className={styles.subLabel}>Flujo operativo paso a paso</h4>
              <ol className={styles.stepsLedger}>
                {project.pipelineSteps.map((step) => (
                  <li key={step.step} className={styles.stepRow}>
                    <span className={styles.stepIndex}>{step.step}</span>
                    <div className={styles.stepContent}>
                      <div className={styles.stepHeader}>
                        <strong>{step.name}</strong>
                        <span className={styles.stepTech}>{step.tech}</span>
                      </div>
                      <p className={styles.stepDesc}>{step.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {project.architectureSpecs && (
              <div className={styles.archGroup}>
                <h4 className={styles.subLabel}>Especificaciones por capa</h4>
                <dl className={styles.specsTable}>
                  {project.architectureSpecs.map((spec) => (
                    <div key={spec.layer} className={styles.specRow}>
                      <dt className={styles.specLayer}>{spec.layer}</dt>
                      <dd className={styles.specDetail}>{spec.detail}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <>
      <section id="produccion" className={styles.section}>
        <header className={styles.sectionHeader}>
          <span className={styles.sectionTag}>01 / SISTEMAS EN PRODUCCIÓN</span>
          <h2 className={styles.sectionHeading}>
            Trabajo real <em>funcionando</em> en producción
          </h2>
          <p className={styles.sectionLead}>
            Dos sistemas construidos para resolver cuellos de botella concretos: auditoría de miles de facturas médicas y gestión integral de tienda y taller.
          </p>
        </header>

        <div className={styles.chaptersList}>
          {productionProjects.map((project, idx) => (
            <ProjectChapter
              key={project.id}
              project={project}
              indexLabel={`01.${idx + 1}`}
            />
          ))}
        </div>
      </section>

      <section id="planificacion" className={styles.section}>
        <header className={styles.sectionHeader}>
          <span className={styles.sectionTag}>02 / EN PLANIFICACIÓN</span>
          <h2 className={styles.sectionHeading}>
            Próximo proyecto en <em>definición técnica</em>
          </h2>
        </header>

        {labProjects.map((wip) => (
          <article key={wip.id} className={styles.wipEntry}>
            <div className={styles.chapterMeta}>
              <span className={styles.chapterNum}>PRE-MVP</span>
              <span className={styles.chapterStatus}>{wip.status} · {wip.coAuthor}</span>
            </div>

            <h3 className={styles.chapterTitle}>{wip.title}</h3>
            <p className={styles.proseWide}>{wip.description}</p>

            <div className={styles.pointsBlock}>
              <h4 className={styles.subLabel}>Enfoque técnico proyectado</h4>
              <ul className={styles.dashList}>
                {wip.technicalPoints.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>

            <div className={styles.wipStackRow}>
              <span className={styles.metaSmall}>STACK PROYECTADO —</span>
              <span className={styles.stackInline}>{wip.stack.join(' · ')}</span>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
