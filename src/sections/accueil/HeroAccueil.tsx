import { AVIS_GOOGLE, GARAGE } from '../../constants/garage';
import { IMAGES } from '../../constants/images';
import Etoiles from '../../components/etoiles/Etoiles';
import HeroPage from '../../components/heroPage/HeroPage';
import LienAction from '../../components/lienAction/LienAction';
import styles from './HeroAccueil.module.css';

// Premier écran de l'accueil, avec la note Google sous les boutons.

export default function HeroAccueil() {
  return (
    <HeroPage
      surtitre="Diéséliste · Bosch Service · Depuis 1936"
      titre="Garage automobile à Carcassonne"
      paragraphes={[
        'Garage Baruteau, votre garage automobile sur Carcassonne, s’occupe de votre voiture de A à Z.',
      ]}
      image={IMAGES.atelier}
      alt="Mécanicien au travail sur une voiture dans l’atelier"
    >
      <LienAction vers={GARAGE.ficheGoogle} className={styles.note}>
        <Etoiles libelle={`Note de ${AVIS_GOOGLE.note} sur 5`} />
        <span>
          <strong>{AVIS_GOOGLE.note}/5</strong> · {AVIS_GOOGLE.nombre} avis Google
        </span>
      </LienAction>
    </HeroPage>
  );
}
