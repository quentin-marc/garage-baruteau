import { IMAGES } from '../../constants/images';
import HeroPage from '../../components/heroPage/HeroPage';
import { usePageMeta } from '../../hooks/usePageMeta';
import Valeurs from '../../sections/quiSommesNous/Valeurs';
import Vision from '../../sections/quiSommesNous/Vision';

export default function QuiSommesNous() {
  usePageMeta(
    'Qui sommes-nous — Garage Baruteau, entreprise familiale depuis 1936',
    'Garage Baruteau, entreprise familiale au cœur de Carcassonne depuis 1936 : notre histoire, nos valeurs et notre équipe.',
  );

  return (
    <>
      <HeroPage
        surtitre="Qui sommes-nous"
        titre="Depuis 1936, une entreprise familiale."
        paragraphes={[
          'Depuis 1936, Garage Baruteau est une entreprise familiale au cœur de Carcassonne, dédiée à fournir des services automobiles de qualité supérieure.',
        ]}
        image={IMAGES.facade}
        alt="Façade rouge du Garage Baruteau, boulevard Joseph Gay Lussac"
      />
      <Valeurs />
      <Vision />
    </>
  );
}
