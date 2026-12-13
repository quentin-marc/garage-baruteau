import { Link } from 'react-router';
import { IMAGES } from '../../constants/images';
import { ROUTES } from '../../constants/navigation';
import styles from './Logo.module.css';

// Logo de la maquette : le panonceau Bosch Service suivi du nom du garage.

interface LogoProps {
  ton?: 'clair' | 'sombre';
  onClick?: () => void;
}

export default function Logo({ ton = 'clair', onClick }: LogoProps) {
  return (
    <Link
      to={ROUTES.accueil}
      className={`${styles.logo} ${styles[ton]}`}
      aria-label="Garage Baruteau, accueil"
      onClick={onClick}
    >
      <img
        src={IMAGES.logoBoschService.src}
        width={IMAGES.logoBoschService.largeur}
        height={IMAGES.logoBoschService.hauteur}
        alt=""
        className={styles.image}
      />
      <span className={styles.nom} aria-hidden="true">
        Garage Baruteau
      </span>
    </Link>
  );
}
