import { usePageMeta } from '../../hooks/usePageMeta';
import Avis from '../../sections/accueil/Avis';
import Confiance from '../../sections/accueil/Confiance';
import HeroAccueil from '../../sections/accueil/HeroAccueil';
import Histoire from '../../sections/accueil/Histoire';
import InfosPratiques from '../../sections/accueil/InfosPratiques';
import Services from '../../sections/accueil/Services';

export default function Accueil() {
  usePageMeta(
    'Garage Baruteau — Garage automobile et diéséliste à Carcassonne',
    'Garage Baruteau, garage automobile familial à Carcassonne depuis 1936 : entretien, réparation, diagnostic, laboratoire d’injection, chronotachygraphe et éthylotests.',
  );

  return (
    <>
      <HeroAccueil />
      <InfosPratiques />
      <Services />
      <Confiance />
      <Histoire />
      <Avis />
    </>
  );
}
