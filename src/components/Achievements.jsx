import SectionWrapper from './SectionWrapper';
import { achievements } from '../data/portfolioData';
import styles from './Achievements.module.css';

export default function Achievements() {
  return (
    <SectionWrapper id="achievements" label="04 — Recognition" title="Achievements & Certs">
      <div className={styles.list}>
        {achievements.map((a, i) => (
          <div key={i} className={styles.item}>
            <span className={styles.icon}>{a.icon}</span>
            <p className={styles.text} dangerouslySetInnerHTML={{ __html: a.text.replace(/^([^—]+)/, '<strong>$1</strong>') }} />
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
