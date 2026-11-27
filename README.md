# Portfolio · Said Ibidarne

Site portfolio d'infographiste / graphic designer. Next.js 16, TypeScript, Tailwind CSS 4, GSAP (ScrollTrigger, Draggable), Lenis, Lucide.

## Lancer le projet

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build de production
npm run start      # sert le build
```

## Ce que vous devez compléter

Tout le contenu modifiable se trouve dans **`src/content/`**. Rien n'a été inventé : les champs vides s'affichent comme « À renseigner » ou « À compléter ».

### 1. Votre portrait
1. Détourez votre photo (Photoshop : *Sélection → Sujet*, puis masque de fusion) et exportez un **PNG à fond transparent**, environ 1200 px de haut.
2. Enregistrez-le sous `public/images/portrait.png`.
3. Dans `src/content/site.ts`, passez `portrait.available` à `true`.

Le traitement noir et blanc, le contraste et le fondu bas sont appliqués automatiquement.

### 2. Vos coordonnées
Dans `src/content/site.ts`, objet `contact` : e-mail, téléphone, WhatsApp (format `212600000000`), URL Instagram, Behance, LinkedIn.
Optionnel : `formEndpoint` (Formspree, Getform…) pour recevoir les messages du formulaire. Sans lui, le formulaire ouvre la messagerie du visiteur avec le message prérempli vers votre e-mail.

### 3. Vos projets
Dans `src/content/projects.ts`, chaque entrée est un emplacement (`placeholder: true`), une par catégorie.
Pour publier un vrai projet :
1. Déposez les images dans `public/images/projets/<slug>/` (JPG ou WebP, 2000 px de large max).
2. Renseignez `title`, `client`, `year`, `cover`, `summary`, `concept`, `identity`, `palette`, `typography`, `gallery`, `results`.
3. Passez `placeholder` à `false` : la page devient indexable et apparaît dans le sitemap.

Vous pouvez ajouter, supprimer ou réordonner les projets librement. Sans image, une composition graphique générée sert de visuel.

### 4. Outils et services
`tools` et `services` dans `src/content/site.ts`. Pour un service, `image` permet de remplacer l'aperçu généré par une vraie image.

### 5. Domaine
Changez `site.url` pour l'URL réelle (SEO, Open Graph, sitemap), et complétez l'hébergeur dans `src/app/mentions-legales/page.tsx`.

## Structure

```
src/
  app/                  pages (accueil, projets/[slug], mentions légales, 404, SEO)
  content/              ← contenu éditable (site.ts, projects.ts)
  components/
    layout/             Preloader, Nav, Cursor, Footer
    sections/           Hero, Marquee, Projects, About, Services, Playground, Contact
    project/            page projet
    ui/                 Magnetic, SplitReveal, WordReveal, Tilt, Monogram, ProjectArt…
    providers/          Lenis + transitions de page
  lib/gsap.ts           enregistrement GSAP et courbe d'animation commune
```

## Accessibilité et performance
- `prefers-reduced-motion` : Lenis, curseur, parallaxe et animations de défilement sont désactivés ; le contenu s'affiche directement.
- Curseur personnalisé uniquement sur souris (pas sur écran tactile).
- Lien d'évitement « Aller au contenu », focus visibles, menu mobile au clavier (Échap pour fermer).
- Pages statiques (SSG), images via `next/image` (AVIF/WebP), visuels de remplacement en SVG.
