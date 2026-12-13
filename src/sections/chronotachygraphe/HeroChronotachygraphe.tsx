import { ShieldCheck } from 'lucide-react';
import { IMAGES } from '../../constants/images';
import HeroPage from '../../components/heroPage/HeroPage';
import styles from './HeroChronotachygraphe.module.css';

// Premier écran de la page, avec le badge « Centre de métrologie agréé » sous les boutons.

export default function HeroChronotachygraphe() {
  return (
    <HeroPage
      surtitre="Chronotachygraphe & éthylotests"
      titre="Spécialiste chronotachygraphe à Carcassonne"
      titreCompact
      paragraphes={[
        'Garage Baruteau, spécialiste chronotachygraphe à Carcassonne, vous propose l’installation et le contrôle du chronotachygraphe de vos véhicules.',
        'Le chronotachygraphe est un appareil essentiel pour les véhicules utilitaires et professionnels, permettant de surveiller le temps de conduite et de repos des conducteurs.',
      ]}
      image={IMAGES.camion}
      alt="Camion de transport routier sur une autoroute"
      classePhoto={styles.photo}
    >
      <p className={styles.badge}>
        <ShieldCheck size={18} aria-hidden="true" className={styles.icone} />
        Centre de métrologie agréé
      </p>
    </HeroPage>
  );
}
