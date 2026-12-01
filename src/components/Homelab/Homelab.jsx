import { HardDrive, Cpu, ShieldCheck, Gamepad2, Sparkles } from 'lucide-react';
import { homelabData, methodologyData } from '../../data/portfolioData';
import styles from './Homelab.module.css';

const nodeIcons = {
  rack: HardDrive,
  'ai-local': Cpu,
  'mail-net': ShieldCheck,
  games: Gamepad2,
};

export default function Homelab() {
  return (
    <section id="homelab" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionIndex}>03 // INFRAESTRUCTURA FÍSICA & SELF-HOSTING</span>
          <h2 className={styles.sectionTitle}>{homelabData.title}</h2>
          <p className={styles.sectionLead}>{homelabData.lead}</p>
        </div>

        <div className={styles.rackBoard}>
          {homelabData.nodes.map((node) => {
            const Icon = nodeIcons[node.id] || HardDrive;
            return (
              <div key={node.id} className={styles.rackUnit}>
                <div className={styles.unitTop}>
                  <span className={styles.unitTag}>{node.tag}</span>
                  <Icon size={17} className={styles.unitIcon} />
                </div>

                <h3 className={styles.unitTitle}>{node.title}</h3>
                <p className={styles.unitDesc}>{node.description}</p>

                {node.items && node.items.length > 0 && (
                  <div className={styles.unitChips}>
                    {node.items.map((item) => (
                      <span key={item} className={styles.miniChip}>
                        {item}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className={styles.methodBox}>
          <div className={styles.methodHeader}>
            <div className={styles.methodBadge}>
              <Sparkles size={15} />
              <span>WORKFLOW DE DESARROLLO</span>
            </div>
            <h3 className={styles.methodTitle}>{methodologyData.title}</h3>
            <p className={styles.methodSub}>{methodologyData.subtitle}</p>
          </div>

          <div className={styles.pillarsGrid}>
            {methodologyData.pillars.map((pillar) => (
              <div key={pillar.code} className={styles.pillarCell}>
                <span className={styles.pillarCode}>{pillar.code}</span>
                <h4 className={styles.pillarTitle}>{pillar.title}</h4>
                <p className={styles.pillarText}>{pillar.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
