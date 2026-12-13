import Presentation from '../../components/presentation/Presentation';
import Section from '../../components/section/Section';

export default function Normes() {
  return (
    <Section fond="sombre">
      <Presentation
        surtitre="Respect des normes"
        titre="Des véhicules conformes aux lois en vigueur."
        paragraphes={[
          'En faisant appel à nos services de contrôle et d’installation de chronotachygraphe sur Carcassonne, vous pouvez être assuré que vos véhicules respectent les lois en vigueur, minimisant ainsi les risques d’amendes et de sanctions.',
        ]}
      />
    </Section>
  );
}
