# Design UI : Paulo-Land

> **Charte en attente du retour du designer.** Ce document fixe ce qui est déjà décidé (marque, mascotte, accessibilité) et la façon de brancher la charte quand elle arrivera. Ne pas inventer de palette ni de typographie définitive en attendant.

## 1. Ce qui est décidé
- **Marque** : Paulo. Le nom du parc, « Paulo-Land », reste à confirmer.
- **Mascotte** : Paulo le capybara. Il est calme, bienveillant et à l'aise partout : il encourage, il ne se moque jamais.
- **Ton** : festif et chaleureux, plus ludique que l'ancien Paulo (Educare). On reste lisible et rassurant pour les parents.
- **Nouvelle charte** : pas de reprise de la charte bleue d'Educare (`../Educare/docs/design.md`).

## 2. Jetons provisoires
- Tout passe par `commun/theme.ts`, importé dans les deux `tailwind.config` : couleurs (`primaire`, `secondaire`, `fond`, `texte`, `ligne`, `succes`, puis `niveau.plus`, `niveau.plusplus`, `niveau.plusplusplus`, `zone.primaire`, `zone.college`, `zone.lycee`), polices (`titre`, `texte`), rayons, ombres.
- En attendant le designer : une palette neutre et sobre (gris chauds et un seul accent) et une police système. Le but est que la maquette fonctionne, pas qu'elle soit belle.
- **Interdit dans les composants** : valeurs hexadécimales, `font-family` ou tailles arbitraires (`text-[13px]`) en dur. Quand la charte arrive, on ne modifie que `theme.ts` et les assets.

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
Palette, typographies (titres et texte), logo Paulo-Land, éventuelles nouvelles poses du capybara, illustrations du parc, style des badges, icônes des niveaux.
