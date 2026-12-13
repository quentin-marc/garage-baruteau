import { usePageMeta } from '../../hooks/usePageMeta';
import HorairesAcces from '../../sections/contact/HorairesAcces';
import MoyensContact from '../../sections/contact/MoyensContact';

export default function PageContact() {
  usePageMeta(
    'Contact et accès — Garage Baruteau à Carcassonne',
    'Appelez le Garage Baruteau au 04 68 10 35 35, écrivez-nous ou venez au 125 boulevard Joseph Gay Lussac à Carcassonne. Horaires d’ouverture et itinéraire.',
  );

  return (
    <>
      <MoyensContact />
      <HorairesAcces />
    </>
  );
}
