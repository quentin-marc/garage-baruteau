import { CircleCheck } from 'lucide-react';
import Section from '../../components/section/Section';
import TitreSection from '../../components/titreSection/TitreSection';
import styles from './Controle.module.css';

const VERIFICATIONS = [
  'Vérifier la conformité de l’appareil aux spécifications légales et réglementaires.',
  'Calibrer le chronotachygraphe pour garantir une mesure précise du temps de conduite et de repos.',
  'Effectuer les ajustements nécessaires pour une utilisation optimale de l’appareil.',
];

export default function Controle() {
  return (
    <Section>
      <div className={styles.grille}>
        <TitreSection surtitre="Le contrôle" titre="Lors du contrôle, nous nous assurons de :" />
        <ul className={styles.liste}>
          {VERIFICATIONS.map((verification) => (
            <li key={verification} className={styles.element}>
              <CircleCheck size={24} aria-hidden="true" className={styles.icone} />
              <span>{verification}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
