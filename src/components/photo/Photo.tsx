import type { ImageSite } from '../../constants/images';
import styles from './Photo.module.css';

// Photo arrondie. La hauteur et le cadrage (object-position) viennent du module CSS de la
// section, via className, car ils changent d'un écran et d'une photo à l'autre.

interface PhotoProps {
  image: ImageSite;
  alt: string;
  className?: string | undefined;
  // Les photos du premier écran se chargent tout de suite, les autres à l'approche.
  prioritaire?: boolean;
  // Largeur affichée, pour choisir dans image.srcset : seule la section connaît sa mise en page.
  sizes?: string | undefined;
}

export default function Photo({
  image,
  alt,
  className = '',
  prioritaire = false,
  sizes,
}: PhotoProps) {
  return (
    <img
      src={image.src}
      srcSet={image.srcset}
      sizes={image.srcset ? sizes : undefined}
      width={image.largeur}
      height={image.hauteur}
      alt={alt}
      loading={prioritaire ? 'eager' : 'lazy'}
      decoding="async"
      className={`${styles.photo} ${className}`}
    />
  );
}
