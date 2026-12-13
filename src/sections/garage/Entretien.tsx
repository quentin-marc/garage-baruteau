import { IMAGES } from '../../constants/images';
import Presentation from '../../components/presentation/Presentation';
import Section from '../../components/section/Section';

export default function Entretien() {
  return (
    <Section fond="gris">
      <Presentation
        surtitre="Entretien"
        titre="Un entretien de qualité."
        paragraphes={[
          'Votre véhicule mérite le meilleur traitement possible. Notre équipe de mécaniciens hautement qualifiés est prête à prendre soin de votre automobile avec la plus grande attention.',
          'Nous veillons à ce que chaque détail soit pris en compte pour maintenir votre véhicule dans un état optimal de fonctionnement.',
        ]}
        image={IMAGES.disqueFrein}
        alt="Technicien contrôlant un disque de frein"
        imageAGauche
      />
    </Section>
  );
}
