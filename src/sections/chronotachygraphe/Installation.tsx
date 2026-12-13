import { Gauge, ShieldCheck } from 'lucide-react';
import GrilleCartes from '../../components/grilleCartes/GrilleCartes';
import Section from '../../components/section/Section';

// Installation et contrôle : deux cartes, sans titre de section dans la maquette.

export default function Installation() {
  return (
    <Section fond="gris">
      <h2 className="visuellement-masque">Installation et contrôle du chronotachygraphe</h2>
      <GrilleCartes
        sansTitre
        colonnes={2}
        cartes={[
          {
            icone: Gauge,
            titre: 'Installation sécurisée',
            paragraphes: [
              'Le chronotachygraphe est un outil de mesure précieux qui enregistre automatiquement les activités pendant une conduite.',
              'Il est essentiel pour les entreprises de transport routier, car il garantit le respect des réglementations en matière de temps de conduite et de repos pour les conducteurs.',
              'Notre équipe est à votre disposition pour une installation avec compétence et professionnalisme.',
            ],
          },
          {
            icone: ShieldCheck,
            titre: 'Contrôle en centre agréé',
            paragraphes: [
              'En tant que centre de métrologie agréé, nous mettons à votre disposition nos services de contrôle de chronotachygraphe. Ainsi, nous assurons que vos véhicules sont parfaitement conformes aux normes en vigueur.',
              'Notre équipe de techniciens expérimentés est formée pour vérifier la précision et le bon fonctionnement de ces appareils de mesure cruciaux.',
            ],
          },
        ]}
      />
    </Section>
  );
}
