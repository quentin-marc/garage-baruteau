import type { ReactNode } from 'react';
import styles from './Section.module.css';

// Bande de page pleine largeur, au contenu centré. Les fonds blanc, gris et sombre alternent
// comme dans la maquette ; le fond sombre passe les textes en clair (couleurs de ton).

interface SectionProps {
  fond?: 'blanc' | 'gris' | 'sombre';
  // L'accueil respire davantage (136 px sur PC) que les pages intérieures (112 px).
  rythme?: 'accueil' | 'page';
  id?: string;
  children: ReactNode;
}

export default function Section({ fond = 'blanc', rythme = 'page', id, children }: SectionProps) {
  return (
    <section id={id} className={`${styles.section} ${styles[fond]} ${styles[rythme]}`}>
      <div className={styles.contenu}>{children}</div>
    </section>
  );
}
