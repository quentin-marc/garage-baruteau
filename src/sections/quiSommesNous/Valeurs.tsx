import { CalendarClock, ShieldCheck, Wrench } from 'lucide-react';
import GrilleCartes from '../../components/grilleCartes/GrilleCartes';
import Section from '../../components/section/Section';
import TitreSection from '../../components/titreSection/TitreSection';

export default function Valeurs() {
  return (
    <Section fond="gris">
      <TitreSection surtitre="Nos valeurs" titre="Un service honnête, fiable et de confiance." />
      <GrilleCartes
        colonnes={3}
        cartes={[
          {
            icone: CalendarClock,
            titre: 'Notre histoire',
            paragraphes: [
              'Fondé il y a plus de huit décennies, Garage Baruteau a débuté comme une petite entreprise locale avec une vision simple : offrir un service honnête, fiable et de confiance à notre communauté automobile.',
              'Au fil des années, notre engagement envers ces valeurs fondamentales nous a permis de grandir et de prospérer, tout en maintenant notre statut de garage indépendant, entièrement axé sur la satisfaction du client.',
            ],
          },
          {
            icone: ShieldCheck,
            titre: 'Un esprit familial',
            paragraphes: [
              'Notre entreprise est fière d’être restée une entreprise familiale depuis sa création.',
              'Cet esprit familial se reflète dans la façon dont nous traitons nos clients, nos employés et nos partenaires.',
            ],
          },
          {
            icone: Wrench,
            titre: 'Notre équipe',
            paragraphes: [
              'Notre équipe est composée de passionnés d’automobiles, de mécaniciens hautement qualifiés et de professionnels de la métrologie, tous dévoués à offrir les meilleurs services possibles à nos clients.',
            ],
          },
        ]}
      />
    </Section>
  );
}
