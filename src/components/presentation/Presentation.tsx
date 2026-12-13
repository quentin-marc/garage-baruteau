import type { ReactNode } from 'react';
import type { ImageSite } from '../../constants/images';
import Photo from '../photo/Photo';
import TitreSection from '../titreSection/TitreSection';
import styles from './Presentation.module.css';

// Bloc « texte + photo » répété sur toutes les pages : surtitre, titre, paragraphes, actions
// éventuelles et photo à gauche ou à droite sur PC. Sans photo, le texte reste sur une colonne.

interface PresentationProps {
  surtitre: string;
  titre: string;
  paragraphes: readonly string[];
  image?: ImageSite;
  alt?: string;
  classePhoto?: string;
  imageAGauche?: boolean;
  children?: ReactNode;
}

export default function Presentation({
  surtitre,
  titre,
  paragraphes,
  image,
  alt = '',
  classePhoto,
  imageAGauche = false,
  children,
}: PresentationProps) {
  const texte = (
    <TitreSection surtitre={surtitre} titre={titre}>
      {paragraphes.map((paragraphe) => (
        <p key={paragraphe}>{paragraphe}</p>
      ))}
      {children && <div className={styles.actions}>{children}</div>}
    </TitreSection>
  );

  if (image === undefined) {
    return texte;
  }

  const photo = <Photo image={image} alt={alt} className={classePhoto} />;

  return (
    <div className={`${styles.grille} ${imageAGauche ? styles.imageAGauche : ''}`}>
      {imageAGauche ? photo : texte}
      {imageAGauche ? texte : photo}
    </div>
  );
}
