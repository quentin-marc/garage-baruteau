import { usePageMeta } from '../../hooks/usePageMeta';
import Controle from '../../sections/chronotachygraphe/Controle';
import Ethylotests from '../../sections/chronotachygraphe/Ethylotests';
import HeroChronotachygraphe from '../../sections/chronotachygraphe/HeroChronotachygraphe';
import Installation from '../../sections/chronotachygraphe/Installation';
import Normes from '../../sections/chronotachygraphe/Normes';

export default function Chronotachygraphe() {
  usePageMeta(
    'Chronotachygraphe et éthylotests à Carcassonne — Garage Baruteau',
    'Centre de métrologie agréé à Carcassonne : installation et contrôle de chronotachygraphes, limiteurs de vitesse et éthylotests pour véhicules utilitaires et professionnels.',
  );

  return (
    <>
      <HeroChronotachygraphe />
      <Installation />
      <Controle />
      <Normes />
      <Ethylotests />
    </>
  );
}
