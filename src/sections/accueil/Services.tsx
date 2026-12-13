import { FlaskConical, Gauge, ScanSearch, Wrench } from 'lucide-react';
import { ROUTES } from '../../constants/navigation';
import type { CarteServiceContenu } from '../../components/carteService/CarteService';
import GrilleCartes from '../../components/grilleCartes/GrilleCartes';
import Section from '../../components/section/Section';
import TitreSection from '../../components/titreSection/TitreSection';

const EN_SAVOIR_PLUS = 'En savoir plus';

const SERVICES: readonly CarteServiceContenu[] = [
  {
    icone: Wrench,
    titre: 'Entretien et réparation',
    paragraphes: [
      'De la climatisation à l’électricité, mais aussi en passant par les systèmes mécaniques complexes, nous faisons attention à chaque détail pour garantir le bon fonctionnement de votre automobile.',
    ],
    lien: { libelle: EN_SAVOIR_PLUS, vers: ROUTES.garage },
  },
  {
    icone: ScanSearch,
    titre: 'Diagnostic',
    paragraphes: [
      'Notre équipe de techniciens expérimentés est spécialisée dans le diagnostic avancé de toutes les marques et modèles de véhicules.',
    ],
    lien: { libelle: EN_SAVOIR_PLUS, vers: ROUTES.garage },
  },
  {
    icone: FlaskConical,
    titre: 'Laboratoire',
    paragraphes: [
      'Notre laboratoire est spécialement équipé pour réaliser des contrôles approfondis sur les injecteurs pour les véhicules légers (VL) et les poids lourds (PL).',
    ],
    lien: { libelle: EN_SAVOIR_PLUS, vers: ROUTES.garage },
  },
  {
    icone: Gauge,
    titre: 'Chronotachygraphe et éthylotests',
    paragraphes: [
      'Nous assurons le contrôle, la calibration et l’installation de chronotachygraphes, de limiteurs de vitesse et d’éthylotests pour les véhicules utilitaires et professionnels.',
    ],
    lien: { libelle: EN_SAVOIR_PLUS, vers: ROUTES.chronotachygraphe },
  },
];

export default function Services() {
  return (
    <Section fond="gris" rythme="accueil">
      <TitreSection surtitre="Garage & atelier" titre="Votre voiture, de A à Z.">
        <p>
          Que ce soit pour des véhicules diesel ou essence, nos mécaniciens se chargent de toutes
          les opérations de maintenance ainsi que de réparation.
        </p>
      </TitreSection>
      <GrilleCartes cartes={SERVICES} colonnes={4} />
    </Section>
  );
}
