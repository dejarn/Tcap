# Design UI : Tcap

> **Direction artistique provisoire** : on reprend la DA de la maquette de référence [docs/da/capi.html](da/capi.html) (couleurs, typographie, formes), en attendant la charte définitive du designer. On n'en reprend **ni le nom, ni les textes, ni les photos** : la marque reste Paulo et la mascotte le capybara.

## 1. Ce qui est décidé
- **Marque** : Paulo. Le parc s’appelle « Tcap ».
- **Mascotte** : Paulo le capybara. Il est calme, bienveillant et à l'aise partout : il encourage, il ne se moque jamais.
- **Ton** : festif et chaleureux, plus ludique que l'ancien Paulo (Educare). On reste lisible et rassurant pour les parents.
- **Nouvelle charte** : pas de reprise de la charte bleue d'Educare (`../Educare/docs/design.md`).

## 2. Direction artistique provisoire (d'après capi.html)
Tous les jetons sont dans `commun/theme.ts`, importé dans les `tailwind.config`. **Interdit dans les composants** : valeurs hexadécimales, `font-family` ou tailles arbitraires (`text-[13px]`) en dur. Quand la charte définitive arrive, on ne modifie que `theme.ts` et les assets.

### 2.1 Couleurs
| Jeton | Valeur | Usage |
|---|---|---|
| `texte` (encre) | `#17254B` | Texte, contours des cartes, cadre du téléphone |
| `texte.doux` | `#4A5577` | Texte secondaire |
| `primaire` (bleu) | `#263ED8`, clair `#DCE1FF` | Boutons, liens, onglet actif, bandeau slogan |
| `secondaire` (jaune soleil) | `#FFE179`, clair `#FFF3C4` | Héros d'accueil, encarts (Paulo Pass), écrans d'émotion |
| `accent` (orange) | `#FF7849`, clair `#FFC9B4` | Autocollants, position « vous » sur le plan. **Texte en encre dessus, jamais en blanc** (contraste) |
| `fond` (crème) | `#FFF9ED` | Fond des écrans |
| `surface` | `#FFFFFF` | Cartes |
| `ligne` / `contour` | `#D5D3CF` / encre | Séparateurs légers / contours des cartes, champs et boutons secondaires |
| `niveau.*`, `zone.*` | voir `theme.ts` | Échelle de confiance et zones, toujours avec libellé et icône (§4) |

### 2.2 Typographie
- Arial / Helvetica partout. Titres en **Arial Black**, très gras (`font-black`) et serrés (`tracking-tight`, `tracking-tighter` pour le héros).
- **Surtitre** (composant `Surtitre`) : petites capitales espacées (`uppercase tracking-widest font-black`, 12 px).

### 2.3 Formes et motifs
- **Boutons** : pilules (`rounded-bouton` = 9999 px), texte très gras. Principal : fond bleu, texte blanc. Secondaire : fond blanc, contour encre.
- **Cartes** : blanches, coins de 20 px (`rounded-carte`), **contour encre de 1 px** au lieu d'une ombre (`shadow-carte`). Tuiles et vignettes : `rounded-petit` (12 px).
- **Puces et champs** : pilules à contour encre.
- **Autocollant** (composant `Autocollant`) : disque orange penché, cerclé d'encre (3 px), texte en capitales. Sur les écrans de célébration (badge gagné, confirmation).
- **Bandeau** (composant `Bandeau`) : bande bleue, slogan en capitales séparé par ✳ (« Oser ✳ Grandir ✳ Ensemble »).
- **Héros** : bloc jaune pleine largeur, surtitre, grand titre terminé par un point bleu, mascotte.
- Pas d'ombre portée, sauf le cadre du téléphone de démo.

## 3. Logo et mascotte (provisoires)
- Assets repris d'Educare dans `commun/assets/` : `logo-paulo.svg`, `logo-paulo-blanc.svg` et 15 poses du capybara en WebP (`mascotte/`). Le designer pourra les remplacer.
- Toujours décorative : `alt=""` et `aria-hidden`.
- Placements suggérés :

| Écran | Pose |
|---|---|
| Site : hero de l'accueil | `accueil` |
| Site : mission | `bienveillance` |
| Site : tarifs et Paulo Pass | `reussite` |
| App : accueil | `accueil` |
| App : achat de billets | `tablette` |
| App : confirmation de réservation | `reussite` |
| App : ateliers | `calendrier` |
| App : attraction, avant le défi | `encouragement` |
| App : badge gagné | `reussite` |
| App : moment en famille | `communaute` |
| App : fin de visite | `bienveillance` |
| App : Paulo Pass | `idee` |

Les poses du capybara datent du projet harcèlement. Le designer dira s'il faut des poses propres au parc : capybara sur la tyrolienne, au micro, sur un radeau.

## 4. Règles indépendantes de la charte
- **Échelle de confiance** : *+*, *++* et *+++* (« Confiance + », « Confiance ++ », « Confiance +++ ») ont chacun un libellé, une icône (lucide : `Sprout`, `Footprints`, `Rocket`, à valider) et une couleur. Jamais la couleur seule. Les zones (*primaire*, *collège*, *lycée*) aussi : libellé, icône (`Backpack`, `BookOpen`, `GraduationCap`) et couleur.
- **Badges** : visuellement célébrés (plein écran, mascotte) mais sans hiérarchie entre niveaux. Un badge *+* n'est ni plus petit ni plus terne qu'un badge *+++*.
- **Contraste** AA minimum, **cibles tactiles** ≥ 44 px, focus visible.
- **App** : mobile 375 px. Sur desktop, l'app s'affiche dans un cadre de téléphone (docs/frontend.md §1).
- **Site** : responsive avec une bascule à 900 px (`md`).

## 5. À recevoir du designer
Charte définitive (palette, typographies) pour remplacer la DA provisoire, logo Tcap, éventuelles nouvelles poses du capybara, illustrations et photos du parc, style des badges, icônes des niveaux.
