# Vision produit : Paulo-Land

## 1. En une phrase
**Paulo-Land est un parc d'attraction familial où chaque attraction est un défi à oser, à son niveau, avec Paulo le capybara.** Les enfants repartent avec des souvenirs, des badges de courage et l'envie d'oser à nouveau.

## 2. Pourquoi
- Beaucoup d'enfants manquent de confiance en eux : ils n'osent pas lever la main, essayer une activité ou dire non.
- **Origine du projet (toile de fond)** : l'équipe vient de Paulo, un outil de suivi du harcèlement scolaire. Un élève ciblé perd souvent confiance en lui. Paulo-Land prend le sujet en amont et par le plaisir : on renforce la confiance de tous les enfants, en famille, sans les stigmatiser.
- Les parcs existants misent sur les sensations fortes. Paulo-Land mise sur le **défi choisi** : chacun décide jusqu'où il va, et chaque pas compte.

## 3. Le parc
- **Public** : les familles, avec des enfants de 4 à 18 ans (les moins de 6 ans accompagnés en zone primaire).
- **Organisation** : trois zones par âge, chacune avec ses attractions, un restaurant et des services.

| Zone | Âges | Attractions (noms provisoires) |
|---|---|---|
| Primaire | 4 à 10 ans | Le Pont qui tangue, Le Tunnel des bruits, La Rivière à radeaux (moment en famille) |
| Collège | 11 à 14 ans | La Grande Scène, Le Mur des grimpeurs, La Tyrolienne de Paulo |
| Lycée | 15 à 18 ans | Le Grand Oral, La Tour de la chute, L'Escape game du phare |

- **Défis par attraction** (+ / ++ / +++) :

| Attraction | Le défi | + | ++ | +++ |
|---|---|---|---|---|
| Le Pont qui tangue | Traverser un pont suspendu | Avec la main courante | Sans la main courante | Sur le pont mobile, guidé par la voix d'un parent |
| Le Tunnel des bruits | Avancer dans le noir et les sons | Tunnel éclairé | Tunnel sombre | Seul, sans lampe |
| La Rivière à radeaux | Construire et piloter un radeau en famille | Moment en famille (voir §4) | | |
| La Grande Scène | Prendre la parole devant un public | Dire son prénom au micro | Raconter une blague | Chanter un couplet |
| Le Mur des grimpeurs | Escalader | 2 m | 4 m | Voie surplombante |
| La Tyrolienne de Paulo | Se lancer dans le vide | Petite tyrolienne | Grande tyrolienne | Départ en arrière |
| Le Grand Oral | Improviser devant un jury bienveillant | Présenter un objet | Défendre une idée 1 minute | Débat improvisé |
| La Tour de la chute | Lâcher prise en hauteur | 8 m | 15 m | 25 m, dos au vide |
| L'Escape game du phare | Mener une équipe | Avec indices | Indices limités | Sans indice, chef d'équipe |

## 4. Ce qui travaille la confiance pendant la visite
1. **Niveaux par attraction** : chaque attraction propose une **échelle de confiance** à trois crans : *+*, *++* et *+++*. L'enfant choisit son niveau, rien n'est imposé, et il peut revenir monter d'un cran.
2. **Badges de courage** : chaque défi relevé, quel que soit le niveau, donne un badge dans l'app. Un badge « J'ai monté d'un cran » récompense le passage au niveau supérieur. Pas de classement.
3. **Moments en famille** : des défis à faire ensemble (le parent ose aussi), pour que l'enfant voie que tout le monde a le trac et que l'on s'encourage.
4. **Paulo le capybara** : il accueille, encourage avant un défi et fête chaque badge. Le capybara est calme et à l'aise avec tout le monde, c'est le modèle à suivre.

## 5. Modèle économique (hypothèses à valider)
| Source de revenus | Hypothèse de maquette |
|---|---|
| Billet journée | Adulte 32 €, enfant (4-14 ans) 26 €, moins de 4 ans gratuit |
| **Paulo Pass** (abonnement premium) | 9,90 €/mois ou 89 €/an par famille |
| Ateliers encadrés (comédiens, coachs) | Inclus dans le billet, sur réservation de créneau |
| Boutique (peluches capybara, carnets de défis) | Vente sur place |
| Restauration | Vente sur place |

**Paulo Pass : ce que l'abonné obtient**
- **Fast pass** : des passages coupe-file réservables dans l'app.
- **Promotions** : réductions à la boutique et sur les billets (amis, visites suivantes).
- **Accès prioritaire aux ateliers** : réservation de créneaux avant tout le monde.

## 6. Livrables pour le jury
1. **Site vitrine** (`site/`) : il donne envie et explique le concept, les tarifs et le Paulo Pass, puis renvoie vers l'app pour réserver.
2. **Application** (`app/`) : billetterie, compagnon de visite (plan, niveaux, badges, moments en famille, fast pass) et souscription au Paulo Pass.

## 7. Scénario de démo (résumé)
La famille fictive **Moreau** : Camille (parent), Lou (7 ans) et Sacha (11 ans). Les étapes cliquables sont détaillées dans docs/frontend.md §6.
1. **Découvrir** : sur le site, Camille découvre Paulo-Land, lit la mission et compare les tarifs.
2. **Réserver** : dans l'app, Camille achète les billets de la famille, souscrit au Paulo Pass (réduction immédiate sur les billets) et réserve un créneau d'atelier en priorité.
3. **Vivre la visite** : le jour J, Lou traverse le Pont qui tangue en *+* et gagne son premier badge. Sacha monte en *++* sur la Grande Scène. La famille réserve un coupe-file pour la Tyrolienne et relève un moment en famille sur la Rivière à radeaux.
4. **Repartir** : l'écran de fin de visite récapitule les badges de chacun, avec un mot de Paulo et l'envie de revenir.

## 8. Questions ouvertes
- Bornes d'âge exactes des zones : §3.
- Nom définitif : « Paulo-Land » ou autre déclinaison de la marque Paulo.
- Tranche d'âge exacte, lieu et capacité du parc.
- Charte graphique : en attente du designer (docs/design.md).
- Validation d'un défi sur place : QR code à la sortie de l'attraction, scanné par l'animateur ou par la famille (hypothèse de la maquette : la famille scanne le QR code).
