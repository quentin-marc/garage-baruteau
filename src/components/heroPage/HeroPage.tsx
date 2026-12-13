import type { ReactNode } from 'react';
import { Navigation, Phone } from 'lucide-react';
import { GARAGE } from '../../constants/garage';
import type { ImageSite } from '../../constants/images';
import Bouton from '../bouton/Bouton';
import Photo from '../photo/Photo';
import styles from './HeroPage.module.css';

// Premier écran de chaque page : texte et boutons « Nous appeler » et « Itinéraire » à gauche,
// grande photo à droite sur PC (en dessous sur mobile).

interface HeroPageProps {
  surtitre: string;
  titre: string;
  paragraphes: readonly string[];
  image: ImageSite;
  alt: string;
  classePhoto?: string;
  // Titre plus long : la maquette le réduit sur PC pour qu'il tienne sur trois lignes.
  titreCompact?: boolean;
  // Complément sous les boutons (note Google, badge…).
  children?: ReactNode;
}

export default function HeroPage({
  surtitre,
  titre,
  paragraphes,
  image,
  alt,
  classePhoto = '',
  titreCompact = false,
  children,
}: HeroPageProps) {
  return (
    <section className={styles.hero}>
      <div className={styles.grille}>
        <div>
          <p className={styles.surtitre}>{surtitre}</p>
          <h1 className={`${styles.titre} ${titreCompact ? styles.compact : ''}`}>{titre}</h1>
          {paragraphes.map((paragraphe) => (
            <p key={paragraphe} className={styles.texte}>
              {paragraphe}
            </p>
          ))}
          <div className={styles.actions}>
            <Bouton vers={GARAGE.telephoneLien} icone={Phone}>
              Nous appeler
            </Bouton>
            <Bouton vers={GARAGE.itineraire} variante="contour" icone={Navigation}>
              Itinéraire
            </Bouton>
          </div>
          {children}
        </div>
        <Photo image={image} alt={alt} prioritaire className={`${styles.photo} ${classePhoto}`} />
      </div>
    </section>
  );
}
