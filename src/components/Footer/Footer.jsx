import { useState } from 'react';
import { Mail, Phone, MapPin, Copy, Check, ArrowUp } from 'lucide-react';
import { profileData } from '../../data/portfolioData';
import styles from './Footer.module.css';

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const copyMail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profileData.email}`;
    }
  };

  return (
    <footer id="contacto" className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.contactCard}>
          <div className={styles.left}>
            <span className={styles.indexTag}>05 // CONTACTO DIRECTO</span>
            <h2 className={styles.heading}>¿Charlamos sobre una posición o proyecto?</h2>
            <p className={styles.subtext}>
              Podés escribirme directo por correo o teléfono. Respondo rápido y puedo mostrar demos funcionales de cualquiera de los sistemas.
            </p>
          </div>

          <div className={styles.right}>
            <div className={styles.contactRow}>
              <a href={`mailto:${profileData.email}`} className={styles.mailBtn}>
                <Mail size={17} />
                <span>{profileData.email}</span>
              </a>

              <button
                type="button"
                onClick={copyMail}
                className={styles.copyBtn}
                aria-label="Copiar correo"
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                <span>{copied ? 'Copiado' : 'Copiar'}</span>
              </button>
            </div>

            <div className={styles.metaList}>
              <a href="tel:+541122458868" className={styles.metaItem}>
                <Phone size={15} />
                <span>{profileData.phone}</span>
              </a>
              <span className={styles.metaItem}>
                <MapPin size={15} />
                <span>{profileData.location}</span>
              </span>
            </div>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <span className={styles.copyText}>
            © {new Date().getFullYear()} {profileData.name}
          </span>

          <a href="#inicio" className={styles.topLink}>
            <span>Volver arriba</span>
            <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
