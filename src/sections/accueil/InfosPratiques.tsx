import { Clock4, MapPin, Phone } from 'lucide-react';
import { GARAGE } from '../../constants/garage';
import Horaires from '../../components/horaires/Horaires';
import styles from './InfosPratiques.module.css';

// Bandeau gris sous le premier écran : horaires, adresse et contact d'un coup d'œil.

export default function InfosPratiques() {
  return (
    <section aria-label="Infos pratiques" className={styles.section}>
      <div className={styles.bandeau}>
        <div className={styles.bloc}>
          <Clock4 size={24} aria-hidden="true" className={styles.icone} />
          <div>
            <h2 className={styles.titre}>Horaires</h2>
            <Horaires />
          </div>
        </div>
        <div className={styles.bloc}>
          <MapPin size={24} aria-hidden="true" className={styles.icone} />
          <div>
            <h2 className={styles.titre}>Adresse</h2>
            <p className={styles.texte}>
              {GARAGE.rue}
              <br />
              {GARAGE.ville}
            </p>
          </div>
        </div>
        <div className={styles.bloc}>
          <Phone size={24} aria-hidden="true" className={styles.icone} />
          <div>
            <h2 className={styles.titre}>Contact</h2>
            <a href={GARAGE.telephoneLien} className={styles.telephone}>
              {GARAGE.telephone}
            </a>
            <a href={GARAGE.emailLien} className={styles.email}>
              {GARAGE.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
