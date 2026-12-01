import { useState } from 'react';
import { CheckCircle2, Layers, Cpu, Compass } from 'lucide-react';
import { productionProjects, labProjects } from '../../data/portfolioData';
import styles from './Projects.module.css';

function ProductionCard({ project }) {
  const [activeTab, setActiveTab] = useState('case');

  const badgeClass =
    project.accent === 'emerald' ? styles.badgeEmerald : styles.badgeCyan;

  return (
    <article className={styles.projectSheet}>
      <div className={styles.sheetTopBar}>
        <div className={styles.codeGroup}>
          <span className={styles.projectCode}>{project.code}</span>
          <span className={`${styles.statusBadge} ${badgeClass}`}>
            {project.status}
          </span>
        </div>

        <div className={styles.tabSwitch} role="tablist" aria-label={`Vistas de ${project.title}`}>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'case'}
            className={`${styles.tabBtn} ${activeTab === 'case' ? styles.tabActive : ''}`}
            onClick={() => setActiveTab('case')}
          >
            <Layers size={14} />
            Caso de Estudio
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'pipeline'}
            className={`${styles.tabBtn} ${activeTab === 'pipeline' ? styles.tabActive : ''}`}
            onClick={() => setActiveTab('pipeline')}
          >
            <Cpu size={14} />
            Arquitectura
          </button>
        </div>
      </div>

      <div className={styles.sheetBody}>
        <div className={styles.headerBlock}>
          <h3 className={styles.projectTitle}>{project.title}</h3>
          <p className={styles.projectSubtitle}>{project.subtitle}</p>
        </div>

        {activeTab === 'case' ? (
          <div className={styles.caseGrid}>
            <div className={styles.narrativeCol}>
              <div className={styles.narrativeBlock}>
                <h4 className={styles.blockLabel}>EL PROBLEMA REAL</h4>
                <p className={styles.blockText}>{project.problem}</p>
              </div>
              <div className={styles.narrativeBlock}>
                <h4 className={styles.blockLabel}>LA SOLUCIÓN EN PRODUCCIÓN</h4>
                <p className={styles.blockText}>{project.solution}</p>
              </div>
            </div>

            <div className={styles.highlightsCol}>
              <h4 className={styles.blockLabel}>PUNTOS TÉCNICOS CLAVE</h4>
              <ul className={styles.highlightList}>
                {project.highlights.map((item) => (
                  <li key={item} className={styles.highlightItem}>
                    <CheckCircle2 size={16} className={styles.checkIcon} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <div className={styles.pipelineWrapper}>
            <h4 className={styles.blockLabel}>FLUJO OPERATIVO PASO A PASO</h4>
            <div className={styles.pipelineGrid}>
              {project.pipelineSteps.map((node) => (
                <div key={node.step} className={styles.pipelineStep}>
                  <span className={styles.stepNum}>PASO {node.step}</span>
                  <strong className={styles.stepName}>{node.name}</strong>
                  <span className={styles.stepTech}>{node.tech}</span>
                  {node.detail && <p className={styles.stepDetail}>{node.detail}</p>}
                </div>
              ))}
            </div>

            {project.architectureSpecs && (
              <div className={styles.archSpecsBlock}>
                <h4 className={styles.blockLabel}>ESPECIFICACIONES POR CAPA TÉCNICA</h4>
                <div className={styles.archSpecsGrid}>
                  {project.architectureSpecs.map((spec) => (
                    <div key={spec.layer} className={styles.archSpecRow}>
                      <span className={styles.archSpecLayer}>{spec.layer}</span>
                      <span className={styles.archSpecDetail}>{spec.detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        <div className={styles.metricsStrip}>
          {project.metrics.map((m) => (
            <div key={m.detail} className={styles.metricItem}>
              <span className={styles.metricVal}>{m.metric}</span>
              <span className={styles.metricDesc}>{m.detail}</span>
            </div>
          ))}
        </div>
      </div>

      <footer className={styles.sheetFooter}>
        <div className={styles.stackRow}>
          {project.stack.map((tech) => (
            <span key={tech} className={styles.techChip}>
              {tech}
            </span>
          ))}
        </div>
      </footer>
    </article>
  );
}

export default function Projects() {
  return (
    <>
      <section id="proyectos" className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionIndex}>01 // SISTEMAS EN PRODUCCIÓN</span>
            <h2 className={styles.sectionTitle}>Proyectos principales funcionando en el mundo real</h2>
            <p className={styles.sectionLead}>
              Más que demos de práctica, estos dos sistemas nacieron para resolver trabajo operativo real: auditar miles de facturas médicas complejas y gestionar de punta a punta una tienda e inventario de taller.
            </p>
          </div>

          <div className={styles.projectsStack}>
            {productionProjects.map((project) => (
              <ProductionCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section id="laboratorio" className={styles.labSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionIndexAmber}>02 // EN PLANIFICACIÓN & DISEÑO DE PRODUCTO</span>
            <h2 className={styles.sectionTitle}>Próximo proyecto en etapa de definición</h2>
          </div>

          {labProjects.map((wip) => (
            <article key={wip.id} className={styles.wipCard}>
              <div className={styles.wipTop}>
                <div className={styles.codeGroup}>
                  <span className={styles.projectCode}>{wip.code}</span>
                  <span className={styles.badgeAmber}>{wip.status}</span>
                  <span className={styles.coAuthorTag}>
                    <Compass size={13} />
                    {wip.coAuthor}
                  </span>
                </div>
              </div>

              <div className={styles.wipGrid}>
                <div>
                  <h3 className={styles.wipTitle}>{wip.title}</h3>
                  <p className={styles.blockText}>{wip.description}</p>
                </div>

                <div>
                  <h4 className={styles.blockLabel}>ENFOQUE TÉCNICO PROYECTADO</h4>
                  <ul className={styles.highlightList}>
                    {wip.technicalPoints.map((pt) => (
                      <li key={pt} className={styles.highlightItem}>
                        <CheckCircle2 size={16} className={styles.amberIcon} />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className={styles.wipFooter}>
                <span className={styles.wipStackLabel}>STACK PROYECTADO:</span>
                <div className={styles.stackRow}>
                  {wip.stack.map((tech) => (
                    <span key={tech} className={styles.techChip}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
