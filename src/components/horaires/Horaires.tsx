import { HORAIRES } from '../../constants/garage';
import styles from './Horaires.module.css';

// Horaires d'ouverture : liste simple (bandeau d'infos, pied de page) ou tableau à filets
// (page Contact).

interface HorairesProps {
  variante?: 'liste' | 'tableau';
}

export default function Horaires({ variante = 'liste' }: HorairesProps) {
  return (
    <dl className={`${styles.horaires} ${styles[variante]}`}>
      {HORAIRES.map((plage) => (
        <div key={plage.jours} className={styles.ligne}>
          <dt className={styles.jours}>{plage.jours}</dt>
          <dd className={styles.heures}>{plage.heures}</dd>
        </div>
      ))}
    </dl>
  );
}
