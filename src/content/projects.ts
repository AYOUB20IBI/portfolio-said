/**
 * ─────────────────────────────────────────────────────────────
 *  PROJETS — un objet par projet.
 *
 *  Les projets ci-dessous sont des PROJETS CONCEPTUELS : marques
 *  fictives et visuels générés pour présenter la mise en page.
 *  Ils sont signalés comme tels sur le site (client : « Projet conceptuel »).
 *
 *  Pour publier un vrai projet :
 *    1. Déposez vos images dans /public/images/projets/<slug>/
 *    2. Renseignez `cover` et `gallery` avec leurs chemins
 *    3. Remplacez titre, client, textes, couleurs et typographies
 *  Une image réelle (`cover`, `gallery`) remplace toujours le visuel généré.
 * ─────────────────────────────────────────────────────────────
 */

import type { Brand, Scene } from "@/components/ui/BrandArt";

export type ProjectColor = { name: string; hex: string };
export type ProjectFont = { name: string; usage: string };

export type Project = {
  slug: string;
  title: string;
  category: string;
  year?: string;
  client?: string;
  /** Image principale réelle, ex. "/images/projets/mon-projet/cover.jpg" */
  cover?: string;
  /** Variante de secours de la composition générée. */
  art: number;
  /** Marque fictive utilisée pour générer les visuels (projets conceptuels). */
  brand?: Brand;
  /** Scène générée utilisée comme couverture. */
  coverScene?: Scene;
  /** Scènes générées affichées comme mockups quand `gallery` est vide. */
  scenes?: Scene[];
  summary: string;
  concept: string;
  identity: string;
  palette: ProjectColor[];
  typography: ProjectFont[];
  /** Mockups réels, ex. ["/images/projets/mon-projet/01.jpg"] */
  gallery: string[];
  results: string;
  /** true = emplacement vide à remplir (affiche un avertissement). */
  placeholder: boolean;
};

const CONCEPT = "Projet conceptuel";
const fonts = (titles: string, text: string): ProjectFont[] => [
  { name: "Geist Bold", usage: titles },
  { name: "Geist Mono", usage: text },
];

export const projects: Project[] = [
  {
    slug: "noura-cafe",
    title: "Noura Café",
    category: "Identité visuelle",
    year: "2026",
    client: CONCEPT,
    art: 0,
    brand: { name: "Noura Café", tagline: "Torréfié à Casablanca", mark: "N", markShape: "arch", colors: ["#2B1A12", "#E8B04A", "#2B1A12", "#F4EBDD"] },
    coverScene: "cover",
    scenes: ["cards", "pack", "social"],
    summary: "Identité complète pour un café de spécialité imaginaire à Casablanca.",
    concept:
      "Créer une marque chaleureuse et contemporaine pour un café de quartier qui torréfie lui-même ses grains. L'arche du logo évoque les portes de la médina et la forme d'une tasse vue de profil.",
    identity:
      "Un monogramme en arche, une palette inspirée du grain torréfié et du miel, une grille simple déclinée sur les gobelets, les sachets de café et les réseaux sociaux.",
    palette: [
      { name: "Torréfié", hex: "#2B1A12" },
      { name: "Miel", hex: "#E8B04A" },
      { name: "Crème", hex: "#F4EBDD" },
      { name: "Terre", hex: "#8C5A3C" },
    ],
    typography: fonts("Nom de marque, titres et menus", "Prix, origines du café, mentions"),
    gallery: [],
    results:
      "Un système prêt à l'emploi : logo et variantes, cartes de visite, sachets de café, gabarits de publications. Projet d'étude réalisé pour démontrer une démarche d'identité complète.",
    placeholder: false,
  },
  {
    slug: "riad-ilham",
    title: "Riad Ilham",
    category: "Création de logos",
    year: "2026",
    client: CONCEPT,
    art: 1,
    brand: { name: "Riad Ilham", tagline: "Maison d'hôtes · Marrakech", mark: "RI", markShape: "diamond", colors: ["#123B3A", "#D9A86C", "#123B3A", "#F3EEE4"] },
    coverScene: "cover",
    scenes: ["stationery", "sign", "cards"],
    summary: "Logo et monogramme pour une maison d'hôtes imaginaire à Marrakech.",
    concept:
      "Un logo qui exprime le calme d'un patio et le raffinement de l'artisanat marocain, lisible en petit format sur une clé de chambre comme en grand sur la façade.",
    identity:
      "Un losange inspiré du zellige, des initiales serrées au centre et une couleur vert profond associée à un doré sable.",
    palette: [
      { name: "Patio", hex: "#123B3A" },
      { name: "Sable doré", hex: "#D9A86C" },
      { name: "Chaux", hex: "#F3EEE4" },
      { name: "Cèdre", hex: "#5E3B2A" },
    ],
    typography: fonts("Monogramme et nom", "Coordonnées et signalétique"),
    gallery: [],
    results: "Logo principal, monogramme, papeterie et enseigne. Exercice de création réalisé pour le portfolio.",
    placeholder: false,
  },
  {
    slug: "zafrana",
    title: "Zafrana",
    category: "Packaging",
    year: "2026",
    client: CONCEPT,
    art: 2,
    brand: { name: "Zafrana", tagline: "Safran pur du Maroc", mark: "Z", markShape: "circle", colors: ["#5B1236", "#F2A81D", "#5B1236", "#FFF6E8"] },
    coverScene: "pack",
    scenes: ["cover", "poster", "social"],
    summary: "Packaging premium pour une marque de safran imaginaire.",
    concept:
      "Mettre en valeur un produit rare et précieux par un emballage simple, contrasté et facile à reconnaître en rayon comme en boutique de souvenirs.",
    identity: "Un cercle couleur pistil sur un fond grenat profond, une étiquette claire pour les informations et une typographie franche.",
    palette: [
      { name: "Grenat", hex: "#5B1236" },
      { name: "Pistil", hex: "#F2A81D" },
      { name: "Ivoire", hex: "#FFF6E8" },
      { name: "Violet crocus", hex: "#7D5BA6" },
    ],
    typography: fonts("Nom du produit", "Poids, origine, mentions légales"),
    gallery: [],
    results: "Boîte, étiquette et visuels de lancement. Étude de packaging réalisée pour le portfolio.",
    placeholder: false,
  },
  {
    slug: "nuit-des-couleurs",
    title: "Nuit des Couleurs",
    category: "Affiches publicitaires",
    year: "2026",
    client: CONCEPT,
    art: 3,
    brand: { name: "Nuit Couleurs", tagline: "Festival · Agadir", mark: "NC", markShape: "square", colors: ["#1438A6", "#FF5A36", "#FFFFFF", "#F5F5F0"] },
    coverScene: "poster",
    scenes: ["cover", "social", "poster"],
    summary: "Série d'affiches pour un festival culturel imaginaire.",
    concept: "Une affiche visible de loin, qui donne envie en un coup d'œil : typographie géante, une forme forte et deux couleurs qui vibrent ensemble.",
    identity: "Bleu profond et orange vif, grand cercle central, alternance de lettres pleines et en contour.",
    palette: [
      { name: "Bleu nuit", hex: "#1438A6" },
      { name: "Corail", hex: "#FF5A36" },
      { name: "Blanc", hex: "#FFFFFF" },
      { name: "Encre", hex: "#0B0B0B" },
    ],
    typography: fonts("Titre de l'affiche", "Dates, lieu, partenaires"),
    gallery: [],
    results: "Affiche principale, déclinaisons et visuels pour les réseaux. Exercice d'affiche réalisé pour le portfolio.",
    placeholder: false,
  },
  {
    slug: "atlas-fit",
    title: "Atlas Fit",
    category: "Design pour réseaux sociaux",
    year: "2026",
    client: CONCEPT,
    art: 5,
    brand: { name: "Atlas Fit", tagline: "Salle de sport", mark: "AF", markShape: "square", colors: ["#111111", "#C8FF00", "#111111", "#F5F5F0"] },
    coverScene: "social",
    scenes: ["cover", "poster", "cards"],
    summary: "Kit de publications et stories pour une salle de sport imaginaire.",
    concept: "Donner une présence régulière et reconnaissable sur Instagram grâce à des gabarits que l'équipe peut remplir elle-même.",
    identity: "Contraste noir et citron, gros titres, formats carré et story, codes couleur par type de contenu.",
    palette: [
      { name: "Noir", hex: "#111111" },
      { name: "Citron", hex: "#C8FF00" },
      { name: "Blanc cassé", hex: "#F5F5F0" },
      { name: "Gris acier", hex: "#5A5A5A" },
    ],
    typography: fonts("Accroches et chiffres", "Horaires et détails"),
    gallery: [],
    results: "Gabarits de posts, stories et couvertures de reels. Projet d'étude réalisé pour le portfolio.",
    placeholder: false,
  },
  {
    slug: "tadelakt-studio",
    title: "Tadelakt Studio",
    category: "Supports d'impression",
    year: "2026",
    client: CONCEPT,
    art: 4,
    brand: { name: "Tadelakt", tagline: "Studio d'architecture", mark: "T", markShape: "square", colors: ["#3A3532", "#C9784A", "#F2EDE6", "#F2EDE6"] },
    coverScene: "stationery",
    scenes: ["cards", "cover", "poster"],
    summary: "Papeterie et brochure pour un studio d'architecture imaginaire.",
    concept: "Des supports imprimés sobres et tactiles, qui rappellent la matière du tadelakt et laissent respirer les images de projets.",
    identity: "Teintes minérales, marges généreuses, un carré terracotta comme repère sur chaque document.",
    palette: [
      { name: "Pierre", hex: "#3A3532" },
      { name: "Terracotta", hex: "#C9784A" },
      { name: "Chaux", hex: "#F2EDE6" },
      { name: "Argile", hex: "#A89C8E" },
    ],
    typography: fonts("Titres de brochure", "Légendes et coordonnées"),
    gallery: [],
    results: "Cartes de visite, papier à en-tête, enveloppes et brochure. Étude de supports print réalisée pour le portfolio.",
    placeholder: false,
  },
  {
    slug: "boulangerie-amlou",
    title: "Boulangerie Amlou",
    category: "Enseignes et habillage commercial",
    year: "2026",
    client: CONCEPT,
    art: 7,
    brand: { name: "Amlou", tagline: "Boulangerie artisanale", mark: "A", markShape: "arch", colors: ["#6B3E1F", "#F6C453", "#6B3E1F", "#FFF4E2"] },
    coverScene: "sign",
    scenes: ["cover", "pack", "stationery"],
    summary: "Enseigne et habillage de façade pour une boulangerie imaginaire.",
    concept: "Une façade qu'on remarque depuis le trottoir d'en face, avec un store rayé et une enseigne lisible de jour comme de nuit.",
    identity: "Brun pain grillé et jaune blé, arche en écho au four traditionnel, store rayé aux couleurs de la marque.",
    palette: [
      { name: "Croûte", hex: "#6B3E1F" },
      { name: "Blé", hex: "#F6C453" },
      { name: "Farine", hex: "#FFF4E2" },
      { name: "Amande", hex: "#C99A6B" },
    ],
    typography: fonts("Enseigne et vitrine", "Horaires et étiquettes produits"),
    gallery: [],
    results: "Enseigne principale, enseigne drapeau, store, vitrophanie et sacs. Exercice d'habillage commercial réalisé pour le portfolio.",
    placeholder: false,
  },
  {
    slug: "serie-portraits",
    title: "Série Portraits",
    category: "Retouche photo",
    year: "2026",
    client: CONCEPT,
    art: 6,
    brand: { name: "Portraits", tagline: "Retouche et étalonnage", mark: "RP", markShape: "circle", colors: ["#0B0B0B", "#C8FF00", "#0B0B0B", "#F5F5F0"] },
    coverScene: "photo",
    scenes: ["photo", "poster", "social"],
    summary: "Démonstration de retouche portrait : peau, lumière et noir et blanc.",
    concept: "Montrer une retouche naturelle : corriger sans effacer la personnalité, unifier la lumière et préparer l'image pour l'impression et le web.",
    identity: "Comparaison avant / après, traitement monochrome contrasté, détourage propre pour l'intégration sur fond coloré.",
    palette: [
      { name: "Noir", hex: "#0B0B0B" },
      { name: "Gris moyen", hex: "#7A7A7A" },
      { name: "Blanc", hex: "#F5F5F0" },
      { name: "Citron", hex: "#C8FF00" },
    ],
    typography: fonts("Titres de la série", "Annotations avant / après"),
    gallery: [],
    results: "Retouche peau, dodge & burn, conversion noir et blanc et détourage. Démonstration réalisée pour le portfolio.",
    placeholder: false,
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const getNextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};
