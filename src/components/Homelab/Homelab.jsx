import { homelabData, methodologyData } from '../../data/portfolioData';
import styles from './Homelab.module.css';

export default function Homelab() {
  return (
    <section id="homelab" className={styles.section}>
      <header className={styles.sectionHeader}>
        <span className={styles.sectionTag}>03 / INFRAESTRUCTURA FÍSICA & IA</span>
        <h2 className={styles.sectionHeading}>
          Homelab propio y <em>modelos locales</em>
        </h2>
        <p className={styles.sectionLead}>{homelabData.lead}</p>
      </header>

      <div className={styles.ledger}>
        {homelabData.nodes.map((node, index) => (
          <div key={node.id} className={styles.ledgerRow}>
            <div className={styles.leftMeta}>
              <span className={styles.rowNum}>0{index + 1}</span>
              <div>
                <span className={styles.rowTag}>{node.tag}</span>
                <h3 className={styles.rowTitle}>{node.title}</h3>
              </div>
            </div>

            <div className={styles.rightBody}>
              <p className={styles.rowDesc}>{node.description}</p>
              {node.items && node.items.length > 0 && (
                <p className={styles.inlineMeta}>{node.items.join(' · ')}</p>
              )}
            </div>
          </div>
        ))}
      </div>

      <aside className={styles.methodNote}>
        <span className={styles.noteEyebrow}>MÉTODO DE TRABAJO — {methodologyData.title.toUpperCase()}</span>
        <p className={styles.noteLead}>{methodologyData.subtitle}</p>
        <div className={styles.pillarsRow}>
          {methodologyData.pillars.map((pillar) => (
            <div key={pillar.code} className={styles.pillar}>
              <span className={styles.pillarNum}>{pillar.code}</span>
              <h4 className={styles.pillarTitle}>{pillar.title}</h4>
              <p className={styles.pillarText}>{pillar.text}</p>
            </div>
          ))}
        </div>
      </aside>
    </section>
  );
}
