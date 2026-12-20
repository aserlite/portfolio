# Portfolio — Arthur Cuvillon

Portfolio personnel d'Arthur Cuvillon, développeur créatif en cursus ingénieur IMAC à ESIEE Paris. Application monopage React avec 8 thèmes visuels switchables, dont plusieurs backgrounds WebGL, et un contenu bilingue FR/EN.

## Stack

- **React 19** + **TypeScript** (mode `strict`) + **Vite**
- **React Three Fiber** / **three.js** / GLSL pour les backgrounds animés
- **React Router v7** (SPA déployée sur GitHub Pages)
- **react-i18next** pour l'internationalisation FR/EN
- **ESLint** (flat config) + **Prettier**, verrouillés par un hook pre-commit Husky + lint-staged

## Thèmes

Switchables via le bouton de la navbar (persistance `localStorage`). Chaque thème = un dossier dans `src/themes/` (background + variables CSS), chargé à la demande (`React.lazy`).

| Thème             | Description                                                                                                    |
| ----------------- | -------------------------------------------------------------------------------------------------------------- |
| `dither` (défaut) | Quad fullscreen R3F : fbm + ripple souris + dithering Bayer 4×4, titres en Handjet, filtre SVG sur le portrait |
| `fluid`           | Shader GLSL animé plein écran (R3F)                                                                            |
| `blueprint`       | Grille technique + icosaèdre WebGL réactif à la vitesse de la souris                                           |
| `ascii`           | Rendu ASCII de la scène 3D via `AsciiRenderer` (drei)                                                          |
| `minimal`         | Noir et blanc, aucun background animé                                                                          |
| `highway`         | Scène 3D route + voitures avec comportement de trafic (R3F)                                                    |
| `lidar`           | Nuage de points 3D généré depuis la **webcam** ; fond statique si la caméra est refusée                        |
| `kinetic`         | Typographie cinétique en CSS pur (mots géants en contour qui défilent)                                         |

## Scripts

| Commande              | Rôle                                                                                                         |
| --------------------- | ------------------------------------------------------------------------------------------------------------ |
| `npm run dev`         | Serveur de dev Vite                                                                                          |
| `npm run build`       | `tsc -b` + build de production + génération du `404.html` (fallback SPA)                                     |
| `npm run lint`        | ESLint sur tout le repo                                                                                      |
| `npm run check:i18n`  | Vérifie les clés i18n (parité FR/EN, clés manquantes/orphelines) et la couverture EN des projets/expériences |
| `npm run preview`     | Sert le build de production en local                                                                         |
| `npm run add-project` | CLI interactif : ajoute un projet (FR + entrée EN à traduire) avec cover validée                             |

Un hook `pre-commit` (Husky + lint-staged) lance ESLint --fix et Prettier sur les fichiers stagés ; un commit qui casse le lint est refusé.

## Structure

```
src/
├── components/   Composants UI purs (navbar, cartes projet, lightbox…)
├── contexts/     ThemeContext (8 thèmes, persistance localStorage)
├── hooks/        usePageMeta (title/metas par route), useMousePosition
├── layouts/      MainLayout (backgrounds lazy + Suspense)
├── locales/      fr/translation.json (source de vérité) + en/ (traductions)
├── pages/        Home, Projects, ProjectDetail, Me, Contact, NotFound
├── services/     i18n.ts (détection/persistance langue), projectService.ts
├── themes/       Un dossier par thème (background + variables CSS)
├── types/        Interfaces Project / Experience + typage des clés i18n
└── utils/        assetUtils (URLs d'images avec base Vite)
scripts/          add-project.js (CLI), check-i18n.ts
public/           Images (WebP) et favicon
```

Les données des projets et expériences vivent dans `src/assets/data/*.json` (FR) ; leurs traductions EN dans `src/locales/en/*.json`, fusionnées par `projectService` selon la langue active.

## i18n

- **FR = langue source**, EN = traduction. Détection au premier chargement : `localStorage` → `navigator.language` → FR.
- Textes UI : `src/locales/{fr,en}/translation.json`, consommés via `t('cle')` (clés typées).
- Contenus (projets, expériences) : entrées EN indexées par id ; **toute entrée EN manquante retombe sur le FR** — `npm run check:i18n` échoue si une entrée manque, pour éviter les fallbacks silencieux.
- Ne jamais traduire : noms propres, tags techniques, URLs, noms de fichiers.

## Déploiement

Push sur `main` → GitHub Actions (`.github/workflows/deploy.yml`) : `npm ci`, **lint**, **check:i18n**, build, puis déploiement sur **GitHub Pages**. Si le lint ou le check i18n échoue, le déploiement est bloqué. L'app est servie sous le chemin de base `/portfolio/`.

## SEO

- **Metas dynamiques en JS** : `usePageMeta` met à jour title, description, `og:*` et `twitter:*` à chaque route, dans la langue active. `og:image` est propre à chaque page — et à la **cover du projet** sur `/project/:id` — en URL absolue de production (`src/utils/siteUrl.ts`). `og:url` suit la route, `og:locale` suit la langue (`fr_FR`/`en_US`).
- **Choix assumé : pas de prerender statique.** C'est une SPA : les crawlers qui exécutent le JS (Google) voient les metas à jour ; les scrapers simples voient les metas statiques de `index.html` (URL absolues de production). Un prerender pourra être ajouté si le besoin se fait sentir.
- **`sitemap.xml` + `robots.txt` générés au build** par `scripts/generate-sitemap.js` (à partir de `src/assets/data/projects.json`) : 4 pages statiques + une URL par projet, URLs absolues, `lastmod` = date du build. Les projets ajoutés via `npm run add-project` y apparaissent automatiquement au build suivant.

## Tests

**Choix assumé : pas de tests automatisés.** Ce portfolio est une vitrine statique — il n'y a ni `vitest`/`jest`, ni script `test`, ni fichier `*.test.*`. La qualité est garantie par `tsc -b` (mode `strict`), ESLint, le hook pre-commit et `check:i18n` (parité FR/EN, couverture des contenus), tous bloquants en CI. Si le projet gagne en logique métier, des tests unitaires ciblés (`projectService`, `DescriptionFormatter`) pourront être ajoutés.

## Guidelines de code

Les règles du projet (fichiers < 150 lignes, zéro `any`, mode `strict`, CSS Modules, séparation UI/WebGL, pas de nouvelle dépendance sans accord) sont documentées dans `AI.md` à la racine — fichier local, volontairement gitignored.
