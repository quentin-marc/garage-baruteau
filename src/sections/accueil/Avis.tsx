import { AVIS_GOOGLE, GARAGE } from '../../constants/garage';
import Etoiles from '../../components/etoiles/Etoiles';
import LienAction from '../../components/lienAction/LienAction';
import Section from '../../components/section/Section';
import TitreSection from '../../components/titreSection/TitreSection';
import styles from './Avis.module.css';

// Avis Google repris de la maquette. Sur mobile, seuls les trois premiers sont affichés.

interface AvisClient {
  auteur: string;
  date: string;
  texte: string;
}

const AVIS: readonly AvisClient[] = [
  {
    auteur: 'Anne-Marie C.',
    date: 'novembre 2026',
    texte:
      'Garage au top ! Une Équipe familiale, très arrangeante et accueillante. Très satisfaite de leur travail et du temps qu’ils prennent pour tout nous expliquer. Des personnes professionnelles et humaines. Je recommande à 100 %.',
  },
  {
    auteur: 'Christian B.',
    date: 'octobre 2026',
    texte:
      'Un service et un accueil exceptionnel. Nous sommes tombés en panne de clignotants, nous avons déposé la voiture a 8.30 et l’avons récupérée à 10.30, sans rendez vous… Bravo et merci pour nous avoir permis de continuer la route…',
  },
  {
    auteur: 'Sven B.',
    date: 'octobre 2026',
    texte:
      'Nous avons eu un souci avec notre coccinelle Volkswagen en vacances et avons été très bien accueillis et rapidement après notre appel. N’hésitez pas à choisir ce garage, le service est super. Ils prennent toute marque.',
  },
  {
    auteur: 'Lobna J.',
    date: 'août 2026',
    texte:
      'Je recommande vivement ce garage. Le gérant ainsi que la dame de l’accueil ont été d’une grande gentillesse et très humains. Ils ont pris le temps de tout nous expliquer clairement… C’est rare de trouver un garage avec un accueil aussi chaleureux et un service aussi sérieux.',
  },
  {
    auteur: 'Anne-Claire B.',
    date: 'août 2026',
    texte:
      'Un garage vraiment honnête rapide et efficace. J’ai eu toutes les informations rapidement! Ma voiture n’est pas réparable et les frais d’ateliers de recherches de pannes ne m’ont pas été facturé. Je recommande chaudement !!',
  },
  {
    auteur: 'Hervé M.',
    date: 'août 2026',
    texte:
      'Voiture arrivée sur plateau car elle s’était arrêté toute seule. Les mécaniciens ont cherché la panne avec insistance et l’ont trouvé. … Je félicite sincèrement l’équipe entière pour leur travail et leur sérieux…',
  },
];

export default function Avis() {
  return (
    <Section rythme="accueil">
      <div className={styles.entete}>
        <TitreSection surtitre="Avis clients" titre="Ils nous ont confié leur voiture." />
        <div className={styles.note}>
          <p className={styles.chiffre}>{AVIS_GOOGLE.note}</p>
          <div>
            <Etoiles libelle={`Note de ${AVIS_GOOGLE.note} sur 5`} taille={18} />
            <p className={styles.nombre}>
              {AVIS_GOOGLE.nombre} avis sur Google ·{' '}
              <LienAction vers={GARAGE.ficheGoogle} className={styles.lien}>
                Voir la fiche
              </LienAction>
            </p>
          </div>
        </div>
      </div>
      <div className={styles.grille}>
        {AVIS.map((avis) => (
          <figure key={avis.auteur} className={styles.avis}>
            <Etoiles libelle="5 étoiles sur 5" />
            <blockquote className={styles.citation}>« {avis.texte} »</blockquote>
            <figcaption className={styles.legende}>
              <span>
                <strong className={styles.auteur}>{avis.auteur}</strong> · {avis.date}
              </span>
              <span>Avis Google</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
