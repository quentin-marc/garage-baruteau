import { IMAGES } from '../../constants/images';
import HeroPage from '../../components/heroPage/HeroPage';
import { usePageMeta } from '../../hooks/usePageMeta';
import Atelier from '../../sections/garage/Atelier';
import Devis from '../../sections/garage/Devis';
import Entretien from '../../sections/garage/Entretien';
import Reparation from '../../sections/garage/Reparation';

export default function Garage() {
  usePageMeta(
    'Garage et atelier automobile à Carcassonne — Garage Baruteau',
    'Entretien, réparation, diagnostic et laboratoire d’injection pour véhicules diesel et essence, particuliers et professionnels, au Garage Baruteau à Carcassonne.',
  );

  return (
    <>
      <HeroPage
        surtitre="Garage & atelier"
        titre="Garage et atelier automobile à Carcassonne"
        paragraphes={[
          'Nous sommes à votre service pour répondre à tous vos besoins automobiles. Que vous soyez un propriétaire de véhicule particulier ou un professionnel du transport routier, notre équipe expérimentée est là pour vous offrir des services sur mesure.',
        ]}
        image={IMAGES.atelier}
        alt="Mécanicien au travail sur une voiture dans l’atelier"
      />
      <Entretien />
      <Reparation />
      <Atelier />
      <Devis />
    </>
  );
}
