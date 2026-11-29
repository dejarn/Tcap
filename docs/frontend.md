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
| `zones.ts` | les 4 zones (s’exprimer, agir, s’aimer, rejoindre) : nom, badge, description, rectangle sur le plan ; `MESSAGE_CRANS` |
| `attractions.ts` | les 10 ateliers du deck (docs/vision.md §3) : zone, description, défis par cran ou moment d’équipe, restrictions au-delà de la cible 6-10 ans (âge, taille), sensations, position sur le plan, attente de base, avis |
| `lieux.ts` | restaurants, boutiques, toilettes, secours, infirmerie, parking, accueil : catégorie et position |
| `spectacles.ts` | spectacles, animations et ateliers du jour (heures relatives à l'ouverture) |
| `restaurants.ts` | restaurants : menu, prix, allergènes, réservation de table, vente à emporter |
| `boutique.ts` | produits souvenirs |
| `tarifs.ts` | entrée famille à la journée (enfant 15 €, parent 7 €), offres spéciales (anniversaire, classe : formules, min/max, créneaux), conditions d'annulation, codes promo (`CAPY10`, `FAMILLE`) |
| `famille.ts` | la famille de démo Guérin d'Orvault, voisine du parc (Aurélie, Lou 7 ans, Sacha 9 ans) et son historique fictif |
| `badges.ts` | les 4 badges, un par zone (Grande Voix, Pas Cap ? Si !, Bien dans mes Pattes, Équipage) |
| `notifications.ts` | notifications fictives (fermeture, météo, promo, réservation, sécurité) |
| `infos.ts` | horaires, accès et transports, accessibilité, locations, FAQ |
| `dates.ts` | `ilYA`, `dans` : dates relatives |

## 3. Modèle (`commun/types.ts`)
Types principaux : `Niveau = 'plus' | 'plusplus' | 'plusplusplus'`, `ZoneId = 'exprimer' | 'agir' | 'aimer' | 'rejoindre'`, `Releve = Niveau | 'famille' | 'essai'`, `Attraction`, `Lieu`, `Spectacle`, `Restaurant`, `Produit`, `TypeBillet` (`'enfant' | 'parent'`), `OffreSpeciale`, `Membre`, `Billet`, `Commande`, `ArticlePanier`, `Reservation`, `DefiReleve`, `Badge`, `Notification`. Le fichier fait foi pour le détail des champs.

**État de l'app** (store, `localStorage` `tcap-v6`) : `connecte`, `utilisateur`, `famille`, `membreActif`, `preferences`, `moyensPaiement`, `billets[]`, `commandes[]`, `panier`, `defis[]`, `badgesGagnes[]`, `reservations[]`, `favoris[]`, `notifications[]`, `jourJ`, `position`, `destination` (lieu guidé sur la carte).

Actions du reducer : `CONNEXION`, `DECONNEXION`, `MAJ_PROFIL`, `MAJ_PREFERENCES`, `AJOUTER_MEMBRE`, `RETIRER_MEMBRE`, `AJOUTER_MOYEN_PAIEMENT`, `AJOUTER_AU_PANIER`, `RETIRER_DU_PANIER`, `VIDER_PANIER`, `PAYER`, `ANNULER_BILLET`, `RESERVER`, `ANNULER_RESERVATION`, `RELEVER_DEFI` (attribue le badge de la zone dès le premier essai), `CHOISIR_MEMBRE`, `BASCULER_FAVORI`, `POUSSER_NOTIFICATION`, `LIRE_NOTIFICATIONS`, `PASSER_JOUR_J`, `LOCALISER`, `REINITIALISER_DEMO`.

## 4. Site vitrine (`site/`)
Une **landing page** unique (`/`), desktop d'abord et responsive (bascule à 900 px). Elle présente la proposition ; la réservation se fait sur le site lui-même, page `/reserver` (voir plus bas). Sections, dans l'ordre (ancres de la navigation) :

| Ancre | Section | Contenu |
|---|---|---|
| `#haut` | Couverture (dégradé, diapo 1) | Titre serif « Agir ensemble, en confiance. », « Cap ou pas cap ? » manuscrit, promesse « apprendre à oser, s’affirmer et croire en soi », grand Capy, CTA « Réserver une journée » et « Découvrir le concept » |
| `#concept` | Le concept | L'échelle de confiance (+, ++, +++) en trois cartes de la diapo 4 (« 01 » à « 03 », titre manuscrit, Capy), « essayer à sa façon compte aussi », pilules « pas de classement » |
| `#zones` | Les zones | « 4 zones · 10 ateliers · 4 badges » : une carte de la diapo 4 par zone (étiquette = badge), ses ateliers, depuis `zones.ts`, `badges.ts` et `attractions.ts` |
| `#defis` | Comment ça marche (cartes de la diapo 4) | Choisir son cran → oser → scanner → badge ; les parents encouragent |
| `#app` | L'app compagnon (dégradé) | Fonctions de l'app, aperçu de téléphone, lien vers l'app |
| — | Programme | Spectacles et ateliers du jour (`spectacles.ts`) |
| `#tarifs` | Tarifs | Trois cartes (« Nos trois entrées » du deck) : entrée famille (15 € par enfant, 7 € par parent), anniversaire (dès 28 €, `/reserver?offre=anniversaire`), classes et centres de loisirs (dès 10 €, `/reserver?offre=classe`) |
| `#mission` | Notre mission (dégradé ciel) | Pourquoi la confiance en soi, origine du projet (harcèlement scolaire en toile de fond, vocabulaire du CLAUDE.md), sans numéro d’aide |
| `#infos` | Bon à savoir | Horaires, accès, accessibilité, FAQ (`infos.ts`) |
| — | Prêts à oser ? (dégradé ciel) | CTA « Réserver » et formulaire e-mail de démonstration (rien n'est envoyé) |

Pied de page (blanc) : logo du deck, « Cap ou pas cap ? », liens, boutons d'app fictifs, mention « Maquette : données fictives ». Tous les boutons « Réserver » mènent à `/reserver` (sur le site).

**Parcours de réservation `/reserver`** (`site/src/Reservation.tsx`, fond dégradé, récapitulatif collant à droite). En tête, le choix « Une journée / Un anniversaire / Une classe ou un centre de loisirs » (`?offre=anniversaire|classe` le présélectionne). 1. date (28 prochains jours) ; 2. journée : nombre d'entrées enfant et parent (au moins un enfant) et code promo ; offre spéciale : formule, nombre de participants (min/max de `tarifs.ts`), heure d'arrivée ; 3. coordonnées (prénom, nom, e-mail, plus le prénom de l'enfant fêté ou l'établissement ; bouton « Remplir avec la famille de démo », rien n'est envoyé) ; 4. journée et anniversaire : conditions d'annulation, « Payer (démo) », aucun champ de carte ; classe : « Envoyer la demande (démo) », devis promis sous 48 h. Confirmation : numéro de commande, billets avec QR fictif (un billet de groupe pour l'anniversaire), PDF (impression du navigateur), encart « Découvrir l'app ». Le site et l'app ne partagent pas d'état (pas de back-end).
*(hors démo)* : espace presse, recrutement.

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
| B | `/billets/acheter` | Date, entrées enfant et parent (une par enfant et par parent de la famille par défaut), option « Offrir » ; le code promo est au panier |
| B, H | `/panier`, `/paiement`, `/paiement/confirmation` | Panier commun (billets, repas, boutique, services), paiement fictif « Payer (démo) », confirmation avec Capy |
| C. Découverte | `/parc` | Présentation, horaires, les 4 zones et leur badge, l'échelle de confiance, services disponibles |
| C | `/attractions` | Liste filtrable (zone, cran, taille de l'enfant), filtres repliés derrière « Filtrer » |
| C, I | `/attractions/:id` | Visuels, description, restrictions, échelle de confiance et défis, attente, rappel « chaque cran vaut autant, essayer c'est déjà gagné », avis et notes, « J'ai osé ! » |
| — | `/oser` | Onglet « J'ai osé ! » : scan simulé du QR code ; l'attraction reconnue est celle vers laquelle la carte guide, sinon la plus proche, sinon la première. Repli « Pas de QR code ? Choisir l'attraction » |
| — | `/attractions/:id/oser` | Choix de l'enfant (les parents ne relèvent pas de défis), du cran, de « J'ai essayé, à ma façon » (sans cran) ou moment d’équipe, badge de la zone en plein écran. Depuis la fiche ou la carte : scan simulé en dernier. Depuis `/oser` (`?origine=scan` ou `choix`) : attraction déjà identifiée, bouton « Valider le défi » |
| D. Carte | `/carte` | Plan interactif généré des données : zones, filtres par catégorie, recherche, « Me localiser » (autorisation simulée), itinéraire et durée à pied, « J'ai osé ! » sur la fiche d'une attraction |
| E. Files | `/attente` | Temps d'attente « en direct », tri, suggestions de peu d'attente, réservation de créneau, toast « votre tour approche » |
| F. Programme | `/programme` | Spectacles, animations et ateliers du jour, favoris, réservation d'atelier |
| F | `/programme/planning` | Planning personnalisé (favoris et réservations), suggestions selon les préférences, « Optimiser mon parcours » |
| G. Notifications | `/notifications` | Centre de notifications ; les push sont simulés par des toasts |
| H. Restauration | `/restaurants`, `/restaurants/:id` | Liste, menu, prix, allergènes, réserver une table, commander à emporter |
| H. Boutiques | `/boutique` | Produits souvenirs, ajout au panier |
| I. Services | `/services` | Parking (réservation), accès et transports, location poussette / fauteuil, accessibilité, objets perdus, réclamation, contact (chat simulé), FAQ |
| — | `/badges` | Les 4 badges par membre, avec leur zone, grisés à découvrir, sans total comparé |
| — | `/visite/fin` | Récap par enfant : ateliers osés (sans les crans, pour ne pas comparer) et badges, mot de Capy, CTA « Prévoir la prochaine visite » |
| *(hors démo)* | Espaces Admin et Employé, contrôle des billets à l'entrée côté personnel | |

La démo s'ouvre connectée sur la famille Guérin. « Se déconnecter » mène à `/connexion`.

## 6. Scénario de démo cliquable
État de départ : famille Guérin connectée, sans billet. **Réinitialiser la démo** (`/plus`) remet cet état.

1. **Site** : héros → « Les zones » → « Tarifs » → « Réserver » (`/reserver`) : une date dans 7 jours, 2 entrées enfant et 1 entrée parent, code `CAPY10`, « Remplir avec la famille de démo », « Payer (démo) ». Montrer aussi « Un anniversaire » (formule, 6 enfants, heure d'arrivée).
2. Confirmation sur le site : billets avec QR, PDF, puis « Découvrir l'app (démo) ».
3. **App** : le site et l'app ne partagent pas d'état, on refait un achat rapide dans l'app (`/billets/acheter` → panier → paiement fictif) pour retrouver les billets dans `/billets`.
4. Réserver l'atelier « Petits comédiens » (`/programme`).
5. **Jour J** (bouton de démo sur l'accueil) : `/carte`, « Me localiser », itinéraire vers La Scène du Capybara.
6. Onglet « J'ai osé ! » → « Scanner (démo) » : La Scène du Capybara est reconnue → Lou → *Confiance +* → « Valider le défi » → badge « Grande Voix ».
7. Choisir Sacha → Le Miroir Magique → « J'ai essayé, à ma façon » → badge « Bien dans mes Pattes ». `/attente` : créneau pour le Défi de la Tyrolienne → toast « votre tour approche ».
8. Construire ensemble → moment d’équipe → badge « Équipage » pour Lou et Sacha. Commander un repas à emporter (`/restaurants`).
9. `/visite/fin` : récapitulatif, puis `/badges`.

## 7. Composants
`CadreTelephone`, `BarreOnglets`, `EnTete`, `Ecran`, `Mascotte`, `NiveauBadge` (libellé et icône), `ZoneBadge`, `CarteAttraction`, `PlanParc`, `BadgeGagne` (plein écran), `QrFictif` (partagé, `commun/composants/`), `Bouton` (table `STYLES_BOUTON`), `Modale`, `Toast`, `Champ`, `Interrupteur`, `Compteur`, `Carte`, `Surtitre`, `Autocollant`, `Bandeau` (docs/design.md §2.3).
