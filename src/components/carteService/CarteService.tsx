import type { LucideIcon } from 'lucide-react';
import { ArrowRight } from 'lucide-react';
import LienAction from '../lienAction/LienAction';
import styles from './CarteService.module.css';

// Carte d'un service ou d'une valeur : icône rouge, titre, texte et lien facultatif.

export interface CarteServiceContenu {
  icone: LucideIcon;
  titre: string;
  paragraphes: readonly string[];
  lien?: { libelle: string; vers: string };
}

interface CarteServiceProps extends CarteServiceContenu {
  // Blanche sur une section grise, grise sur une section blanche.
  fond?: 'blanc' | 'gris';
}

export default function CarteService({
  icone: Icone,
  titre,
  paragraphes,
  lien,
  fond = 'blanc',
}: CarteServiceProps) {
  return (
    <article className={`${styles.carte} ${styles[fond]}`}>
      <Icone size={30} aria-hidden="true" className={styles.icone} />
      <h3 className={styles.titre}>{titre}</h3>
      {paragraphes.map((paragraphe) => (
        <p key={paragraphe} className={styles.texte}>
          {paragraphe}
        </p>
      ))}
      {lien && (
        <LienAction vers={lien.vers} className={styles.lien}>
          {lien.libelle}
          <ArrowRight size={16} aria-hidden="true" />
        </LienAction>
      )}
    </article>
  );
}
