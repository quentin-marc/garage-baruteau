import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import LienAction from '../lienAction/LienAction';
import styles from './LienFleche.module.css';

// Lien texte suivi d'une flèche. Il prend la couleur des titres de sa section (clair sur fond
// sombre).

interface LienFlecheProps {
  vers: string;
  children: ReactNode;
}

export default function LienFleche({ vers, children }: LienFlecheProps) {
  return (
    <LienAction vers={vers} className={styles.lien}>
      {children}
      <ArrowRight size={18} aria-hidden="true" />
    </LienAction>
  );
}
