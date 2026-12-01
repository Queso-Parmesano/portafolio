import { useState } from 'react';
import { Menu, X, Sun, Moon, Terminal } from 'lucide-react';
import styles from './Navbar.module.css';

const navItems = [
  { label: 'Producción', href: '#proyectos' },
  { label: 'Laboratorio', href: '#laboratorio' },
  { label: 'Homelab & IA', href: '#homelab' },
  { label: 'Trayectoria', href: '#trayectoria' },
  { label: 'Contacto', href: '#contacto' },
];

export default function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a href="#inicio" className={styles.brand} onClick={closeMenu}>
          <span className={styles.brandBadge}>
            <Terminal size={15} strokeWidth={2.2} />
          </span>
          <span className={styles.brandText}>pedro.cazon</span>
          <span className={styles.brandTag}>IT / SYS</span>
        </a>

        <nav className={styles.desktopNav} aria-label="Navegación principal">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className={styles.navLink}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.iconBtn}
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            title={theme === 'dark' ? 'Modo claro' : 'Modo oscuro'}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <a href="#contacto" className={styles.ctaBtn}>
            Hablemos
          </a>

          <button
            type="button"
            className={styles.mobileToggle}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className={styles.mobileMenu} aria-label="Navegación móvil">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={styles.mobileLink}
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
