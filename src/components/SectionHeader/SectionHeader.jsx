import styles from './SectionHeader.module.css';

export default function SectionHeader({ number, kicker, title, emphasis, lead }) {
  return (
    <header className={styles.header}>
      <div className={styles.banner}>
        <span className={styles.num}>{number}</span>
        <span className={styles.divider} aria-hidden="true" />
        <span className={styles.kicker}>{kicker}</span>
      </div>

      <h2 className={styles.heading}>
        {title} {emphasis && <em>{emphasis}</em>}
      </h2>

      {lead && <p className={styles.lead}>{lead}</p>}
    </header>
  );
}
