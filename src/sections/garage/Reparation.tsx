import { IMAGES } from '../../constants/images';
import Presentation from '../../components/presentation/Presentation';
import Section from '../../components/section/Section';
import styles from './Reparation.module.css';

export default function Reparation() {
  return (
    <Section>
      <Presentation
        surtitre="Réparation"
        titre="Tout type de véhicule, diesel ou essence."
        paragraphes={[
          'Nous avons les compétences nécessaires pour diagnostiquer et résoudre les problèmes mécaniques, électriques et électroniques complexes.',
          'Notre engagement envers la qualité et la fiabilité nous pousse à utiliser uniquement des pièces détachées d’origine ou équivalentes pour toutes nos interventions.',
        ]}
        image={IMAGES.diagnostic}
        alt="Technicien réalisant un diagnostic électronique"
        classePhoto={styles.photo}
      />
    </Section>
  );
}
