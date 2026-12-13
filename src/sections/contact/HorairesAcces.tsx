import { IMAGES } from '../../constants/images';
import Horaires from '../../components/horaires/Horaires';
import Photo from '../../components/photo/Photo';
import Section from '../../components/section/Section';
import TitreSection from '../../components/titreSection/TitreSection';
import styles from './HorairesAcces.module.css';

export default function HorairesAcces() {
  return (
    <Section fond="gris">
      <div className={styles.grille}>
        <div>
          <TitreSection surtitre="Horaires d’ouverture" titre="Nous vous accueillons.">
            <p>
              Passez nous voir au 125 boulevard Joseph Gay Lussac à Carcassonne : notre équipe vous
              reçoit du lundi au vendredi.
            </p>
          </TitreSection>
          <div className={styles.horaires}>
            <Horaires variante="tableau" />
          </div>
        </div>
        <Photo
          image={IMAGES.facade}
          alt="Façade rouge du Garage Baruteau, boulevard Joseph Gay Lussac"
        />
      </div>
    </Section>
  );
}
