import { Link } from 'react-router';
import { GARAGE } from '../../constants/garage';
import { NAVIGATION_CONTACT, NAVIGATION_PRINCIPALE } from '../../constants/navigation';
import Horaires from '../horaires/Horaires';
import Logo from '../logo/Logo';
import styles from './Footer.module.css';

// Pied de page sombre : présentation, coordonnées, horaires, plan du site et mentions.

export default function Footer() {
  return (
    <footer className={styles.pied}>
      <div className={styles.contenu}>
        <div className={styles.colonnes}>
          <div>
            <Logo ton="sombre" />
            <p className={styles.slogan}>
              Garage automobile et diéséliste à Carcassonne depuis {GARAGE.anneeCreation}.
            </p>
          </div>
          <div>
            <h2 className={styles.titre}>Coordonnées</h2>
            <address className={styles.coordonnees}>
              <span>
                {GARAGE.rue}
                <br />
                {GARAGE.ville}
              </span>
              <a href={GARAGE.telephoneLien} className={`${styles.lien} ${styles.fort}`}>
                {GARAGE.telephone}
              </a>
              <a href={GARAGE.emailLien} className={styles.lien}>
                {GARAGE.email}
              </a>
            </address>
          </div>
          <div>
            <h2 className={styles.titre}>Horaires</h2>
            <Horaires />
          </div>
          <nav aria-label="Plan du site">
            <h2 className={styles.titre}>Plan du site</h2>
            <ul className={styles.plan}>
              {[...NAVIGATION_PRINCIPALE, NAVIGATION_CONTACT].map((lien) => (
                <li key={lien.chemin}>
                  <Link to={lien.chemin} className={styles.lien}>
                    {lien.libelle}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className={styles.bas}>
          <span>© 2026 {GARAGE.nom}</span>
          {/* TODO: créer les pages Mentions légales et Confidentialité (contenu à fournir par
              le garage) puis y faire pointer ces liens. */}
          <span className={styles.mentions}>
            <a href="#" className={styles.lienDiscret}>
              Mentions légales
            </a>
            <a href="#" className={styles.lienDiscret}>
              Confidentialité
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
