import { useState, useEffect } from 'react';
import SidebarRail from './components/SidebarRail/SidebarRail';
import Projects from './components/Projects/Projects';
import Homelab from './components/Homelab/Homelab';
import Experience from './components/Experience/Experience';
import styles from './App.module.css';

const sectionIds = ['produccion', 'planificacion', 'homelab', 'trayectoria'];

export default function App() {
  const hideContact = /^\/portafolio(\/|$)/i.test(window.location.pathname);

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('pc_editorial_theme_v2') || 'dark';
  });
  const [activeSection, setActiveSection] = useState('produccion');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('pc_editorial_theme_v2', theme);
  }, [theme]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target?.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0.05 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className={styles.splitShell}>
      <SidebarRail
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
        hideContact={hideContact}
      />

      <main className={styles.editorialColumn}>
        <Projects />
        <Homelab />
        <Experience />
      </main>
    </div>
  );
}
