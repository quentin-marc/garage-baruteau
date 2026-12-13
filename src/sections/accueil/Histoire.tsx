import { IMAGES } from '../../constants/images';
import { ROUTES } from '../../constants/navigation';
import LienFleche from '../../components/lienFleche/LienFleche';
import Presentation from '../../components/presentation/Presentation';
import Section from '../../components/section/Section';
import styles from './Histoire.module.css';

export default function Histoire() {
  return (
    <Section fond="sombre" rythme="accueil">
      <Presentation
        surtitre="Depuis 1936"
        titre="Une entreprise familiale au cœur de Carcassonne."
        paragraphes={[
          'Depuis 1936, Garage Baruteau est une entreprise familiale au cœur de Carcassonne, dédiée à fournir des services automobiles de qualité supérieure.',
          'Chez Garage Baruteau, chaque voiture est traitée avec soin et chaque client est accueilli comme un membre de notre famille automobile.',
        ]}
        image={IMAGES.facade}
        alt="Façade rouge du Garage Baruteau, boulevard Joseph Gay Lussac"
        classePhoto={styles.photo}
      >
        <LienFleche vers={ROUTES.quiSommesNous}>Notre histoire</LienFleche>
      </Presentation>
    </Section>
  );
}
