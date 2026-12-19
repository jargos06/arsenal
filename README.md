# ARSENAL FORGE

Générateur d'armes **fictives** — application de conception, génération procédurale et collection d'armes de fiction (jeux, univers de fiction, art conceptuel).

> Les armes présentées sont strictement fictives et destinées à la création artistique et de collection. Aucun plan de fabrication d'arme réelle n'est fourni.

## Fonctionnalités

- **Générateur procédural** : bouton « Générer une arme aléatoire » produisant une combinaison cohérente et différente à chaque fois — nom, catégorie, archétype, univers, style artistique, matériaux, palette de couleurs, forme, ornements, rareté, histoire, pouvoirs fictifs et caractéristiques imaginaires. Filtres catégorie et rareté avant génération.
- **12 catégories** : épées, haches, armes d'hast, contondantes, armes de tir fictives, armes à feu fictives, énergétiques, extraterrestres, cyberpunk, fantastiques, antiques, futuristes — 43 archétypes dessinés en SVG.
- **Bibliothèque** : recherche instantanée, filtres multicritères (catégorie, rareté, style), tris, favoris, fiches détaillées, aperçu grand format, historique des générations.
- **Personnalisation avancée** : silhouette, longueur/proportions, poignée, lame/mécanisme, textures, couleurs, gravures, effets lumineux, accessoires décoratifs, préréglages et randomisation — aperçu SVG en temps réel.
- **12 styles artistiques** : photoréalisme, dark fantasy, science-fiction, cyberpunk, steampunk, post-apocalyptique, médiéval historique, Japon féodal, univers extraterrestre, biomécanique, militaire futuriste, art conceptuel AAA. Les palettes, ornements et gravures générés sont cohérents avec le style choisi.
- **6 niveaux de rareté** : Commune, Peu commune, Rare, Épique, Légendaire, Mythique — chacun avec une identité visuelle distincte (badges, aura, particules).
- **Bibliothèque personnelle** : sauvegarde locale (IndexedDB), renommage, duplication, favoris, export des fiches en **PNG** et **JSON**, import JSON avec validation.
- **100 % local** : aucune donnée ne quitte la machine, aucune dépendance cloud obligatoire.

## Installation

### Lanceur Windows (recommandé)

1. Décompresse l'archive ZIP.
2. Double-clique sur `LANCER_ARSENAL_FORGE.bat`.
3. Au premier lancement, le script vérifie les dépendances. Si Node.js est absent, il propose de l'installer avec winget ; réponds `O` pour continuer.
4. L'application s'ouvre automatiquement dans le navigateur. Laisse la fenêtre du lanceur ouverte pour garder le serveur actif.

### Installation manuelle

Prérequis : Node.js 18+ (compatible Windows 11).

```bash
npm install
npm run dev
```

Ouvrir l'URL affichée (par défaut http://localhost:5173). Le catalogue de départ (24 armes) est créé automatiquement au premier lancement.

## Scripts

| Commande | Description |
| --- | --- |
| `npm run dev` | Serveur de développement Vite |
| `npm run build` | Vérification TypeScript strict + build de production |
| `npm run preview` | Servir le build de production localement |
| `npm run test:smoke` | Test du générateur (500 tirages) et rendu SVG des 43 archétypes |
| `npm run test:e2e` | Test de bout en bout Playwright (nécessite `npm run build` puis un serveur `preview` sur le port 4173, et `npx playwright install chromium`) |

## Architecture

```
src/
  data/        Catalogues structurés (catégories, raretés, styles, univers, matériaux, lexique)
  generator/   Génération procédurale cohérente (PRNG seedable, palettes par style)
  components/  Interface React et rendu SVG paramétrique des armes
  pages/       Bibliothèque, Générateur, Fiche détaillée, Éditeur, Historique
  storage/     Persistance IndexedDB (armes + historique)
  hooks/       Contexte global (CRUD, génération, toasts)
  utils/       Export PNG/JSON, import, préréglages
scripts/       Tests smoke et e2e, captures d'écran, lanceur Windows
```

## Limites connues et évolutions prévues

- Rendu **2D SVG** paramétrique ; la rotation 360° et les modèles 3D sont anticipés dans l'architecture mais non implémentés.
- Pas encore d'**génération d'images par IA** ni d'IA locale : points d'extension prévus.
- Les accessoires décoratifs sont positionnés de façon approximative autour de l'arme.
- Export PNG basé sur la rasterisation du SVG (pas de modèles 3D exportables pour l'instant).

## Feuille de route

- Génération d'images par IA et intégration d'une IA locale
- Modèles 3D interactifs, rotation 360°, export de modèles 3D
- Collections thématiques, génération de séries complètes
