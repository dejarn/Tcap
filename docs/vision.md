# Vision produit : Tcap’Club

> Contenu aligné sur le pitch deck actuel (docs/pitch.md, décisions du §10).

## 1. En une phrase
**Tcap’Club est le parc ludo-éducatif pour apprendre à oser, s’affirmer et croire en soi : 4 zones, 10 ateliers à vivre à son cran, 4 badges qui se gagnent en essayant, avec Capy le capybara.** Les enfants repartent avec des souvenirs, des badges de courage et l'envie d'oser à nouveau.

## 2. Pourquoi
- Beaucoup d'enfants manquent de confiance en eux : ils n'osent pas lever la main, essayer une activité ou dire non (« Sans confiance, on n’ose pas »).
- **Origine du projet (toile de fond)** : l'équipe vient de Paulo, un outil de suivi du harcèlement scolaire. Un élève ciblé perd souvent confiance en lui. Tcap’Club prend le sujet en amont et par le plaisir : on renforce la confiance des enfants de 6 à 10 ans, sans les stigmatiser.
- Les parcs existants misent sur les sensations fortes. Tcap’Club mise sur le **défi choisi** : chacun décide jusqu'où il va, et chaque pas compte.

## 3. Le parc
- **Lieu** : parc couvert, local pilote à Orvault Forum (Nantes), 1 900 m² dont 1 490 m² d'activité (docs/pitch.md §7).
- **Public** : les **enfants de 6 à 10 ans**, venus en famille, en anniversaire ou avec leur classe ou centre de loisirs. Les parents ne sont pas la cible : ils achètent, accompagnent et encouragent.
- **Organisation** : 4 zones, une par façon d'oser, chacune avec son badge. Les zones sont ouvertes à tous les âges ; chaque atelier porte ses éventuelles restrictions (âge, taille).

| Zone | Badge | Ateliers |
|---|---|---|
| Oser s’exprimer | Grande Voix | La Scène du Capybara, Le Studio Radio |
| Oser agir | Pas Cap ? Si ! | Le Mur des Audacieux, Le Parcours dans le noir, Le Défi de la Tyrolienne |
| Oser s’aimer | Bien dans mes Pattes | L’Atelier Super-Pouvoirs, Le Miroir Magique, Le Bocal des Fiertés |
| Oser rejoindre | Équipage | L’Escape game coopératif (en équipe), Construire ensemble (en équipe) |

Les défis de chaque atelier, cran par cran, sont dans `commun/donnees/attractions.ts`.

## 4. Ce qui travaille la confiance pendant la visite
1. **Niveaux par atelier** : chaque atelier propose une **échelle de confiance** à trois crans : *+*, *++* et *+++*. L'enfant choisit son niveau, rien n'est imposé, et il peut revenir monter d'un cran.
2. **Pas de malaise d'échec** : on peut aussi valider « J’ai essayé, à ma façon », sans cran. Le badge est le même. Les crans ne s'affichent jamais côte à côte entre enfants : la fin de visite liste ce que chacun a osé, sans les crans.
3. **Badges de courage** : 4 badges, un par zone, gagné dès le premier essai d'un atelier de la zone, quel que soit le cran. Pas de classement.
4. **Moments d’équipe** : l'Escape game coopératif et Construire ensemble se vivent entre enfants, pour qu'ils voient que tout le monde a le trac et que l'on s'encourage. Les parents encouragent sans mettre la pression.
5. **Capy le capybara** : il accueille, encourage avant un défi et fête chaque badge. Calme olympien, bien dans sa peau : c'est le modèle à suivre.

## 5. Modèle économique (hypothèses du pitch deck)
| Source de revenus | Hypothèse de maquette |
|---|---|
| Entrée famille (journée) | **15 € par enfant**, **7 € par parent** accompagnateur |
| Anniversaires | Dès 28 € par enfant (Anniversaire Capy 28 €, Grand Cap 35 €), 6 à 15 enfants, réservable en ligne |
| Classes et centres de loisirs | 10 à 45 € par élève (visite libre, demi-journée animée, journée complète), sur demande de devis |
| Snack et boutique | Vente sur place (≈ 1,2 € par entrée dans le business plan) |

Pas d'abonnement premium : le Paulo Pass est abandonné. Chiffres du business plan : docs/pitch.md §6.

## 6. Livrables pour le jury
1. **Site vitrine** (`site/`) : il donne envie et explique le concept, les zones et les tarifs envisagés. Le parc n'étant pas encore ouvert, on n'y réserve pas : une carte « Se tenir informé » en haut de page recueille l'e-mail et les centres d'intérêt (journée, anniversaire, classe), ce qui mesure l'intérêt des familles (formulaire simulé).
2. **Application** (`app/`) : billetterie, compagnon de visite (plan, niveaux, badges, moments d’équipe, files d'attente, programme).

## 7. Scénario de démo (résumé)
La famille fictive **Guérin**, qui habite Orvault à quelques minutes du parc : Aurélie (parent), Lou (7 ans) et Sacha (9 ans). Les étapes cliquables sont détaillées dans docs/frontend.md §6.
1. **Découvrir** : sur le site, Aurélie découvre Tcap’Club, les 4 zones et les tarifs, et laisse son e-mail pour être prévenue de l'ouverture (elle coche « Un anniversaire » pour Lou).
2. **Réserver** : dans l'app, elle achète trois entrées à la journée.
3. **Vivre la visite** : le jour J, Lou ose la Scène du Capybara en *+* et gagne le badge Grande Voix. Sacha essaie le Miroir Magique « à sa façon » et gagne Bien dans mes Pattes. Lou et Sacha construisent la cabane ensemble et gagnent Équipage.
4. **Repartir** : l'écran de fin de visite récapitule ce que chacun a osé, avec un mot de Capy et l'envie de revenir.

## 8. Questions ouvertes
- Source des chiffres du deck (500 000, « 8 sur 10 ») avant de les afficher sur le site.
- Faisabilité ERP loisirs du local d'Orvault Forum.
- Validation d'un défi sur place : QR code à la sortie de l'atelier, scanné par l'animateur ou par la famille (hypothèse de la maquette : la famille scanne le QR code).
