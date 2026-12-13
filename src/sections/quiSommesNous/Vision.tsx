import { IMAGES } from '../../constants/images';
import Presentation from '../../components/presentation/Presentation';
import Section from '../../components/section/Section';
import styles from './Vision.module.css';

export default function Vision() {
  return (
    <Section fond="sombre">
      <Presentation
        surtitre="Un garage dédié à sa clientèle"
        titre="La passion et la qualité, clés de notre succès."
        paragraphes={[
          'Notre vision est de continuer à évoluer avec le temps tout en maintenant notre engagement envers nos clients et notre communauté.',
          'Nous cherchons constamment à innover, à investir dans les technologies les plus avancées et à développer nos compétences pour rester à la pointe de l’industrie automobile.',
        ]}
        image={IMAGES.diagnostic}
        alt="Technicien réalisant un diagnostic électronique"
        classePhoto={styles.photo}
      />
    </Section>
  );
}
