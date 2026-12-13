// Photos du site, reprises de la maquette. Les dimensions réelles servent aux attributs
// width et height des <img>, qui évitent les décalages de mise en page au chargement.
// TODO: convertir ces JPEG et PNG en WebP ou AVIF avant la mise en ligne.

export interface ImageSite {
  src: string;
  largeur: number;
  hauteur: number;
  // Versions plus petites, au format srcset (« fichier 720w, … ») : le navigateur choisit la
  // plus légère qui suffit à l'écran.
  srcset?: string;
}

// BASE_URL suit l'option « base » de Vite : les chemins restent justes sous un sous-dossier.
function chemin(fichier: string): string {
  return `${import.meta.env.BASE_URL}images/${fichier}`;
}

function image(fichier: string, largeur: number, hauteur: number): ImageSite {
  return { src: chemin(fichier), largeur, hauteur };
}

export const IMAGES = {
  // Photo du premier écran de l'accueil : ses variantes et sa largeur d'affichage sont aussi
  // préchargées dans index.html, qu'il faut garder en phase.
  atelier: {
    ...image('atelier.jpg', 1344, 896),
    srcset: `${chemin('atelier-720.jpg')} 720w, ${chemin('atelier-1080.jpg')} 1080w, ${chemin('atelier.jpg')} 1344w`,
  },
  camion: image('camion.jpg', 1075, 717),
  diagnostic: image('diagnostic.jpg', 1016, 497),
  disqueFrein: image('disque-frein.jpg', 1016, 497),
  facade: image('facade.jpg', 952, 714),
  logoBoschService: image('logo-bosch-service.png', 400, 400),
} as const;
