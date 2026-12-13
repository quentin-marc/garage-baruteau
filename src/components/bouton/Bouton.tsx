import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import LienAction from '../lienAction/LienAction';
import styles from './Bouton.module.css';

// Bouton en pilule de la maquette. Avec « vers », c'est un lien ; sans, un vrai <button>.

type Variante = 'primaire' | 'contour';

interface BoutonCommunProps {
  variante?: Variante;
  icone?: LucideIcon;
  pleineLargeur?: boolean;
  children: ReactNode;
}

interface BoutonLienProps extends BoutonCommunProps {
  vers: string;
  onClick?: () => void;
}

interface BoutonActionProps extends BoutonCommunProps {
  vers?: never;
  type: 'button' | 'submit';
  onClick?: () => void;
}

type BoutonProps = BoutonLienProps | BoutonActionProps;

export default function Bouton(props: BoutonProps) {
  const { variante = 'primaire', icone: Icone, pleineLargeur, children } = props;
  const classes = [styles.bouton, styles[variante], pleineLargeur ? styles.pleineLargeur : ''].join(
    ' ',
  );

  const contenu = (
    <>
      {Icone && <Icone size={18} aria-hidden="true" className={styles.icone} />}
      <span>{children}</span>
    </>
  );

  if (props.vers !== undefined) {
    return (
      <LienAction vers={props.vers} className={classes} onClick={props.onClick}>
        {contenu}
      </LienAction>
    );
  }

  return (
    <button type={props.type} className={classes} onClick={props.onClick}>
      {contenu}
    </button>
  );
}
