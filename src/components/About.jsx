import SectionWrapper from './SectionWrapper';
import { education, aboutCards } from '../data/portfolioData';
import styles from './About.module.css';

export default function About() {
  return (
    <SectionWrapper id="about" label="01 — Background" title="Who I Am">
      <div className={styles.eduCard}>
        <h3 className={styles.institution}>{education.institution}</h3>
        <p className={styles.degree}>{education.degree}</p>
        <p className={styles.period}>{education.period}</p>
        <span className={styles.cgpa}>⭐ CGPA {education.cgpa}</span>
        <div className={styles.courses}>
          {education.courses.map((c) => (
            <span key={c} className={styles.courseTag}>{c}</span>
          ))}
        </div>
      </div>

      <div className={styles.grid}>
        {aboutCards.map((card) => (
          <div key={card.title} className={styles.card}>
            <span className={styles.icon}>{card.icon}</span>
            <h3 className={styles.cardTitle}>{card.title}</h3>
            <p className={styles.cardDesc}>{card.desc}</p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
