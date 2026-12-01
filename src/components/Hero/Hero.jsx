import { useState } from 'react';
import { MapPin, Mail, Check, Copy, ArrowDownRight, Server } from 'lucide-react';
import { profileData } from '../../data/portfolioData';
import styles from './Hero.module.css';

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profileData.email}`;
    }
  };

  return (
    <section id="inicio" className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.topMeta}>
          <span className={styles.statusPill}>
            <span className={styles.pulseDot} aria-hidden="true" />
            {profileData.availability}
          </span>
          <span className={styles.locationBadge}>
            <MapPin size={14} />
            {profileData.location}
          </span>
        </div>

        <div className={styles.mainGrid}>
          <div className={styles.introCol}>
            <p className={styles.eyebrow}>INGENIERÍA EN SISTEMAS (UTN) · TÉCNICO EN COMPUTACIÓN</p>
            <h1 className={styles.title}>{profileData.name}</h1>
            <p className={styles.roleSubtitle}>{profileData.role}</p>
            <p className={styles.bio}>{profileData.bio}</p>

            <div className={styles.ctaRow}>
              <a href="#proyectos" className={styles.primaryBtn}>
                Ver sistemas en producción
                <ArrowDownRight size={17} />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className={styles.secondaryBtn}
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                <span>{copied ? 'Mail copiado' : profileData.email}</span>
              </button>

              <a href={`mailto:${profileData.email}`} className={styles.ghostBtn} aria-label="Enviar correo">
                <Mail size={16} />
                <span>Escribir</span>
              </a>
            </div>
          </div>

          <aside className={styles.factsPanel} aria-label="Datos clave">
            <div className={styles.panelHeader}>
              <span className={styles.panelCode}>DATOS CLAVE</span>
              <Server size={15} className={styles.panelIcon} />
            </div>

            <dl className={styles.factsList}>
              <div className={styles.factRow}>
                <dt className={styles.factLabel}>Estudio actual</dt>
                <dd className={styles.factValue}>Ingeniería en Sistemas — UTN FRBA</dd>
              </div>
              <div className={styles.factRow}>
                <dt className={styles.factLabel}>Título</dt>
                <dd className={styles.factValue}>Técnico en Computación (E.E.S.T. N° 32)</dd>
              </div>
              <div className={styles.factRow}>
                <dt className={styles.factLabel}>Ubicación</dt>
                <dd className={styles.factValue}>{profileData.location}</dd>
              </div>
              <div className={styles.factRow}>
                <dt className={styles.factLabel}>Stack foco</dt>
                <dd className={styles.factValueMono}>Python · JS · React · SQL · Linux · IA</dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
