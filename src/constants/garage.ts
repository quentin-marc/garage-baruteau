// Coordonnées et informations du garage, reprises de la maquette (elle-même tirée du site actuel).
// Un seul endroit à mettre à jour si une information change.

export const GARAGE = {
  nom: 'Garage Baruteau',
  rue: '125 boulevard Joseph Gay Lussac',
  ville: '11000 Carcassonne',
  telephone: '04 68 10 35 35',
  telephoneLien: 'tel:+33468103535',
  email: 'gge-baruteau@orange.fr',
  emailLien: 'mailto:gge-baruteau@orange.fr',
  anneeCreation: 1936,
  itineraire:
    'https://www.google.com/maps/dir/?api=1&destination=Garage+Baruteau+125+boulevard+Joseph+Gay+Lussac+11000+Carcassonne',
  ficheGoogle: 'https://maps.google.com/?cid=8898104030210935695',
} as const;

export const AVIS_GOOGLE = {
  note: '4,8',
  nombre: 650,
} as const;

export interface PlageHoraire {
  jours: string;
  heures: string;
}

export const HORAIRES: readonly PlageHoraire[] = [
  { jours: 'Lundi – jeudi', heures: '8h – 12h · 14h – 18h' },
  { jours: 'Vendredi', heures: '8h – 12h · 14h – 17h' },
  { jours: 'Samedi – dimanche', heures: 'Fermé' },
];
