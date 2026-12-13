import { CircleCheck, Gauge } from 'lucide-react';
import GrilleCartes from '../../components/grilleCartes/GrilleCartes';
import Section from '../../components/section/Section';
import TitreSection from '../../components/titreSection/TitreSection';

// Ancre « ethylotests » : la page reprend l'ancienne page Éthylotests du site.

export default function Ethylotests() {
  return (
    <Section fond="gris" id="ethylotests">
      <TitreSection
        surtitre="Éthylotests & limiteurs"
        titre="Les autres équipements réglementaires."
      />
      <GrilleCartes
        colonnes={2}
        cartes={[
          {
            icone: Gauge,
            titre: 'Limiteurs de vitesse',
            paragraphes: [
              'Nous assurons le contrôle, la calibration et l’installation de chronotachygraphes, de limiteurs de vitesse et d’éthylotests pour les véhicules utilitaires et professionnels.',
            ],
          },
          {
            icone: CircleCheck,
            titre: 'Éthylotests',
            paragraphes: [
              'Nous sommes spécialisés dans le contrôle, l’installation et la vérification des systèmes éthylotests sur les véhicules.',
              'Pour cela, nous réalisons des vérifications périodiques des éthylotests.',
            ],
          },
        ]}
      />
    </Section>
  );
}
