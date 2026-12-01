import { useState, useEffect } from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Projects from './components/Projects/Projects';
import Homelab from './components/Homelab/Homelab';
import Experience from './components/Experience/Experience';
import Footer from './components/Footer/Footer';
import styles from './App.module.css';

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('pc_portfolio_theme') || 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('pc_portfolio_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className={styles.appShell}>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main className={styles.mainContent}>
        <Hero />
        <Projects />
        <Homelab />
        <Experience />
      </main>
      <Footer />
    </div>
  );
}
