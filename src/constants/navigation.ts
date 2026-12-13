// Routes du site : 5 pages, d'après le plan du site de la maquette.

export const ROUTES = {
  accueil: '/',
  garage: '/garage-atelier',
  chronotachygraphe: '/chronotachygraphe',
  quiSommesNous: '/qui-sommes-nous',
  contact: '/contact',
} as const;

export interface LienNavigation {
  libelle: string;
  chemin: string;
}

// Pages affichées dans l'en-tête PC (Contact y a son propre bouton « Nous contacter »).
export const NAVIGATION_PRINCIPALE: readonly LienNavigation[] = [
  { libelle: 'Accueil', chemin: ROUTES.accueil },
  { libelle: 'Garage & atelier', chemin: ROUTES.garage },
  { libelle: 'Chronotachygraphe', chemin: ROUTES.chronotachygraphe },
  { libelle: 'Qui sommes-nous', chemin: ROUTES.quiSommesNous },
];

export const NAVIGATION_CONTACT: LienNavigation = { libelle: 'Contact', chemin: ROUTES.contact };
