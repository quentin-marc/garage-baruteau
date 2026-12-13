import { ShieldCheck, Wrench } from 'lucide-react';
import { IMAGES } from '../../constants/images';
import Photo from '../../components/photo/Photo';
import Section from '../../components/section/Section';
import TitreSection from '../../components/titreSection/TitreSection';
import styles from './Confiance.module.css';

const ENGAGEMENTS = [
  {
    icone: ShieldCheck,
    texte:
      'Avant toute intervention, nous vous expliquons en détail les travaux à effectuer et nous vous fournissons un devis clair et détaillé pour votre approbation.',
  },
  {
    icone: Wrench,
    texte:
      'Notre engagement envers la qualité et la fiabilité nous pousse à utiliser uniquement des pièces détachées d’origine ou équivalentes pour toutes nos interventions.',
  },
];

export default function Confiance() {
  return (
    <Section rythme="accueil">
      <div className={styles.grille}>
        <Photo
          image={IMAGES.disqueFrein}
          alt="Technicien contrôlant un disque de frein"
          className={styles.photo}
        />
        <div>
          <TitreSection
            surtitre="Un garage de confiance"
            titre="Transparence totale, du diagnostic à la facture."
          />
          <ul className={styles.liste}>
            {ENGAGEMENTS.map(({ icone: Icone, texte }) => (
              <li key={texte} className={styles.engagement}>
                <Icone size={24} aria-hidden="true" className={styles.icone} />
                <p className={styles.texte}>{texte}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
