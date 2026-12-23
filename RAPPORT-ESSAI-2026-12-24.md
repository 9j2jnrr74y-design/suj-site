# Relecture du site · essai de la nuit du 23 au 24 décembre 2026

Branche : `essai-nuit-2026-12-24` (créée depuis `main` au commit 511c46e). Rien n'a été poussé sur `main`, rien n'a été fusionné, aucune demande de fusion n'a été ouverte. Aucun changement n'est en ligne tant que tu n'as pas validé la fusion.

Attention : ce rapport est à la racine de la branche, comme demandé. Si la branche est fusionnée telle quelle, il sera public sur suj-presse.ch. Le retirer avant la fusion (`git rm RAPPORT-ESSAI-2026-12-24.md`).

## Adresse de Nanterre

Aucune trace trouvée. [Certain] Recherche faite sur le texte de toutes les pages et de tous les scripts, sur tout l'historique git (toutes branches) et sur les métadonnées de toutes les images (aucune donnée EXIF, aucune coordonnée GPS). Seules adresses présentes : Genève (siège affiché) et Neuilly-sur-Seine (adresse de l'entreprise individuelle, dans les mentions légales et la politique de confidentialité). Le dossier public `essai/` contient une adresse fictive de spécimen (10, rue de l'Imprimerie, 75001 Paris).

## Les trois constats les plus importants

1. Référencement faussé sur 16 articles. Les articles AlphaTango, commission de la carte, Fédération internationale des journalistes et franceinfo Trappes portaient, dans les quatre langues, le titre, la description et la date (8 décembre) du communiqué BFMTV dans leurs données pour Google ; les versions anglaise, allemande et espagnole avaient aussi la mauvaise description. Corrigé.
2. Sur téléphone, les pages secondaires n'offraient plus aucun choix de langue : le drapeau était masqué sous 430 px de large par entete.css, alors que l'accueil l'affiche. Corrigé. En corrigeant, j'ai trouvé que le menu des langues de « Vérifier une carte » envoyait vers les pages « Demande envoyée » (merci-en, -de, -es) : menu retiré de cette page bilingue.
3. Contradictions de fond dans les conditions générales, non corrigées (à toi de trancher) : l'inscription y est dite gratuite, mais l'article 11 parle d'un « prix de l'inscription » non remboursé ; l'inscription est dite « validée automatiquement » dès trois parrains, alors que la même page, la FAQ, la page de remerciement et la politique de confidentialité disent que la Société examine chaque demande. Les mentions légales décrivent encore un formulaire Tally qui n'est plus utilisé.

## Méthode

- Analyse automatique des 178 pages : liens internes et ancres, balises title, description, hreflang, canonical, Open Graph, JSON-LD, textes alternatifs, libellés de champs, règles éditoriales (mots interdits, apostrophes, montants, vocabulaire).
- Relecture du texte visible et des chaînes des scripts par quatre relecteurs distincts (français, anglais, espagnol, allemand), chaque version étrangère comparée au français. Chaque constat a été revérifié dans le code avant correction ; ceux qui touchaient au fond sont reportés plus bas.
- Captures de toutes les pages en 390 px et 1280 px (Playwright), avant et après, avec mesure des débordements, chevauchements, textes coupés, images absentes et erreurs JavaScript.
- Parcours rejoués sans rien envoyer : toute requête vers l'extérieur était bloquée (une seule tentative relevée, vers le script Google, bloquée).
- Audit d'accessibilité axe-core (WCAG 2 A et AA) sur 22 pages en deux tailles.

## Changements du jour : vérifiés

- En-tête injecté (entete.js, entete.css) : présent sur les 141 pages secondaires, aucun débordement de 320 à 1280 px dans les quatre langues, menu hamburger fonctionnel. Défauts trouvés et corrigés : drapeau absent sur téléphone, lien actif marqué seulement sur « Vérifier une carte » et à peine visible (même couleur à une nuance près).
- Page du parrain sans jeton : affiche bien « Lien non valable » dans les quatre langues. Avec un jeton mais sans réseau, elle affichait aussi « Lien non valable » ; elle affiche désormais « Chargement impossible ».
- Section « Le parrainage » : présente sur les quatre accueils, mêmes faits (trois sociétaires au moins, responsabilité du parrain).
- Formule de Munich au verso du spécimen : présente en anglais et en espagnol sur l'accueil français. Sur les accueils anglais, allemand et espagnol, la ligne française était restée à l'ancienne formule : alignée.
- Boutons Facebook : visibles dans l'espace sociétaires (quatre langues) et à l'inscription. Contraste du bouton de l'espace sociétaires insuffisant (4,2 pour 4,5 exigé) : corrigé.
- Téléphone des mentions légales : 01 75 34 76 74 en français, +33 1 75 34 76 74 dans les trois autres langues. Conforme.
- À la une : deux brèves sur chacun des quatre accueils. Conforme.

## Corrections faites (forme et technique uniquement)

11 commits de corrections, 183 fichiers, plus ce rapport.

### Référencement

- 16 articles (AlphaTango, commission de la carte, Fédération internationale des journalistes, franceinfo Trappes, quatre langues) : titre, description et date de publication des données structurées réalignés sur l'article ; description de page corrigée en anglais, allemand et espagnol.
- 3 autres articles (12 pages : cfjm, cfpj, ESJ Lille formation continue) : date de publication ajoutée aux données structurées, reprise de la date affichée.
- Déclaration de Munich (quatre langues) : description et titre de partage étaient ceux des conditions générales.
- Conditions générales (français) : barre oblique parasite dans la description (« d\'utilisation »).
- « Vérifier une carte » : liens de langue (hreflang) vers merci*.html retirés, description ajoutée.
- Version par défaut (x-default) déclarée sur toutes les pages multilingues et dans sitemap.xml.

### En-tête et navigation

- entete.css et entete.js (version de cache passée à v=2 sur 137 pages) : drapeau visible sur téléphone ; si la place manque (320 px), le nom en toutes lettres s'efface et le logo reste, comme sur l'accueil.
- Lien actif souligné ; « Actualités » marqué sur les articles, « Missions » sur les pages de mission.
- Actualités, Qui sommes-nous, Espace sociétaires (quatre langues) : lien actif marqué dans l'en-tête propre à ces pages.
- « Vérifier une carte » : menu des langues retiré (il menait aux pages de remerciement).

### Relecture, page par page

Français
- actu-etats-generaux-information : « Christophe Deloire, mort en juin 2024, en était le délégué général » (le participe se rapportait au rapport).
- actu-esj-lille-formation-continue : « du 19 au 21 janvier et du 24 au 26 mars 2027 ».
- actu-cpnej-metz (et ses trois traductions) : « L'Étudiant ».
- actu-communique-entrave-tribunal : « porte de Clichy ».
- declaration-munich : « les 24 et 25 novembre », « Communauté européenne », « Fédération internationale des journalistes », « congrès d'Istanbul ».
- carte (quatre langues) : « Saint-Vincent-et-les-Grenadines » dans le libellé (valeur envoyée inchangée).

Anglais
- declaration-munich-en : clause manquante (« ou les accompagner, si c'est nécessaire, des réserves qui s'imposent ») et « in matters of professional honour ».
- confidentialite-en : « as on co-optation networks » manquait ; guillemets droits.
- charte-en : guillemets droits.
- actu-gleizes-en : guillemets anglais au lieu de « ».
- actu-alphatango-drones-en : « cyberattack ».
- actu-franceinfo-trappes-en : « support for ».
- faq-en : « How do I find three sponsors? ».
- Articles cfj, cfjm, cfpj : pourcentages sans espace.
- mdp.js : « email » (graphie du reste du site).
- Sources de sept articles : dates et libellés traduits.
- Liste des actualités : trois titres alignés sur ceux des articles ; nom du « Journalisms Study and Research Group » ; rubrique « Press release » au lieu de « Statement » sur deux articles.

Allemand
- declaration-munich-de : clause manquante, « Abfassung », « in Fragen der Berufsehre ».
- confidentialite-de : « wie in Kooptationsnetzwerken ».
- inscription.js : aide du téléphone au sens inversé (« Damit können Mitglieder, die Ihre Nummer haben, Sie finden ») ; message d'erreur complété (« und versuchen Sie es erneut »), de même sur parrain-de.
- actu-fij-crise-de : nombres au format suisse (600'000, 285'000, 276'149, 135'160).
- espace-membres-de : deux-points sans espace avant.
- Rubriques « Medienmitteilung » et « Informationsfreiheit » sur trois articles, comme dans la liste ; quatre titres de liste alignés ; « Studien- und Forschungsgruppe Journalismen ».
- Spécimen de l'accueil : texte secondaire légèrement resserré pour que le domicile reste entier.

Espagnol
- actu-ccijp-donnees-es : contresens (« También lo están » disait l'inverse du français).
- confidentialite-es : « por cuenta de la Société » (le texte disait que les prestataires agissent pour leur propre compte), « acceso de solo lectura », « como en las redes de cooptación ».
- declaration-munich-es : « la redacción », clause manquante, « en materia de honor profesional ».
- actu-fij-crise-es : rubrique « Seguimiento ».
- carte-es : « Área de miembros » ; inscription.js : « ¿Ya es miembro? », « los miembros ».
- inscription.js : « y vuelva a intentarlo ».
- Nombres à quatre chiffres sans point (1750, 1250, 3000, 5000 euros).
- parrains.js : « Añada a sus padrinos ».
- Quatre titres de liste alignés sur ceux des articles.

### Ajouts de cohérence entre langues

- Bloc « À lire aussi » ajouté aux 63 articles anglais, allemands et espagnols (il n'existait qu'en français) : mêmes articles liés, titres repris des pages traduites, liens vers la liste des actualités et vers l'inscription.
- Commande de carte (anglais, allemand, espagnol) : les listes « Nationalité » et « Pays de résidence » étaient en français. Libellés traduits (noms normalisés du référentiel CLDR), tri alphabétique. Les valeurs envoyées au serveur sont strictement identiques à avant (vérifié par comparaison).

### Accessibilité

- Bouton « Se connecter avec Facebook » : fond #0866FF (bleu actuel de Facebook) au lieu de #1877F2, contraste 4,8.
- Aucun autre défaut WCAG A ou AA relevé par axe-core sur les 22 pages testées. Aucune image sans texte alternatif, aucun champ sans libellé.

## À décider par Olivier

Classé par impact.

1. Conditions générales, article 11 (quatre langues) : « le prix de l'inscription n'est pas remboursé » alors que l'article 4 dit l'inscription gratuite. Même question pour « à jour de leur inscription » (anglais « fees », allemand « mit bezahltem Beitrag »), qui suggère une cotisation.
2. Validation de l'inscription : « validée automatiquement dès que le nombre de parrains requis est réuni » (charte, FAQ, tableau du candidat) contre « la Société examine votre demande » (charte, merci, confidentialité, qui affirme aussi « aucune décision automatisée »).
3. Mentions légales (quatre langues) : paragraphe sur le formulaire Tally BV (Belgique), qui n'est plus utilisé (l'inscription passe par inscription.js et Google). La Belgique figure encore parmi les États destinataires de la politique de confidentialité.
4. Parcours du candidat non traduit : après l'inscription en anglais, allemand ou espagnol, le candidat arrive sur parrainage.html, entièrement en français (tableau.js n'a aucune chaîne traduite). C'est la principale rupture de parcours du site.
5. Dossier public `essai/` (adhesion, espace-membres, parrainage) : anciennes maquettes accessibles à suj-presse.ch/essai/, sans mise en page (77 liens cassés), avec un lien « #syndicat ». Je propose de le supprimer.
6. « Vérifier une carte » n'existe qu'en français et en anglais ; l'en-tête y reste en français. Faut-il des versions allemande et espagnole, puisque la carte est imprimée en espagnol ?
7. Mentions légales anglaises et allemandes : phrase « en cas de divergence, la version française fait foi », absente du français et de l'espagnol.
8. Article sur la Fédération internationale des journalistes : « huit organisations » ont quitté la fédération, mais le texte décrit aussi le départ du Deutscher Journalisten-Verband (neuf ?). Le chapeau dit « près d'un tiers de ses recettes », le corps « de ses recettes de cotisations ».
9. Article ESJ Lille formation continue : daté de juin 2026, alors qu'il cite une source de novembre 2026 et des sessions 2027 ; le résumé de la liste parle d'une « série documentaire » absente de l'article et du « second semestre 2026 ».
10. Qui sommes-nous : « 2026 : constitution de la Société », alors que les mentions légales parlent du nom commercial d'un entrepreneur individuel.
11. mission-securite (quatre langues) : « manifestations tendues » dans les alertes de sécurité. La règle dit de ne pas parler de manifestations ; ici il s'agit de terrains à couvrir. Je n'ai pas touché. Les articles BFMTV et tribunal parlent aussi de manifestations, au sens de terrain couvert par des journalistes.
12. Sigles jamais développés : SIRET (mentions légales), HEC, ENS-PSL, ESCP, ISIT (article CFJ), CELSA, CFJ, CUEJ, EJCAM, EPJT, IJBA, IPJ, IUT (article commission paritaire, Metz), LCI (ESJ Paris), DJV (sources FIJ). Plusieurs écoles utilisent officiellement leur sigle comme nom : à trancher école par école, je n'ai rien développé sans source.
13. FAQ allemande : l'exemple de registre est suisse (« Register der Medienschaffenden ») alors que le français cite la commission française de la carte.
14. Accueil allemand : « Verantwortlich: Olivier Azpitarte » ; la règle maison donne « Verantwortlicher ».
15. Téléphone des mentions légales en français : « 01 75 34 76 74 » n'est pas composable depuis la Suisse. Proposition : « +33 1 75 34 76 74 », comme dans les autres langues, avec un lien d'appel.
16. Fichiers non utilisés par le site : police_A.jpg, police_B.jpg, police_C.jpg, fond-securite.png, apercu_tel_mobile.png, apercu_specimen.png, parrains.js (aucune page ne le charge, et son texte « rien n'est conservé » contredit la politique de confidentialité). img/noel-2026.jpg sert aux courriels : à garder.
17. adhesion*.html charge une police externe (api.fontshare.com, Satoshi) : requête vers un tiers non mentionnée dans la politique de confidentialité. À héberger sur le site ou à retirer.
18. Formulations à revoir : « dont l'accès par parrainage d'un média » (article CFJ, phrase sans verbe : je ne connais pas le fait exact) ; « le cas échéant » deux fois dans la même phrase (confidentialité) ; « Liberad a Christophe Gleizes » (tutoiement collectif en espagnol, alors que le site vouvoie).

## Suggestions pour le parcours, inspirées de Gens de confiance

[Hypothèse] Je m'appuie sur ce que je sais du parcours public de Gens de confiance (inscription en quelques écrans, parrainage par des membres existants, indication visible de l'avancement) ; je ne l'ai pas consulté cette nuit.

Par impact décroissant :

1. Traduire le tableau du candidat (parrainage.html, tableau.js) : aujourd'hui, un candidat non francophone perd le fil juste après l'inscription.
2. Montrer l'avancement en trois étapes sur l'inscription et le tableau du candidat (1. inscription, 2. parrains : 1 sur 3, 2 sur 3…, 3. décision de la Société), avec une confirmation visible à chaque étape franchie.
3. Raccourcir la page « Nous rejoindre » avant le formulaire : un titre, deux lignes (trois parrains, gratuit), puis le bouton. Le détail peut passer en dépliants « En savoir plus ».
4. Page du parrain : après la réponse, une confirmation pleine page (coche, nom du candidat, ce qui se passe ensuite) plutôt qu'un message dans le flux.
5. Page de remerciement : remplacer « e-mail » par « courriel » (vocabulaire du reste du site) et donner la prochaine action concrète (« Prévenez vos parrains »).
6. Accueil sur téléphone : la section « Le parrainage » gagnerait un lien direct vers « Nous rejoindre ».
7. Images en WebP et préchargement des polices : gain de 20 à 30 % sur le poids des pages [Probable]. Le poids actuel reste raisonnable (200 à 400 Ko par page sur téléphone).

## Points incertains

- La date de publication ajoutée aux données structurées de trois articles n'a parfois que l'année ou le mois (2026, 2026-10, 2026-06), reprise telle quelle de la date affichée.
- Les libellés de pays traduits suivent le référentiel CLDR (« St. Vincent & Grenadines », « Hong Kong SAR China ») : abréviations à remplacer si tu préfères des noms longs.
- Les messages renvoyés par le serveur (Apps Script) ne sont pas vérifiables depuis le site : certains peuvent n'exister qu'en français.
- Les titres de l'accueil anglais, allemand et espagnol pour les deux brèves à la une diffèrent légèrement des titres des articles ; je ne les ai pas modifiés.
- Les quatre relecteurs ont pu laisser passer des fautes : la relecture humaine reste nécessaire sur les pages longues (charte, confidentialité, articles FIJ).

## Ce qui n'a pas été touché

Aucun texte de fond, tarif, règle de parrainage, prise de position ou mention de gouvernance. Programme Google Apps Script, Google Drive, comptes Stripe, Meta et Infomaniak : non consultés. Aucun courriel envoyé.
