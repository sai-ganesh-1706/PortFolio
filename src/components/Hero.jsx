import { hero } from '../data/portfolioData';
import styles from './Hero.module.css';

export default function Hero() {
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.glow} />
      <div className={styles.glowRight} />

      <span className={styles.badge}>
        <span className={styles.dot} />
        {hero.badge}
      </span>

      <h1 className={styles.name}>
        {hero.name}
        <br />
        <span className={styles.nameAccent}>{hero.surname}</span>
      </h1>

      <p className={styles.role}>{hero.role}</p>
      <p className={styles.desc}>{hero.desc}</p>

      <div className={styles.ctas}>
        <button className={styles.btnPrimary} onClick={() => scrollTo('projects')}>
          View Projects
        </button>
        <button className={styles.btnGhost} onClick={() => scrollTo('contact')}>
          Get in Touch
        </button>
      </div>

      <div className={styles.scrollHint}>
        <span />
      </div>
    </section>
  );
}
