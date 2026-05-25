import SectionWrapper from './SectionWrapper';
import { skillGroups } from '../data/portfolioData';
import styles from './Skills.module.css';

export default function Skills() {
  return (
    <SectionWrapper id="skills" label="02 — Stack" title="Technical Skills">
      <div className={styles.container}>
        {skillGroups.map((group) => (
          <div key={group.label} className={styles.group}>
            <h3 className={styles.groupLabel}>{group.label}</h3>
            <div className={styles.tags}>
              {group.skills.map((s) => (
                <span
                  key={s.name}
                  className={`${styles.tag} ${s.accent ? styles.tagAccent : ''}`}
                >
                  {s.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
