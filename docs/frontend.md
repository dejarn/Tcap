# Frontend : écrans, modèle et routes

Deux maquettes React sans back-end : le **site vitrine** (`site/`) et l'**application visiteur** (`app/`). Les données fictives sont partagées dans `commun/donnees/`. Ce qui est visuel renvoie à [design.md](design.md).

Le périmètre fonctionnel de l'app vient du Google Doc « Fonctionnalités Pauloland » (sections A à I, côté visiteur). Sa partie back-end n'est pas construite : tout est simulé côté front. Les espaces Admin et Employé sont *(hors démo)*.

## 1. Principes
- **Site** : desktop d'abord, responsive, lecture et conversion. Un seul appel à l'action principal par écran : « Réserver ».
- **App** : mobile d'abord (375 px). Sur desktop, elle s'affiche dans un **cadre de téléphone centré** pour la démo devant le jury. Barre d'onglets en bas.
- Une seule action principale par écran, la mascotte sur les écrans d'émotion (accueil, badge gagné, fin de visite).
- **Simulé, jamais branché** : connexion (Google / Apple / Facebook connectent la famille de démo), paiement (« Payer (démo) », aucun champ de carte), géolocalisation (autorisation demandée puis position fictive), temps d'attente « en direct » (variation aléatoire), notifications push (toasts), PDF (impression du navigateur).

## 2. Données fictives (`commun/donnees/`)
| Fichier | Contenu |
|---|---|
| `zones.ts` | les 2 zones (primaire, collège) : âges, description, rectangle sur le plan |
| `attractions.ts` | 6 attractions (docs/vision.md §3) : zone, description, défis par cran, restrictions (âge, taille), sensations, position sur le plan, attente de base, coupe-file, avis |
| `lieux.ts` | restaurants, boutiques, toilettes, secours, infirmerie, parking, accueil : catégorie et position |
| `spectacles.ts` | spectacles, animations et ateliers du jour (heures relatives à l'ouverture) |
| `restaurants.ts` | restaurants : menu, prix, allergènes, réservation de table, vente à emporter |
| `boutique.ts` | produits souvenirs |
| `tarifs.ts` | types de billets (adulte, enfant, moins de 4 ans, groupe, VIP coupe-file), conditions d'annulation, codes promo |
| `pass.ts` | formules du Paulo Pass (mensuel, annuel) et avantages |
| `famille.ts` | la famille de démo Guérin d'Orvault, voisine du parc (Aurélie, Lou 7 ans, Sacha 11 ans) et son historique fictif |
| `badges.ts` | catalogue des badges (un par attraction, « J'ai monté d'un cran », moment en famille) |
| `notifications.ts` | notifications fictives (fermeture, météo, promo, réservation, sécurité) |
| `infos.ts` | horaires, accès et transports, accessibilité, locations, FAQ |
| `dates.ts` | `ilYA`, `dans` : dates relatives |

## 3. Modèle (`commun/types.ts`)
Types principaux : `Niveau = 'plus' | 'plusplus' | 'plusplusplus'`, `ZoneId = 'primaire' | 'college'`, `Attraction`, `Lieu`, `Spectacle`, `Restaurant`, `Produit`, `TypeBillet`, `Membre`, `Billet`, `Commande`, `ArticlePanier`, `Reservation`, `DefiReleve`, `Badge`, `Notification`. Le fichier fait foi pour le détail des champs.

**État de l'app** (store, `localStorage` `tcap-v4`) : `connecte`, `utilisateur`, `famille`, `membreActif`, `preferences`, `moyensPaiement`, `billets[]`, `commandes[]`, `panier`, `abonnement`, `defis[]`, `badgesGagnes[]`, `reservations[]`, `favoris[]`, `notifications[]`, `jourJ`, `position`, `destination` (lieu guidé sur la carte).

Actions du reducer : `CONNEXION`, `DECONNEXION`, `MAJ_PROFIL`, `MAJ_PREFERENCES`, `AJOUTER_MEMBRE`, `RETIRER_MEMBRE`, `AJOUTER_MOYEN_PAIEMENT`, `AJOUTER_AU_PANIER`, `RETIRER_DU_PANIER`, `VIDER_PANIER`, `PAYER`, `ANNULER_BILLET`, `SOUSCRIRE_PASS`, `RESERVER`, `ANNULER_RESERVATION`, `RELEVER_DEFI` (attribue les badges), `CHOISIR_MEMBRE`, `BASCULER_FAVORI`, `POUSSER_NOTIFICATION`, `LIRE_NOTIFICATIONS`, `PASSER_JOUR_J`, `LOCALISER`, `REINITIALISER_DEMO`.

## 4. Site vitrine (`site/`)
Une **landing page** unique (`/`), desktop d'abord et responsive (bascule à 900 px). Elle présente la proposition ; la réservation se fait sur le site lui-même, page `/reserver` (voir plus bas). Sections, dans l'ordre (ancres de la navigation) :

| Ancre | Section | Contenu |
|---|---|---|
| `#haut` | Couverture (dégradé, diapo 1) | Titre serif « Agir ensemble, en confiance. », « Cap ou pas cap ? » manuscrit, promesse « apprendre à oser, s’affirmer et croire en soi », grand Paulo, CTA « Réserver une journée » et « Découvrir le concept » |
| `#concept` | Le concept | L'échelle de confiance (+, ++, +++) en trois cartes de la diapo 4 (« 01 » à « 03 », titre manuscrit, Paulo), pilules « pas de classement » |
| `#zones` | Les zones | Les 2 zones et leurs attractions, depuis `zones.ts` et `attractions.ts`, en deux cartes de la diapo 4 (la carte Collège en ciel) |
| `#defis` | Comment ça marche (cartes de la diapo 4) | Choisir son cran → oser → scanner → badge ; moments en famille |
| `#app` | L'app compagnon (dégradé) | Fonctions de l'app, aperçu de téléphone, lien vers l'app |
| — | Programme | Spectacles et ateliers du jour (`spectacles.ts`) |
| `#tarifs` | Tarifs et Paulo Pass | Billets (`tarifs.ts`), encart Paulo Pass (`pass.ts`), CTA « Réserver avec le Paulo Pass » (`/reserver?pass=annuel`) |
| `#mission` | Notre mission (dégradé ciel) | Pourquoi la confiance en soi, origine du projet (harcèlement scolaire en toile de fond, vocabulaire du CLAUDE.md), encart 3018 |
| `#infos` | Bon à savoir | Horaires, accès, accessibilité, FAQ (`infos.ts`) |
| — | Prêts à oser ? (dégradé ciel) | CTA « Réserver » et formulaire e-mail de démonstration (rien n'est envoyé) |

Pied de page (blanc) : logo du deck, « Cap ou pas cap ? », liens, boutons d'app fictifs, mention « Maquette : données fictives ». Tous les boutons « Réserver » mènent à `/reserver` (sur le site).

**Parcours de réservation `/reserver`** (`site/src/Reservation.tsx`, fond dégradé, récapitulatif collant à droite) : 1. date (28 prochains jours) ; 2. billets (`tarifs.ts`, groupe à partir de 10), option Paulo Pass mensuel ou annuel (-20 % sur les billets, prix du Pass ajouté), code promo (`PAULO10`, `FAMILLE`) ; 3. coordonnées (prénom, nom, e-mail, bouton « Remplir avec la famille de démo », rien n'est envoyé) ; 4. paiement : conditions d'annulation, bouton « Payer (démo) », aucun champ de carte. Confirmation : numéro de commande, billets avec QR fictif, PDF (impression du navigateur), encart « Découvrir l'app » pour le jour J. Le site et l'app ne partagent pas d'état (pas de back-end).
*(hors démo)* : groupes et écoles, espace presse, recrutement.

## 5. Application (`app/`)
Onglets du bas : **Accueil · Carte · J'ai osé ! · Programme · Plus**. « J'ai osé ! », au centre et mis en avant, ouvre le scan du QR code en sortie d'attraction : c'est l'action principale de la visite. Les billets sont dans les raccourcis de l'accueil et dans « Plus ». En-tête : cloche des notifications (pastille de non-lus) et profil.

| Section du doc | Route | Écran |
|---|---|---|
| — | `/` | Accueil : bonjour Aurélie, prochaine visite (compte à rebours) ou jour J (« À oser près de vous » une fois localisé, sinon attentes courtes ; raccourcis ; prochain spectacle ; badges récents), bouton de démo « Passer au jour de la visite » |
| A. Comptes | `/connexion`, `/inscription` | Formulaire simulé, « Continuer avec Google / Apple / Facebook » (texte, sans logo) |
| A | `/plus` | Menu de toutes les rubriques |
| A | `/compte/profil` | Informations personnelles modifiables, déconnexion |
| A | `/compte/preferences` | Notifications, centres d'intérêt, accessibilité |
| A | `/compte/famille` | Membres de la famille ou du groupe : ajout, retrait |
| A | `/compte/paiement` | Moyens de paiement fictifs, « Ajouter (démo) » **sans champ de carte** |
| A, B | `/compte/historique` | Visites passées et historique des achats |
| B. Billetterie | `/billets` | Mes billets (QR code fictif), billets cadeaux, CTA « Acheter » |
| B | `/billets/:id` | Détail, QR plein écran pour l'entrée, « Télécharger en PDF » (impression), annulation et remboursement selon les conditions |
| B | `/billets/acheter` | Date, types de billets (adulte, enfant, moins de 4 ans, groupe, VIP coupe-file), option « Offrir », code promo, encart Paulo Pass |
| B, H | `/panier`, `/paiement`, `/paiement/confirmation` | Panier commun (billets, repas, boutique, services), paiement fictif « Payer (démo) », confirmation avec Paulo |
| C. Découverte | `/parc` | Présentation, horaires, les 2 zones, services disponibles |
| C | `/attractions` | Liste filtrable (zone, cran, taille de l'enfant), filtres repliés derrière « Filtrer » |
| C, I | `/attractions/:id` | Visuels, description, restrictions, échelle de confiance et défis, attente, avis et notes, coupe-file (Pass), « J'ai osé ! » |
| — | `/oser` | Onglet « J'ai osé ! » : scan simulé du QR code ; l'attraction reconnue est celle vers laquelle la carte guide, sinon la plus proche, sinon la première. Repli « Pas de QR code ? Choisir l'attraction » |
| — | `/attractions/:id/oser` | Choix du membre, du cran ou moment en famille, badge gagné plein écran. Depuis la fiche ou la carte : scan simulé en dernier. Depuis `/oser` (`?origine=scan` ou `choix`) : attraction déjà identifiée, bouton « Valider le défi » |
| D. Carte | `/carte` | Plan interactif généré des données : zones, filtres par catégorie, recherche, « Me localiser » (autorisation simulée), itinéraire et durée à pied, « J'ai osé ! » sur la fiche d'une attraction |
| E. Files | `/attente` | Temps d'attente « en direct », tri, suggestions de peu d'attente, réservation de créneau ou coupe-file, toast « votre tour approche » |
| F. Programme | `/programme` | Spectacles, animations et ateliers du jour, favoris, réservation d'atelier (prioritaire avec le Pass) |
| F | `/programme/planning` | Planning personnalisé (favoris et réservations), suggestions selon les préférences, « Optimiser mon parcours » |
| G. Notifications | `/notifications` | Centre de notifications ; les push sont simulés par des toasts |
| H. Restauration | `/restaurants`, `/restaurants/:id` | Liste, menu, prix, allergènes, réserver une table, commander à emporter |
| H. Boutiques | `/boutique` | Produits souvenirs, ajout au panier |
| I. Services | `/services` | Parking (réservation), accès et transports, location poussette / fauteuil, accessibilité, objets perdus, réclamation, contact (chat simulé), FAQ |
| — | `/badges` | Collection par membre, badges grisés à découvrir, sans total comparé |
| — | `/pass` | Paulo Pass : avantages, formules, souscription en un écran ; abonné : carte de membre, avantages actifs |
| — | `/visite/fin` | Récap par enfant : défis, crans et badges, mot de Paulo, CTA « Revenir avec le Paulo Pass » |
| *(hors démo)* | Espaces Admin et Employé, contrôle des billets à l'entrée côté personnel | |

La démo s'ouvre connectée sur la famille Guérin. « Se déconnecter » mène à `/connexion`.

## 6. Scénario de démo cliquable
État de départ : famille Guérin connectée, sans billet ni abonnement. **Réinitialiser la démo** (`/plus`) remet cet état.

1. **Site** : héros → section « Notre mission » → « Tarifs et Paulo Pass » → « Réserver » (`/reserver`) : une date dans 7 jours, 1 adulte et 2 enfants, Paulo Pass annuel (la remise s'applique), code `PAULO10`, « Remplir avec la famille de démo », « Payer (démo) ».
2. Confirmation sur le site : billets avec QR, PDF, puis « Découvrir l'app (démo) ».
3. **App** : le site et l'app ne partagent pas d'état, on refait un achat rapide dans l'app (`/billets/acheter` → panier → paiement fictif) pour retrouver les billets dans `/billets`.
4. Réserver l'atelier « Petits comédiens » en accès prioritaire (`/programme`).
5. **Jour J** (bouton de démo sur l'accueil) : `/carte`, « Me localiser », itinéraire vers Le Pont qui tangue.
6. Onglet « J'ai osé ! » → « Scanner (démo) » : Le Pont qui tangue est reconnu → Lou → *Confiance +* → « Valider le défi » → badge « Premier pas sur le pont ».
7. Choisir Sacha → La Grande Scène → *Confiance ++* → badge. `/attente` : coupe-file pour la Tyrolienne → toast « votre tour approche ».
8. La Rivière à radeaux → moment en famille → badge famille. Commander un repas à emporter (`/restaurants`).
9. `/visite/fin` : récapitulatif, puis `/badges`.

## 7. Composants
`CadreTelephone`, `BarreOnglets`, `EnTete`, `Ecran`, `Mascotte`, `NiveauBadge` (libellé et icône), `ZoneBadge`, `CarteAttraction`, `PlanParc`, `BadgeGagne` (plein écran), `EncartPass`, `QrFictif` (partagé, `commun/composants/`), `Bouton` (table `STYLES_BOUTON`), `Modale`, `Toast`, `Champ`, `Interrupteur`, `Compteur`, `Carte`, `Surtitre`, `Autocollant`, `Bandeau` (docs/design.md §2.3).
