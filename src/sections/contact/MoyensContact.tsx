import { Mail, MapPin, Navigation, Phone } from 'lucide-react';
import { GARAGE } from '../../constants/garage';
import Bouton from '../../components/bouton/Bouton';
import styles from './MoyensContact.module.css';

// Introduction de la page Contact et trois cartes : appeler, écrire, venir.

export default function MoyensContact() {
  return (
    <section className={styles.section}>
      <div className={styles.contenu}>
        <p className={styles.surtitre}>Contact & accès</p>
        <h1 className={styles.titre}>Nous contacter</h1>
        <p className={styles.intro}>
          Nous sommes à votre service pour répondre à tous vos besoins automobiles.
        </p>
        <div className={styles.cartes}>
          <article className={styles.carte}>
            <Phone size={30} aria-hidden="true" className={styles.icone} />
            <h2 className={styles.titreCarte}>Appeler</h2>
            <p className={styles.telephone}>{GARAGE.telephone}</p>
            <Bouton vers={GARAGE.telephoneLien} icone={Phone} pleineLargeur>
              Nous appeler
            </Bouton>
          </article>
          <article className={styles.carte}>
            <Mail size={30} aria-hidden="true" className={styles.icone} />
            <h2 className={styles.titreCarte}>Écrire</h2>
            <p className={styles.texte}>{GARAGE.email}</p>
            <Bouton vers={GARAGE.emailLien} variante="contour" icone={Mail} pleineLargeur>
              Envoyer un e-mail
            </Bouton>
          </article>
          <article className={styles.carte}>
            <MapPin size={30} aria-hidden="true" className={styles.icone} />
            <h2 className={styles.titreCarte}>Venir</h2>
            <p className={styles.texte}>
              {GARAGE.rue}, {GARAGE.ville}
            </p>
            <Bouton vers={GARAGE.itineraire} variante="contour" icone={Navigation} pleineLargeur>
              Itinéraire
            </Bouton>
          </article>
        </div>
      </div>
    </section>
  );
}
