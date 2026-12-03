/**
 * ─────────────────────────────────────────────────────────────
 *  PROJETS — un objet par projet, dans l'ordre d'affichage.
 *
 *  Les images viennent du dossier « les projets/ ». Pour les
 *  (ré)optimiser après un ajout ou une modification :
 *    1. Ajoutez le fichier dans « les projets/ »
 *    2. Ajoutez son chemin dans `manifest` (scripts/optimize-projects.js)
 *    3. Lancez : node scripts/optimize-projects.js
 *  Le script écrit les .webp dans public/images/projets/<slug>/ et
 *  met à jour src/content/project-media.json (dimensions).
 *
 *  `client` et `year` sont optionnels : renseignez‑les seulement
 *  si l'information est exacte. Ils s'affichent alors sur la page.
 * ─────────────────────────────────────────────────────────────
 */

import media from "./project-media.json";

export type ProjectColor = { name: string; hex: string };
export type ProjectFont = { name: string; usage: string };
export type ProjectImage = { src: string; w: number; h: number };

export type Project = {
  slug: string;
  title: string;
  category: string;
  year?: string;
  client?: string;
  /** Type et format des livrables, ex. « Publications 4:5 ». */
  format: string;
  summary: string;
  concept: string;
  identity: string;
  palette: ProjectColor[];
  /** Laisser vide si les polices ne sont pas connues : la section est masquée. */
  typography?: ProjectFont[];
  results: string;
  /** Visuels du projet ; le premier sert de couverture. */
  images: ProjectImage[];
  /** Composition générée de secours si aucune image. */
  art: number;
};

/** Catégories du filtre de la galerie (ordre des onglets). */
/* Les catégories correspondent aux dossiers de « les projets/ » : poste social media et post, Flayer, MENU, Habillage. */
export const galleryGroups = ["Posts réseaux sociaux", "Flyers", "Menus", "Habillage"] as const;
export type GalleryGroup = (typeof galleryGroups)[number];

/** Projet → catégorie de la galerie (selon son dossier d'origine). */
const groupOf: Record<string, GalleryGroup> = {
  "match-day": "Posts réseaux sociaux",
  "food-boissons": "Posts réseaux sociaux",
  "ain-saiss": "Posts réseaux sociaux",
  "campagnes-services": "Posts réseaux sociaux",
  "copy-home": "Flyers",
  "bm2g-trading": "Flyers",
  "flyers-publicitaires": "Flyers",
  "cafe-ourika": "Menus",
  "sports-man": "Menus",
  "menu-cafe-jus": "Menus",
  "marketing-digital": "Posts réseaux sociaux",
  "sante-medical": "Posts réseaux sociaux",
  "voyage-distribution": "Posts réseaux sociaux",
  "easy-deutsch-academy": "Habillage",
  "copy-home-habillage": "Habillage",
};

const img = (slug: keyof typeof media): ProjectImage[] => media[slug].images;

export const projects: Project[] = [
  {
    slug: "match-day",
    title: "Match Day",
    category: "Affiches sportives",
    format: "Affiches et stories, 4:5 et 9:16",
    summary: "Série d'affiches d'avant‑match pour le football et l'UFC.",
    concept:
      "Annoncer une rencontre en un coup d'œil. L'affiche doit transmettre l'énergie du match, les équipes et l'heure avant même que l'on lise le texte.",
    identity:
      "Détourage des joueurs, montages photo, effets de lumière et typographies expressives. Chaque visuel reprend l'univers de l'équipe : rouge et vert pour le Maroc, bleu ciel pour Manchester City, ambiance salle de cinéma pour le Clásico.",
    palette: [
      { name: "Rouge match", hex: "#FB0204" },
      { name: "Bleu nuit", hex: "#0204A9" },
      { name: "Blanc", hex: "#FCFCFC" },
      { name: "Noir", hex: "#191616" },
    ],
    results: "10 visuels prêts à publier sur Instagram, Facebook et en story : football européen, Botola, sélection marocaine (Next Match, Maroc contre Mali) et UFC.",
    images: img("match-day"),
    art: 3,
  },
  {
    slug: "easy-deutsch-academy",
    title: "Easy Deutsch Academy",
    category: "Habillage & grand format",
    format: "Bâche 200 × 69 cm et affiche 70 × 45 cm",
    summary: "Bâche de façade et affiche pour Easy Deutsch Academy, école de langues et de soutien scolaire.",
    concept:
      "Faire comprendre de loin ce que propose l'école : les langues enseignées, le soutien scolaire et le calcul mental, avec un numéro de téléphone lisible depuis la rue.",
    identity:
      "Les couleurs du drapeau allemand en accent, la porte de Brandebourg et la tour Eiffel pour évoquer le voyage, une rangée de drapeaux pour l'anglais, le français, l'espagnol, le chinois et l'allemand, et des textes en arabe, en allemand et en français.",
    palette: [
      { name: "Noir", hex: "#020202" },
      { name: "Rouge", hex: "#DD0000" },
      { name: "Jaune or", hex: "#FFCE00" },
      { name: "Bleu profond", hex: "#132E72" },
    ],
    results: "2 supports prêts pour l'impression : une bâche de 200 × 69 cm et une affiche de 70 × 45 cm.",
    images: img("easy-deutsch-academy"),
    art: 2,
  },
  {
    slug: "copy-home-habillage",
    title: "Copy Home, habillage",
    category: "Habillage & grand format",
    format: "Habillage de façade et de librairie",
    summary: "Habillage de la façade et de l'espace librairie de Copy Home, papeterie et imprimerie.",
    concept:
      "Transformer le local en support de communication : enseigne, bandeaux verticaux et panneaux qui listent les services d'impression et les fournitures scolaires.",
    identity:
      "Deux déclinaisons de la marque : une version noire et orange pour l'imprimerie (offset, numérique, grand format, habillage véhicule) et une version orange et lumineuse pour la librairie et la rentrée scolaire, en arabe.",
    palette: [
      { name: "Noir", hex: "#010102" },
      { name: "Orange", hex: "#F7941D" },
      { name: "Anthracite", hex: "#49494B" },
      { name: "Blanc", hex: "#FCFDFC" },
    ],
    results: "2 maquettes d'habillage complètes, prêtes pour l'impression : face imprimerie et face librairie.",
    images: img("copy-home-habillage"),
    art: 6,
  },
  {
    slug: "marketing-digital",
    title: "Marketing digital",
    category: "Réseaux sociaux",
    format: "Publications carrées 1:1",
    summary: "Publications pour des agences de marketing, une session en ligne et un programme e‑commerce.",
    concept:
      "Présenter une agence ou un événement avec une photo de personne, un titre fort et les informations essentielles : thèmes, date, inscription.",
    identity:
      "Formes arrondies et cadres inclinés autour des portraits, aplats de couleur franche (violet, bleu pétrole, turquoise) et boutons d'appel à l'action bien visibles.",
    palette: [
      { name: "Turquoise profond", hex: "#064544" },
      { name: "Violet", hex: "#3928A5" },
      { name: "Turquoise", hex: "#038AA2" },
      { name: "Jaune", hex: "#F5B820" },
    ],
    results: "4 publications : agence créative, session de marketing digital, programme e‑commerce et agence marketing.",
    images: img("marketing-digital"),
    art: 5,
  },
  {
    slug: "sante-medical",
    title: "Santé & médical",
    category: "Réseaux sociaux",
    format: "Publications carrées et 4:5",
    summary: "Publications pour des centres de santé et services médicaux.",
    concept: "Inspirer confiance : des soignants souriants, la liste des services et un moyen simple de prendre rendez‑vous.",
    identity:
      "Bleu médical et blanc, portraits détourés dans des formes arrondies, pictogrammes discrets (cœur, croix) et mise en page aérée.",
    palette: [
      { name: "Bleu", hex: "#0666B6" },
      { name: "Bleu clair", hex: "#3997D9" },
      { name: "Bleu pâle", hex: "#B9C8D8" },
      { name: "Blanc", hex: "#FCFDFD" },
    ],
    results: "2 publications : centre médical et services de santé ouverts 7 j/7.",
    images: img("sante-medical"),
    art: 4,
  },
  {
    slug: "voyage-distribution",
    title: "Voyage & distribution",
    category: "Design publicitaire",
    format: "Publications carrées 1:1",
    summary: "Publications pour une agence de voyage et pour Roxa Distribution, spécialiste des machines à café.",
    concept:
      "Rendre une offre concrète : des formules de voyage comparées côte à côte, ou une gamme de machines avec la liste des services proposés.",
    identity:
      "Voyage : bleu nuit et jaune orangé, monuments dans des médaillons et trois formules avec leur prix. Roxa Distribution : orange vif, grains de café, machines détourées et cases cochées pour chaque service.",
    palette: [
      { name: "Orange", hex: "#F6A316" },
      { name: "Bleu nuit", hex: "#283170" },
      { name: "Orange vif", hex: "#F26B1D" },
      { name: "Gris clair", hex: "#E8E5E4" },
    ],
    results: "2 publications : offres de voyage Atlas Airways et services de Roxa Distribution.",
    images: img("voyage-distribution"),
    art: 7,
  },
  {
    slug: "ain-saiss",
    title: "Aïn Saïss",
    category: "Campagne publicitaire",
    format: "Publications 4:5",
    summary: "Campagne de visuels pour l'eau minérale Aïn Saïss, autour du sport et de la fraîcheur.",
    concept:
      "Associer la bouteille au mouvement : tennis, padel, vestiaire et balade au soleil. Une accroche courte par visuel : « Dépassez vos limites naturellement », « Emportez la fraîcheur », « Prêt pour le prochain défi », « Bougez. Vivez. Rafraîchissez‑vous. »",
    identity:
      "Un univers bleu fidèle à la marque, des accroches en capitales blanches avec un accent vert, et la bouteille toujours au premier plan.",
    palette: [
      { name: "Bleu Saïss", hex: "#016BC6" },
      { name: "Bleu ciel", hex: "#98C4EC" },
      { name: "Bleu marine", hex: "#022877" },
      { name: "Nuit", hex: "#000437" },
    ],
    results: "4 visuels cohérents entre eux, pensés pour être publiés en série sur les réseaux sociaux.",
    images: img("ain-saiss"),
    art: 4,
  },
  {
    slug: "food-boissons",
    title: "Food & boissons",
    category: "Réseaux sociaux",
    format: "Publications carrées 1:1",
    summary: "Publications promotionnelles pour restaurants, snacks, glaciers et cafés.",
    concept:
      "Donner envie en une seconde : le produit au centre, une offre lisible (réduction, prix, livraison) et un appel clair à commander.",
    identity:
      "Détourage et mise en scène des produits, ingrédients et éclaboussures en mouvement, couleurs vives adaptées à chaque produit et badges promotionnels.",
    palette: [
      { name: "Orange", hex: "#F97601" },
      { name: "Crème", hex: "#FCE8C3" },
      { name: "Sable", hex: "#D5BD9B" },
      { name: "Rouge brique", hex: "#970405" },
    ],
    results: "13 visuels : burgers, pizzas, biryani, glaces, cafés, jus et salade de fruits.",
    images: img("food-boissons"),
    art: 5,
  },
  {
    slug: "cafe-ourika",
    title: "Café Ourika",
    category: "Menu",
    format: "Menus imprimés, français et arabe",
    summary: "Menus du café Ourika, en français et en arabe.",
    concept:
      "Un menu clair et chaleureux où chacun trouve vite sa boisson ou son petit‑déjeuner, dans les deux langues de la clientèle.",
    identity:
      "Fond crème, grains de café et tasse dessinée en filigrane, prix alignés pour une lecture rapide. La carte des petits‑déjeuners met en avant chaque formule avec une photo et des motifs marocains.",
    palette: [
      { name: "Crème", hex: "#F6EAE5" },
      { name: "Caramel", hex: "#EAC699" },
      { name: "Taupe", hex: "#B69989" },
      { name: "Vert olive", hex: "#363B1A" },
    ],
    results: "3 supports : carte des boissons en français, sa version arabe et la carte des petits‑déjeuners.",
    images: img("cafe-ourika"),
    art: 0,
  },
  {
    slug: "copy-home",
    title: "Copy Home",
    category: "Flyers & print",
    format: "Flyers A5",
    summary: "Flyers pour Copy Home, papeterie et imprimerie à Casablanca.",
    concept:
      "Présenter l'offre de la papeterie en deux temps : un flyer pour la rentrée scolaire et un flyer pour les services d'impression au quotidien.",
    identity:
      "Le noir et l'orange de la marque, un pictogramme par service et des mises en scène produits pour rendre l'offre concrète.",
    palette: [
      { name: "Blanc", hex: "#FEFDFD" },
      { name: "Noir", hex: "#030303" },
      { name: "Gris clair", hex: "#C7C7C7" },
      { name: "Gris", hex: "#999798" },
    ],
    results: "2 flyers prêts à imprimer : « Spécial rentrée scolaire » et « Votre partenaire au quotidien ».",
    images: img("copy-home"),
    art: 6,
  },
  {
    slug: "campagnes-services",
    title: "Campagnes de services",
    category: "Design publicitaire",
    format: "Publications 4:5",
    summary: "Visuels publicitaires pour la livraison, le nettoyage, les cours de langues et l'habillage de véhicules.",
    concept:
      "Expliquer un service en une image : un personnage, une promesse forte en arabe ou en français, et les informations utiles comme le délai ou le prix.",
    identity:
      "Montage photo, typographies arabes expressives et couleurs franches propres à chaque marque.",
    palette: [
      { name: "Bleu roi", hex: "#1B3A9A" },
      { name: "Bleu nuit", hex: "#0A1854" },
      { name: "Jaune", hex: "#E7D727" },
      { name: "Sable", hex: "#A98968" },
    ],
    results: "4 visuels : livraison en 24 h, nettoyage à domicile, cours de langues et habillage de véhicules pour Vikolab.",
    images: img("campagnes-services"),
    art: 7,
  },
  {
    slug: "sports-man",
    title: "Sports Man",
    category: "Menu",
    format: "Menu trois volets",
    summary: "Menu trois volets pour le café Sports Man.",
    concept: "Un menu au style premium, avec une couverture forte et des pages intérieures faciles à parcourir.",
    identity:
      "Vert profond et doré, emblème à la torche, photos de café et de jus en couverture. À l'intérieur : boissons, petits‑déjeuners, omelettes et viennoiseries.",
    palette: [
      { name: "Vert profond", hex: "#192618" },
      { name: "Vert de gris", hex: "#495644" },
      { name: "Sauge", hex: "#8B9688" },
      { name: "Doré", hex: "#F7B928" },
    ],
    results: "Recto et verso d'un menu trois volets prêt à imprimer.",
    images: img("sports-man"),
    art: 1,
  },
  {
    slug: "bm2g-trading",
    title: "BM2G Trading",
    category: "Catalogue print",
    format: "Catalogue deux pages",
    summary: "Catalogue produits pour BM2G Trading : emballage et consommables techniques.",
    concept: "Présenter un grand nombre de références sur une seule page sans perdre en lisibilité.",
    identity:
      "Le bleu et le rouge de la marque, chaque produit détouré dans une pastille avec son emplacement prix, et les coordonnées en pied de page.",
    palette: [
      { name: "Bleu", hex: "#17387B" },
      { name: "Rouge", hex: "#E02D31" },
      { name: "Bleu gris", hex: "#8697BA" },
      { name: "Blanc", hex: "#FCFCFC" },
    ],
    results: "2 pages : solutions d'emballage et consommables techniques.",
    images: img("bm2g-trading"),
    art: 2,
  },
  {
    slug: "menu-cafe-jus",
    title: "Menu café & jus",
    category: "Menu",
    format: "Menu trois volets et carte",
    summary: "Menu trois volets et carte des petits‑déjeuners au style bleu nuit et doré.",
    concept: "Mettre en valeur boissons chaudes, jus et formules petit‑déjeuner avec une présentation soignée et lisible.",
    identity:
      "Bleu nuit, filets dorés, photos de cafés, de cocktails de fruits et de plats. La carte des petits‑déjeuners est bilingue, en français et en arabe.",
    palette: [
      { name: "Bleu nuit", hex: "#182846" },
      { name: "Olive", hex: "#575536" },
      { name: "Blanc", hex: "#FDFDFC" },
      { name: "Noir", hex: "#050508" },
    ],
    results: "3 supports : couverture, pages intérieures et carte des petits‑déjeuners.",
    images: img("menu-cafe-jus"),
    art: 0,
  },
  {
    slug: "flyers-publicitaires",
    title: "Flyers publicitaires",
    category: "Flyers",
    format: "Flyers A4",
    summary: "Flyers pour une agence de voyage et un restaurant.",
    concept: "Un flyer qui vend une expérience : l'envie de voyager pour l'un, l'envie de passer à table pour l'autre.",
    identity:
      "Voyage : dégradé orange, destinations présentées dans des cercles et texte en arabe. Restaurant : fond rouge, plats en gros plan, le chef mis en avant et les numéros de commande bien visibles.",
    palette: [
      { name: "Rouge bordeaux", hex: "#861811" },
      { name: "Orange", hex: "#EA9727" },
      { name: "Gris clair", hex: "#E8E8E7" },
      { name: "Cuivre", hex: "#B56426" },
    ],
    results: "2 flyers prêts à imprimer et à partager sur les réseaux.",
    images: img("flyers-publicitaires"),
    art: 4,
  },
];

export type GalleryItem = ProjectImage & { slug: string; project: string; group: GalleryGroup; n: number };

/** Every visual of every project, flattened for the gallery. Projects are interleaved so "Tout" mixes categories. */
export const galleryItems: GalleryItem[] = (() => {
  const lists = projects.map((p) => p.images.map((im, i) => ({ ...im, slug: p.slug, project: p.title, group: groupOf[p.slug] ?? "Posts réseaux sociaux", n: i + 1 })));
  const out: GalleryItem[] = [];
  for (let i = 0; lists.some((l) => i < l.length); i++) lists.forEach((l) => l[i] && out.push(l[i]));
  return out;
})();

export const cover = (p: Project): ProjectImage | undefined => p.images[0];
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const getNextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};
