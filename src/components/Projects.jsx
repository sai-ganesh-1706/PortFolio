import SectionWrapper from './SectionWrapper';
import { projects } from '../data/portfolioData';
import styles from './Projects.module.css';

function statusColor(status) {
  if (status === 'Ongoing') return 'statusOngoing';
  if (status === 'Live') return 'statusLive';
  return 'statusDone';
}

export default function Projects() {
  return (
    <SectionWrapper id="projects" label="03 — Work" title="Featured Projects">
      <div className={styles.grid}>
        {projects.map((project) => (
          <div key={project.title} className={styles.card}>
            <div className={styles.header}>
              <div className={styles.titleRow}>
                <h3 className={styles.title}>{project.title}</h3>
                <span className={`${styles.status} ${styles[statusColor(project.status)]}`}>
                  {project.status}
                </span>
              </div>
              <div className={styles.links}>
                {project.github && (
                  <a href={project.github} target="_blank" rel="noreferrer" className={styles.link}>
                    GitHub ↗
                  </a>
                )}
                {project.live && (
                  <a href={project.live} target="_blank" rel="noreferrer" className={styles.link}>
                    Live ↗
                  </a>
                )}
              </div>
            </div>

            <ul className={styles.bullets}>
              {project.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>

            <div className={styles.tech}>
              {project.tech.map((t) => (
                <span key={t} className={styles.techTag}>{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
