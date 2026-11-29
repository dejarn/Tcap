# Tcap’Club : parc d'attraction de la confiance en soi (Startup Weekend)

Tcap’Club est un **parc ludo-éducatif couvert pour les enfants de 6 à 10 ans** (les parents accompagnent et encouragent, ils ne sont pas la cible) : 4 zones (oser s’exprimer, agir, s’aimer, rejoindre), 10 ateliers où chaque défi se vit à son cran, 4 badges qui se gagnent en essayant. La mascotte est **Capy le capybara** ; « Paulo » est le nom du projet d'origine.
Pour le jury, on livre deux maquettes **front uniquement, sans back-end, avec des données 100 % fictives** :
- `site/` : le **site vitrine**, une landing page de pré-lancement qui présente la proposition. Le parc n'est pas encore ouvert : **pas de réservation sur le site**, mais une carte « Se tenir informé » (e-mail + centres d'intérêt, envoyés à un Google Form, voir Règles) en haut de page ;
- `app/` : l'**application mobile visiteur** maquette (compte, billetterie, carte, files d'attente, programme, restauration, services, compagnon de visite avec défis et badges). Les espaces Admin et Employé sont *(hors démo)*.

**Liste des fonctionnalités** : le Google Doc « Fonctionnalités Pauloland » (https://docs.google.com/document/d/1EgZcIpyuQdT_2M2dzqIozpSeZbJuIZIK4PRMGf06aII) fait foi pour le périmètre visiteur, sauf sa partie back-end (tout est simulé côté front). Il est reporté dans docs/frontend.md §5.

Les docs de conception font foi : [docs/vision.md](docs/vision.md) (produit, modèle économique, scénario de démo), [docs/frontend.md](docs/frontend.md) (écrans, modèle de données, routes ; les §x cités dans le code y renvoient) et [docs/design.md](docs/design.md) (design system tiré des diapos 1 et 4 du pitch deck « Pitchdeck V2 »). Le contenu du pitch deck actuel (ateliers, badges, prix, chiffres, implantation) est relevé dans [docs/pitch.md](docs/pitch.md), avec les décisions prises (§10).

> Projet distinct de `../Educare` (Paulo, suivi du harcèlement scolaire) et de `../Paulo-landing` (sa page de test). On ne modifie pas ces dossiers. On n'en reprend que le logo et les poses du capybara.

## Commandes
```bash
npm install            # à la racine : installe les deux apps (npm workspaces)
npm run dev:site       # site vitrine : http://localhost:5173
npm run dev:app        # application  : http://localhost:5174
npm run build          # tsc --noEmit + vite build des deux apps : sert de vérification de types (pas de tests)
```
- Prérequis : Node.js 20 LTS ou plus récent.
- Stack (identique à Educare) : React 18, Vite 5, TypeScript, Tailwind 3, react-router-dom 6, lucide-react, date-fns.

## Architecture
```
Tcap/
├─ package.json        # workspaces ["site", "app"], scripts dev:site / dev:app / build
├─ commun/             # partagé par les deux apps (alias Vite `@commun`)
│  ├─ assets/          # logo-paulo*.svg + mascotte/*.webp (provisoires, repris d'Educare)
│  ├─ composants/      # QrFictif, partagé par le site et l'app
│  ├─ donnees/         # zones, ateliers, badges, tarifs et offres spéciales, horaires : une seule source pour le site et l'app
│  ├─ types.ts         # modèle (docs/frontend.md §3)
│  └─ theme.ts         # jetons de charte provisoires, branchés dans les deux tailwind.config
├─ site/               # landing page : src/App.tsx (sections et formulaire « Se tenir informé »), src/ui.tsx (briques de la DA)
└─ app/                # application : src/pages/, src/store/, src/components/
```
- **Données partagées** : les zones, ateliers, badges et tarifs ne sont définis qu'**une fois**, dans `commun/donnees/`. Le site et l'app affichent donc les mêmes prix et les mêmes noms.
- **Store de l'app** : Context + reducer persisté dans `localStorage` (`tcap-v6` : changer la version si la forme des données change). Toute mutation passe par une action du reducer (docs/frontend.md §3) : connexion, panier et paiement, réservation (créneau, atelier, table, parking), défi validé, badge gagné, favori, notification.
- Les dates fictives sont relatives (`ilYA`, `dans`) pour que la démo reste juste quel que soit le jour.

## Règles à respecter
- **Ton et vocabulaire** : positif, encourageant, centré sur l'effort (« tu as osé », « courage », « petit pas »). On ne colle jamais d'étiquette sur un enfant (« timide », « peureux », « faible ») et on ne parle pas de « thérapie » : Tcap’Club est un loisir, pas un soin.
- **Tutoiement** : l'app vouvoie le parent ; seul Capy tutoie, quand il félicite un enfant nommé, et dit « vous » à la famille (docs/design.md §4).
- **Cible 6-10 ans** : les ateliers, défis et badges sont pour les enfants. Les parents achètent, accompagnent et encouragent : ils ne relèvent pas de défis et ne gagnent pas de badges (`enfantsDe` dans le store). Les « moments d’équipe » (`momentFamille`) se vivent entre enfants.
- **Pas de compétition** : pas de classement, pas de score comparé entre enfants ni entre familles. Les badges (un par zone) récompensent le fait d'avoir essayé, pas la performance. Le niveau *+* vaut autant que *+++*, et « J'ai essayé, à ma façon » (sans cran) donne le même badge. Les crans ne s'affichent jamais côte à côte entre enfants (fin de visite sans crans).
- **Échelle de confiance** (*+*, *++*, *+++*, libellés « Confiance + » etc.) : toujours affichée avec un libellé **et** une icône, jamais avec la couleur seule. Idem pour les zones.
- **Harcèlement scolaire en toile de fond** : c'est la motivation du projet (pitch, page « Notre mission » du site), pas le cœur de l'expérience. **Rien sur le harcèlement dans l'app.** Sur le site, uniquement dans la section « Notre mission », avec le vocabulaire de l'Éducation nationale (« élève ciblé », jamais « victime » ni « harceleur »), sans numéro d’aide (pas de 3018).
- **Paiement fictif** : aucun vrai champ de carte bancaire, aucun service de paiement branché. L'écran de paiement affiche un bouton « Payer (démo) ». Les prix sont des hypothèses (docs/vision.md §5) : entrée famille à la journée (15 € par enfant, 7 € par parent), anniversaires payés en ligne, classes sur demande. Pas d'abonnement.
- **Zones du parc** : quatre zones, une par façon d'oser : *s’exprimer*, *agir*, *s’aimer*, *rejoindre* (docs/vision.md §3), chacune avec son badge. Pas de zone par âge : les restrictions sont portées par chaque atelier. Le plan et les listes se construisent **à partir des données** (`commun/donnees/zones.ts`, `attractions.ts`, `lieux.ts`), jamais codés en dur dans les écrans.
- **Simulations** : connexion (les boutons Google / Apple / Facebook connectent la famille de démo), géolocalisation, temps d'attente « en direct », notifications push (toasts) et PDF (impression du navigateur) sont simulés côté front, sans service externe. **Seule exception** : le formulaire « Se tenir informé » du site envoie de vraies inscriptions à un Google Form, directement depuis le navigateur (`site/src/inscription.ts` : adresse et identifiants `entry.…` du formulaire, adresse de contact ; mention « Données personnelles » en pied de page). Les envois ne partent que du site en production : en local, mode démo.
- **Design system** : tout vient du pitch deck « Pitchdeck V2 » (https://docs.google.com/presentation/d/1OeS6Sma14i63evCI1uiQxYuTRST-LTDBmQzeSAwuMew) : la **diapo 1** donne le thème principal (dégradé ciel `#7DB5F8` → `#F0F6FD`, titre serif Source Serif 4, « Cap ou pas cap ? » en Amatic SC, grand capybara 3D), la **diapo 4** le contenu (fond `#F0F6FD`, surtitre bleu `#2F55B5` en capitales, titre Lexend, cartes pâles à coins de 24 px numérotées « 01 », titre de carte manuscrit, étiquette orange). Logo de la couverture : `commun/assets/logo-tcapclub.png`. Détails et composants dans docs/design.md §2. Toutes les couleurs, polices et rayons passent par les jetons de `commun/theme.ts` (polices chargées dans les `index.html`), jamais par des valeurs en dur dans les composants.
- **Nom** : toujours « Tcap’Club » (apostrophe typographique, C majuscule), signature « Cap ou pas cap ? ».
- **Mascotte** : toujours décorative (`alt=""`, `aria-hidden`). Les poses et leurs placements sont dans docs/design.md §3.
- **Tailwind** : pas de classes construites dynamiquement (`bg-${x}`), utiliser des tables de classes complètes (`const STYLES_NIVEAU = { plus: '…', plusplus: '…', plusplusplus: '…' }`).
- **Périmètre maquette** : seul le scénario de démo (docs/frontend.md §6) est entièrement cliquable. Le reste est navigable avec des données fictives réalistes (formulaires simulés, toasts de confirmation). Ce qui est marqué *(hors démo)* n'est pas à construire, et aucun écran « en construction » ne doit apparaître devant le jury.
- **Accessibilité** : contraste AA, cibles tactiles ≥ 44 px, focus visible, textes alternatifs.
- Textes en français, dates via `date-fns` (`dd/MM/yyyy`, ou `EEEE d MMMM` avec la locale `fr` pour les jours de visite).

## Déploiement
- Deux projets Vercel sur le même dépôt : *Root Directory* `site` et `app`, chacun avec un `vercel.json` qui réécrit toutes les routes vers `index.html`.
- Le site ne vend rien : ses appels à l'action mènent au formulaire « Se tenir informé » (`#informe`) ; seuls les liens « Ouvrir l’app » et les boutons de store fictifs pointent vers l'URL de l'app (`VITE_URL_APP`, par défaut `http://localhost:5174`).
- Projets Vercel (compte `dejarn`) : `tcap-site` → https://tcapclub-site.vercel.app (`VITE_URL_APP` = URL de l'app) et `tcap-app` → https://tcapclub-app.vercel.app (les anciens domaines `tcap-site-six` / `tcap-app-eight` restent actifs).
- Pas de déploiement automatique au push : on déploie depuis la **racine** du dépôt (pour que `commun/` soit envoyé), avec `VERCEL_ORG_ID` et `VERCEL_PROJECT_ID` du projet visé, puis `vercel deploy --prod`. `.vercelignore` exclut `node_modules`, les `dist` et `docs/da/capi.html`.

## Git
- Dépôt public : https://github.com/dejarn/Tcap (branche `main`).
