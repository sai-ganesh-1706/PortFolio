import { useReveal } from '../hooks/useReveal';
import { contact } from '../data/portfolioData';
import styles from './Contact.module.css';

const links = [
  { label: 'saiganesh.b24@iiits.in', href: `mailto:${contact.email}`, text: contact.email },
  { label: 'in LinkedIn', href: contact.linkedin, text: 'LinkedIn' },
  { label: '⌥ GitHub', href: contact.github, text: 'GitHub' },
  { label: '◈ LeetCode', href: contact.leetcode, text: 'LeetCode' },
  { label: '+91 8328216861', href: `tel:${contact.phone}`, text: contact.phone },
];

export default function Contact() {
  const { ref, visible } = useReveal(0.1);

  return (
    <>
      <div className={styles.divider} />
      <section
        id="contact"
        ref={ref}
        className={`${styles.section} ${visible ? styles.visible : ''}`}
      >
        <p className={styles.label}>05 — Contact</p>
        <h2 className={styles.title}>Let's Build Together</h2>
        <p className={styles.desc}>
          Open to SDE internships and full-time opportunities. Reach out via email or connect on any platform below.
        </p>
        <div className={styles.linksRow}>
          {links.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className={styles.contactLink}>
              {l.label}
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
