import { useState } from 'react';
import { profileData } from '../../data/portfolioData';
import { trackEvent } from '../../services/analytics';
import styles from './SidebarRail.module.css';

const sections = [
  { id: 'produccion', num: '01', label: 'Sistemas en producción' },
  { id: 'planificacion', num: '02', label: 'En planificación' },
  { id: 'homelab', num: '03', label: 'Homelab & IA' },
  { id: 'trayectoria', num: '04', label: 'Trayectoria & stack' },
];

export default function SidebarRail({ activeSection, theme, onToggleTheme, hideContact = false }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    trackEvent('copiar_email');
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profileData.email}`;
    }
  };

  return (
    <>
      <aside className={styles.rail}>
        <div className={styles.railTop}>
          <div className={styles.masthead}>
            <span className={styles.location}>{profileData.location}</span>
            <button
              type="button"
              onClick={onToggleTheme}
              className={styles.themeToggle}
            >
              {theme === 'light' ? '[Modo oscuro]' : '[Papel claro]'}
            </button>
          </div>

          <div className={styles.identity}>
            <h1 className={styles.name}>{profileData.name}</h1>
            <p className={styles.tagline}>
              Estudiante de <em>Ingeniería en Sistemas</em> (UTN FRBA) y Técnico en Computación.
            </p>
            <p className={styles.bio}>
              Busco dedicarme al desarrollo de sistemas que resuelvan problemas operativos reales: ya construí desde auditoría documental con IA hasta plataformas web e infraestructura propia en rack.
            </p>
          </div>

          <nav className={styles.indexNav} aria-label="Índice del portafolio">
            {sections.map((sec) => {
              const isActive = activeSection === sec.id;
              return (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className={`${styles.indexLink} ${isActive ? styles.indexActive : ''}`}
                >
                  <span className={styles.indexNum}>{sec.num}</span>
                  <span className={styles.indexLine} aria-hidden="true" />
                  <span className={styles.indexLabel}>{sec.label}</span>
                </a>
              );
            })}
          </nav>
        </div>

        <div className={styles.railBottom}>
          <div className={styles.focusRow}>
            <span className={styles.metaKey}>STACK FOCO</span>
            <span className={styles.metaVal}>Python · JS · React · SQL · Linux · IA</span>
          </div>

          {!hideContact && (
            <div className={styles.contactBlock}>
              <div className={styles.emailRow}>
                <a
                  href={`mailto:${profileData.email}`}
                  className={styles.emailLink}
                  onClick={() => trackEvent('click_email')}
                >
                  {profileData.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={styles.copyAction}
                >
                  {copied ? '[copiado]' : '[copiar]'}
                </button>
              </div>
              <a
                href="tel:+541122458868"
                className={styles.phoneLink}
                onClick={() => trackEvent('click_telefono')}
              >
                {profileData.phone}
              </a>
            </div>
          )}

          <p className={styles.copyright}>© {new Date().getFullYear()} {profileData.name}</p>
        </div>
      </aside>

      {/* Barra de salto móvil compacta */}
      <nav className={styles.mobileJumpBar} aria-label="Navegación rápida">
        {sections.map((sec) => (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            className={`${styles.mobileJumpLink} ${activeSection === sec.id ? styles.mobileJumpActive : ''}`}
          >
            <span>{sec.num}</span> {sec.label.split(' ')[0]}
          </a>
        ))}
      </nav>
    </>
  );
}
