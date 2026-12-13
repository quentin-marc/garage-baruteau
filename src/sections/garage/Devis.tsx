import { ROUTES } from '../../constants/navigation';
import Bouton from '../../components/bouton/Bouton';
import Presentation from '../../components/presentation/Presentation';
import Section from '../../components/section/Section';

export default function Devis() {
  return (
    <Section fond="sombre">
      <Presentation
        surtitre="Un garage de confiance"
        titre="Un devis clair avant toute intervention."
        paragraphes={[
          'Nous mettons un point d’honneur à établir une relation de confiance avec nos clients, car nous croyons en la transparence totale concernant les réparations nécessaires et les coûts associés.',
          'Avant toute intervention, nous vous expliquons en détail les travaux à effectuer et nous vous fournissons un devis clair et détaillé pour votre approbation.',
        ]}
      >
        <Bouton vers={ROUTES.contact}>Nous contacter</Bouton>
      </Presentation>
    </Section>
  );
}
