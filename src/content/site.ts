/**
 * ─────────────────────────────────────────────────────────────
 *  CONFIGURATION DU SITE — modifiez ce fichier pour mettre à jour
 *  vos informations. Laissez une valeur vide ("") pour la masquer :
 *  elle s'affichera alors comme « À renseigner ».
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: "Said Ibidarne",
  firstName: "Said",
  lastName: "Ibidarne",
  role: "Infographiste & Graphic Designer",
  location: "Maroc",
  tagline: "Je transforme vos idées en expériences visuelles uniques et mémorables.",
  /** URL publique du site, utilisée pour le SEO (sitemap, Open Graph). */
  url: "https://said-ibidarne.vercel.app",
  description:
    "Portfolio de Said Ibidarne, infographiste et graphic designer basé au Maroc. Identité visuelle, logos, packaging, affiches, design print et social media.",

  /** Indicateur de disponibilité affiché dans le hero. */
  availability: {
    available: true,
    label: "Disponible pour de nouveaux projets",
  },

  /**
   * Portrait. Déposez votre photo détourée (PNG à fond transparent)
   * dans /public/images/portrait.png puis passez `available` à true.
   * Conseil : Photoshop → Sélection → Sujet, puis masque de fusion.
   */
  portrait: {
    src: "/images/portrait.png",
    available: true,
    alt: "Portrait de Said Ibidarne",
  },
};

/** Coordonnées. Rien n'est inventé : complétez avec vos vraies informations. */
export const contact = {
  email: "saidibidarne@gmail.com",
  phone: "+212 6 02 67 60 07", // ex. "+212 6 00 00 00 00"
  whatsapp: "212602676007", // numéro international sans espaces ni "+", ex. "212600000000"
  instagram: "https://www.instagram.com/said.ibi4/", // URL complète du profil
  behance: "", // URL complète du profil
  linkedin: "", // URL complète du profil
  /**
   * Optionnel : URL d'un service de formulaire (Formspree, Getform…).
   * Si vide, le formulaire ouvre votre messagerie avec le message prérempli.
   */
  formEndpoint: "",
};

export type Tool = {
  name: string;
  short: string; // monogramme affiché dans l'icône
  color: string; // couleur de survol
  description: string;
};

/** Logiciels et outils. Ajoutez, retirez ou réordonnez librement. */
export const tools: Tool[] = [
  { name: "Adobe Photoshop", short: "Ps", color: "#31A8FF", description: "Retouche, montage et compositions" },
  { name: "Adobe Illustrator", short: "Ai", color: "#FF9A00", description: "Logos, vecteurs et identités" },
  { name: "Adobe InDesign", short: "Id", color: "#FF3366", description: "Mise en page et print" },
  { name: "Canva", short: "Ca", color: "#00C4CC", description: "Visuels social media et déclinaisons rapides" },
];

export const navLinks = [
  { label: "Accueil", href: "/#accueil", id: "accueil" },
  { label: "À propos", href: "/#a-propos", id: "a-propos" },
  { label: "Projets", href: "/#projets", id: "projets" },
  { label: "Services", href: "/#services", id: "services" },
];

export const marqueeWords = ["Graphic design", "Branding", "Print design", "Packaging", "Creative direction"];

export type Service = {
  number: string;
  title: string;
  description: string;
  tags: string[];
  /** Variante visuelle de l'aperçu (voir ProjectArt). */
  art: number;
  /** Optionnel : image d'aperçu réelle, ex. "/images/services/identite.jpg" */
  image?: string;
};

export const services: Service[] = [
  {
    number: "01",
    title: "Identité visuelle",
    description:
      "Un univers graphique cohérent qui raconte qui vous êtes : logo, couleurs, typographies et règles d'usage réunis dans une charte claire.",
    tags: ["Charte graphique", "Univers de marque", "Déclinaisons"],
    art: 0,
  },
  {
    number: "02",
    title: "Logo & Branding",
    description:
      "Des logos pensés pour durer, lisibles à toutes les tailles et faciles à reconnaître, du premier croquis au fichier vectoriel final.",
    tags: ["Logotype", "Monogramme", "Système de marque"],
    art: 1,
  },
  {
    number: "03",
    title: "Packaging & Étiquettes",
    description:
      "Des emballages et étiquettes qui attirent le regard en rayon et respectent les contraintes techniques d'impression.",
    tags: ["Étiquettes", "Boîtes", "Fichiers d'impression"],
    art: 2,
  },
  {
    number: "04",
    title: "Design publicitaire",
    description:
      "Affiches, flyers et visuels de campagne au message direct, construits pour être compris en un coup d'œil.",
    tags: ["Affiches", "Flyers", "Campagnes"],
    art: 3,
  },
  {
    number: "05",
    title: "Design Print & Impression",
    description:
      "Cartes de visite, brochures, catalogues et supports grand format, préparés avec soin pour l'imprimeur.",
    tags: ["Brochures", "Cartes de visite", "Grand format"],
    art: 4,
  },
  {
    number: "06",
    title: "Social Media Design",
    description:
      "Des publications et stories à l'identité forte, déclinées en gabarits pour garder une présence cohérente sur vos réseaux.",
    tags: ["Posts", "Stories", "Gabarits"],
    art: 5,
  },
  {
    number: "07",
    title: "Retouche & Montage photo",
    description:
      "Retouche, détourage et photomontage pour des images nettes, harmonieuses et prêtes à être publiées ou imprimées.",
    tags: ["Retouche", "Détourage", "Photomontage"],
    art: 6,
  },
];
