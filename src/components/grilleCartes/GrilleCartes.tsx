import CarteService, { type CarteServiceContenu } from '../carteService/CarteService';
import styles from './GrilleCartes.module.css';

// Grille de cartes : une colonne sur mobile, deux sur tablette, le nombre voulu sur PC.

interface GrilleCartesProps {
  cartes: readonly CarteServiceContenu[];
  colonnes: 2 | 3 | 4;
  fondCartes?: 'blanc' | 'gris';
  // Sans titre de section au-dessus, la grille n'a pas besoin de sa marge haute.
  sansTitre?: boolean;
}

// Deux colonnes dès la tablette : c'est la grille de base, sans classe supplémentaire.
const CLASSES_COLONNES = { 2: '', 3: styles.trois, 4: styles.quatre };

export default function GrilleCartes({
  cartes,
  colonnes,
  fondCartes = 'blanc',
  sansTitre = false,
}: GrilleCartesProps) {
  const classes = [styles.grille, CLASSES_COLONNES[colonnes], sansTitre ? styles.sansTitre : ''];

  return (
    <div className={classes.join(' ')}>
      {cartes.map((carte) => (
        <CarteService key={carte.titre} {...carte} fond={fondCartes} />
      ))}
    </div>
  );
}
