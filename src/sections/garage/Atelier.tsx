import { FlaskConical, ScanSearch } from 'lucide-react';
import GrilleCartes from '../../components/grilleCartes/GrilleCartes';
import Section from '../../components/section/Section';
import TitreSection from '../../components/titreSection/TitreSection';

export default function Atelier() {
  return (
    <Section fond="gris">
      <TitreSection surtitre="L’atelier de pointe" titre="Diagnostic et laboratoire.">
        <p>
          Notre atelier est équipé de technologies et des outils de pointe pour assurer un service
          de qualité supérieure.
        </p>
      </TitreSection>
      <GrilleCartes
        colonnes={2}
        cartes={[
          {
            icone: ScanSearch,
            titre: 'Diagnostic',
            paragraphes: [
              'Notre équipe de techniciens expérimentés est spécialisée dans le diagnostic avancé de toutes les marques et modèles de véhicules.',
              'Grâce à des outils de pointe ainsi qu’une expertise approfondie, nous identifions rapidement les problèmes potentiels.',
            ],
          },
          {
            icone: FlaskConical,
            titre: 'Laboratoire',
            paragraphes: [
              'Notre laboratoire est spécialement équipé pour réaliser des contrôles approfondis sur les injecteurs pour les véhicules légers (VL) et les poids lourds (PL).',
              'Nous effectuons des tests précis au banc d’essai sur les pompes à injection pour optimiser les performances de vos moteurs et réduire la consommation de carburant.',
            ],
          },
        ]}
      />
    </Section>
  );
}
