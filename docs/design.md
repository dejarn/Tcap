# Design system : Tcap’Club

> **Source unique** : le pitch deck « Pitchdeck V2 » (Google Slides : https://docs.google.com/presentation/d/1OeS6Sma14i63evCI1uiQxYuTRST-LTDBmQzeSAwuMew).
> - **Diapo 1 (couverture)** = le **thème principal** : dégradé ciel, titre serif, écriture manuscrite, grand capybara 3D.
> - **Diapo 4 (« La solution »)** = le **contenu** : fond ciel pâle, surtitre bleu, titre sans-serif, cartes pâles numérotées.
>
> Les valeurs ci-dessous ont été relevées dans le rendu des diapos (couleurs exactes ; polices identifiées à l'œil, car le deck les affiche en tracés). Si le deck évolue, on met à jour `commun/theme.ts` et ce document.

## 1. Ce qui est décidé
- **Nom du parc** : « Tcap’Club » (apostrophe typographique ’, C majuscule, comme sur le logo). Signature : « Cap ou pas cap ? ». Promesse de couverture : « Agir ensemble, en confiance. »
- **Mascotte** : Capy le capybara (diapo 6 du deck : « Capy, la mascotte de la confiance »). Calme olympien, bien dans sa peau et à l'aise partout : il encourage, il ne se moque jamais. « Paulo » reste le nom du projet d'origine.
- **Ton** : chaleureux et ludique, lisible et rassurant pour les parents.
- **Portée** : le site vitrine et l'app appliquent tout le design system. Ils partagent les jetons (`commun/theme.ts`) et les briques de marque (`commun/composants/Marque.tsx`, §2.3).

## 2. Design system
Tous les jetons sont dans `commun/theme.ts`, importé dans les deux `tailwind.config` ; les polices sont chargées dans `site/index.html` et `app/index.html`. **Interdit dans les composants** : valeurs hexadécimales, `font-family`, tailles ou interlignes arbitraires (`text-[13px]`) en dur.

### 2.1 Couleurs
| Jeton | Valeur | Où dans le deck | Usage |
|---|---|---|---|
| `texte` (encre) | `#15224B` | titres des diapos 1 et 4 | Texte, titres |
| `texte.doux` | `#4A5A80` | pied de la diapo 1 | Texte secondaire (jamais sur le dégradé) |
| `primaire` | `#2F55B5`, foncé `#22408F` | « LA SOLUTION », « 01 » | Surtitres, numéros, boutons, liens. Sur le dégradé : `primaire.fonce` (contraste AA) |
| `secondaire` | `#DCEAFE`, clair `#EAF2FE` | carte « 02 » de la diapo 4 | Carte mise en avant (`ton="vive"`), pastilles, encarts |
| `fond` | `#F0F6FD` | fond de la diapo 4 | Fond des pages et sections de contenu |
| `surface` | `#F8FAFE` | cartes « 01 » et « 03 » | Cartes |
| `blanc` | `#FFFFFF` | — | En-tête, pied de page, sections alternées, champs, pilules |
| `accent` | `#EC9B66`, clair `#FBE3D3`, texte `#A4561F` | étiquettes « badge « … » » | Décor orange (autocollant, « vous » sur le plan). En **texte**, toujours `accent.texte` (contraste AA) |
| `degrade` | `#7DB5F8` → `#C9DFFB` (45 %) → `#F0F6FD` | fond de la diapo 1 | Héros, sections « thème principal » : `bg-gradient-to-br from-degrade-debut via-degrade-milieu to-degrade-fin` |
| `ligne` | `#DCE6F5` | — | Séparateurs, filet des cartes |
| `niveau.*`, `zone.*` | voir `theme.ts` | — | Échelle de confiance et zones, toujours avec libellé et icône (§4) |

### 2.2 Typographie
| Jeton | Police | Où dans le deck | Usage |
|---|---|---|---|
| `font-affiche` | Source Serif 4, 700 | « Agir ensemble, en confiance. » (diapo 1) | h1 du héros et h2 des sections « thème principal » (dégradé) |
| `font-titre` | Lexend, 600 | « Parc ludo-éducatif de la confiance en soi » (diapo 4) | h2 et h3 de contenu (règle de base dans `index.css`), prix, horaires |
| `font-texte` | Nunito Sans | surtitres, « 01 », paragraphes | Texte courant, boutons, surtitres |
| `font-manuscrit` | Amatic SC, 700 | « Cap ou pas cap ? », « Oser s’exprimer ! », « badge « Grande Voix » » | Titres de carte, étiquettes, signature. Jamais pour un paragraphe |

- **Surtitre** (`Surtitre`) : capitales bleues, gras, 14 px (`uppercase tracking-wide font-bold`). Prop `fonce` sur le dégradé.
- **Numéro** (`Numero`) : « 01 », « 02 » en bleu, gras, 18 px.

### 2.3 Composants (site : `site/src/ui.tsx`)
- **Couverture** (héros, diapo 1) : dégradé ciel ; à gauche surtitre, titre serif sur deux lignes, « Cap ou pas cap ? » manuscrit, texte, boutons ; à droite le capybara 3D (`accueil`), très grand.
- **Section** (diapo 4) : surtitre bleu, titre sans-serif, intro en `texte.doux`, contenu. Fonds : `fond` (par défaut) et `blanc` en alternance ; `degrade` pour les sections « thème principal » (le titre passe alors en serif).
- **Carte** (diapo 4) : fond `surface` (ou `secondaire` avec `ton="vive"` pour la carte du milieu), coins de 24 px (`rounded-carte`), pas d'ombre (un filet `ligne` à peine visible, `shadow-carte`). Anatomie : en-tête « 01 » à gauche et **étiquette** manuscrite orange à droite ; **titre manuscrit** avec une pose de Capy à droite ; puis le contenu.
- **ListeCarte** : liste à puces de la diapo 4, nom en gras puis « : » et le texte.
- **Boutons** : pilules. Principal : fond `primaire`, texte blanc. Secondaire : contour bleu 2 px, texte bleu, fond blanc.
- **Pilule** : fond blanc, texte encre, filet `ligne`.
- **Logo** : celui de la couverture (§3), en en-tête et en pied de page, tous deux sur fond blanc.
- **Rythme de la page** : couverture (dégradé) → sections de contenu (`fond` / `blanc`) → app compagnon (dégradé) → … → mission (dégradé) → appel final (dégradé) → pied de page blanc.
- Pas de sections sombres ni de bandeau défilant : ils n'existent pas dans les diapos 1 et 4.

### 2.4 Briques partagées et app (`commun/composants/Marque.tsx`, `app/src/components/ui.tsx`)
- **Partagées** par le site et l'app : `Logo`, `Manuscrit`, `Surtitre`, `Numero`, `Etiquette`, `Autocollant` (manuscrit, tailles `s` et `m`). `site/src/ui.tsx` et `app/src/components/ui.tsx` les ré-exportent.
- **Couverture** (app) : version mobile du héros, en haut d'écran, pleine largeur : dégradé ciel, surtitre foncé, titre serif, « Cap ou pas cap ? » (prop `signature`), pose de Capy à droite. Accueil, jour J, Le parc, fin de visite. La confirmation de réservation et le badge gagné reprennent le même dégradé.
- **Carte** (app) : mêmes props que celle du site (`numero`, `etiquette`, `titre` manuscrit, `pose`, `ton="vive"`), en plus de `vers` pour une carte cliquable. Pas de numéro sur les cartes d'enfants (pas de classement).
- **Section** (app) : `surtitre` bleu facultatif au-dessus du titre Lexend.
- **Boutons, puces, champs** : pilules du site (principal bleu, secondaire contour bleu 2 px ; puce inactive blanche à filet `ligne`).
- **En-tête** blanc avec le logo Tcap’Club sur l'accueil, titre d'écran ailleurs ; **onglets** blancs, onglet actif sur pastille `secondaire` ; sur desktop, le cadre de téléphone repose sur le dégradé.

## 3. Logo et mascotte
- **Logo** (`Logo`) : celui de la couverture du deck, en haut à gauche (capybara bleu et noir + « Tcap’Club » en italique très gras, liseré blanc). Fichier `commun/assets/logo-tcapclub.png` (PNG transparent, 760 × 166), recomposé à partir des deux images de la diapo 1. Le texte alternatif porte le nom.
- Assets repris d'Educare dans `commun/assets/` : `logo-paulo.svg`, `logo-paulo-blanc.svg` (plus utilisés : le site affiche le logo Tcap’Club du deck, `logo-tcapclub.png`) et 15 poses du capybara en WebP (`mascotte/`). Le designer pourra les remplacer.
- Toujours décorative : `alt=""` et `aria-hidden`.
- Placements suggérés :

| Écran | Pose |
|---|---|
| Site : couverture (héros) | `accueil` |
| Site : cartes du concept | `encouragement`, `idee`, `reussite` |
| Site : cartes des zones | `dialogue`, `reussite`, `bienveillance`, `communaute` (une par zone) |
| Site : mission | `bienveillance` |
| Site : tarifs | `accueil` |
| App : accueil | `accueil` |
| App : achat de billets | `tablette` |
| App : confirmation de réservation | `reussite` |
| App : ateliers | `calendrier` |
| App : attraction, avant le défi | `encouragement` |
| App : badge gagné | `reussite` |
| App : moment en famille | `communaute` |
| App : fin de visite | `bienveillance` |

Les poses du capybara datent du projet harcèlement. Le designer dira s'il faut des poses propres au parc : capybara sur la tyrolienne, au micro, devant le miroir.

## 4. Règles indépendantes de la charte
- **Échelle de confiance** : *+*, *++* et *+++* (« Confiance + », « Confiance ++ », « Confiance +++ ») ont chacun un libellé, une icône (lucide : `Sprout`, `Footprints`, `Rocket`, à valider) et une couleur. Jamais la couleur seule. Les 4 zones aussi : libellé, icône (`Mic` s’exprimer, `Mountain` agir, `Heart` s’aimer, `Handshake` rejoindre) et couleur. « J’ai essayé » (sans cran) a l’icône `Sparkles`.
- **Qui on tutoie** : l'app parle au **parent**, qui tient le téléphone : vouvoiement partout (billets, réservations, compte, notifications, consignes). Seul Capy tutoie, et seulement quand il félicite **un enfant nommé** (célébration de badge « Bravo Lou », « Tu as osé ! »). Dès que le message vise plusieurs enfants ou toute la famille (moment en famille, fin de visite), Capy dit « vous ». Les textes communs à tous les enfants restent neutres (« à chacun son cran »). Les noms d'activités (« Construis ta cabane ») ne sont pas concernés.
- **Badges** : visuellement célébrés (plein écran, mascotte) mais sans hiérarchie entre niveaux. Un badge *+* n'est ni plus petit ni plus terne qu'un badge *+++*.
- **Contraste** AA minimum, **cibles tactiles** ≥ 44 px, focus visible.
- **App** : mobile 375 px. Sur desktop, l'app s'affiche dans un cadre de téléphone (docs/frontend.md §1).
- **Site** : responsive avec une bascule à 900 px (`md`).

## 5. À recevoir du designer
Éventuelle charte définitive (palette, typographies) pour remplacer la DA du deck, logo Tcap’Club en SVG, éventuelles nouvelles poses du capybara, illustrations et photos du parc, style des badges, icônes des niveaux.
