import { useReveal } from '../hooks/useReveal';
import styles from './SectionWrapper.module.css';

export default function SectionWrapper({ id, label, title, children }) {
  const { ref, visible } = useReveal(0.1);

  return (
    <>
      <div className={styles.divider} />
      <section
        id={id}
        ref={ref}
        className={`${styles.section} ${visible ? styles.visible : ''}`}
      >
        <p className={styles.label}>{label}</p>
        <h2 className={styles.title}>{title}</h2>
        {children}
      </section>
    </>
  );
}
