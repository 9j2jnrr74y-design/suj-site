# Rapport de la nuit du 23 décembre 2026

Branche : `essai-nuit-2026-12-23`, partie de `main` au commit d480bf5. Rien n'est fusionné : le site en ligne n'a pas bougé.

Sept commits, du plus ancien au plus récent :

1. aa5ff19 · Déclaration de Munich : date précise
2. 8357ce6 · Roues d'attente pendant les échanges avec le serveur
3. f0d078a · Plan du site, liens, apostrophes, montants
4. 95b2863 · Relecture des quatre langues
5. d533372 · Images
6. 0c339e7 · Accessibilité
7. ce rapport

Pour voir la copie d'essai avant de décider : `git checkout essai-nuit-2026-12-23` puis ouvrir les pages en local. Pour la mettre en ligne : fusionner la branche dans `main`.

## Ce qui a changé, page par page

### Toutes les pages (165 fichiers)

Le menu des langues portait un rôle ARIA « menu ». Les liens qu'il contient n'étaient pas déclarés comme éléments de menu, si bien que les lecteurs d'écran annonçaient un menu vide. Le rôle est retiré ; le menu fonctionne comme avant.

En anglais, espagnol et allemand, le libellé du sélecteur avait une espace avant les deux-points (« Language : English »). Corrigé.

Les apostrophes courbes (166, sur 42 pages, surtout en anglais et dans les données structurées) sont devenues des apostrophes droites.

Le gris secondaire #6B7A90 n'atteignait pas le contraste minimal (4,07:1 au lieu de 4,5:1) sur le fond clair. Il est remplacé par #55627A, le gris déjà utilisé ailleurs sur le site. 17 fichiers sont touchés : bas de l'accueil, espace sociétaires, vérification, conditions générales.

### Accueil (index, -en, -es, -de)

- Verso du spécimen : « (Munich, 1971) » devient « (Munich, 24 novembre 1971) », avec l'équivalent dans chaque langue. Le verso tient toujours, à 390 px comme sur ordinateur.
- Spécimen en espagnol et en allemand : le lieu de naissance disait « France » alors que le domicile disait « Francia » ou « Frankreich ». C'est aligné.
- À la une en anglais et en allemand : l'étiquette du communiqué est maintenant la même que sur la page Actualités (« Press release », « Medienmitteilung · Informationsfreiheit »). En espagnol, « Seguir leyendo » devient « Leer más », comme sur l'autre carte.
- À la une : deux brèves dans chaque langue, conforme à la règle.

### Qui sommes-nous (la-societe)

- « adoptée à Munich en 1971 » devient « adoptée à Munich le 24 novembre 1971 », dans les quatre langues.
- « Elle est unie » : le gras sur « unie » est retiré.
- Le titre « Qui sommes-nous ? » est passé en titre de niveau 1, sans changement visible.

### Déclaration de Munich

- La signature en bas de la page française devient « Munich, 24 novembre 1971 ». La même ligne est ajoutée en anglais, en espagnol et en allemand, où elle manquait.
- En espagnol : un deux-points remplacé par un point-virgule entre deux devoirs, comme dans les trois autres langues.

### Mentions légales

- « (Munich, 1971) » devient « (Munich, 24 novembre 1971) », dans les quatre langues.

### Espace sociétaires (espace-membres, -en, -es, -de)

- Roue d'attente avec un texte dans la langue de la page pendant les opérations suivantes : la connexion, la connexion avec Google, l'envoi et la vérification du code à six chiffres, l'enregistrement du mot de passe, le chargement de l'espace, la recherche de suggestions de parrainages, l'envoi d'un parrainage, la lecture des contacts Google et le paiement dans la boutique.
- Correction d'un défaut existant : pendant la connexion, le bouton désactivé était l'œil qui affiche le mot de passe, pas le bouton « Se connecter ». On pouvait donc cliquer deux fois.
- Le lien « ← Accueil » était collé au titre. Il a maintenant un peu d'air.
- Bloc « Votre réseau » : l'anglais disait « the Society », l'allemand « die Gesellschaft », l'espagnol « la Sociedad ». Les trois disent désormais « Société », comme le reste du site.
- Les numéros de version des scripts ont été incrémentés, pour que les navigateurs chargent les nouvelles versions.

### Inscription (adhesion, -en, -es, -de, script inscription.js)

- Roue d'attente sous le bouton, avec un texte propre à chaque étape : envoi du code, vérification du code, enregistrement de l'inscription.
- Le lien « Nous rejoindre » de l'en-tête visait une ancre `#formulaire` qui n'existe pas. Il pointe maintenant vers le formulaire (`#inscription`).
- Le titre du formulaire est un titre de niveau 1. Il est un peu plus petit qu'avant sur téléphone, il tient sur deux lignes au lieu de trois.

### Commander ma carte (carte, -en, -es, -de)

- Une roue s'affiche pendant le calcul du montant quand on choisit une autre monnaie que le franc.
- En anglais, en espagnol et en allemand, deux menus disaient encore « Choisir » en français, et la rubrique « Signature » n'était pas traduite en espagnol ni en allemand. C'est corrigé.
- « Nous rejoindre » visait aussi `#formulaire`. Le lien mène maintenant à la page d'inscription.

### Vérifier une carte (verif)

- Roue pendant la vérification (« Vérification de la carte en cours… · Checking the card… »).
- Le gros plan du code QR montrait l'ancien verso (« Siège SUJ : 1, rue… »). Il est refait d'après le spécimen actuel (« Adresse : 1, rue du Pré-de-la-Bichette »). Le code QR y paraît plus petit qu'avant.

### Tableau de parrainage (parrainage.html, script tableau.js)

- Roue pendant le chargement du tableau, la recherche d'un confrère, l'envoi d'une demande et la lecture des contacts.
- La recherche ne prévenait pas en cas de panne du serveur : elle affiche maintenant « Erreur du service ».
- Cette page n'existe qu'en français. Les textes ajoutés sont donc seulement en français.

### Retour de paiement (merci-paiement, -en, -es, -de)

- Roue à côté de « Nous vérifions votre paiement auprès de la banque ».

### Merci (merci-en)

- « you are a sociétaire » devient « you are a member », et « sociétaire card » devient « press card ».

### Actualités

- En anglais : « 98 % », « 68 % » et « 80 % » s'écrivent sans espace.
- En espagnol : une rubrique « Veille » était traduite « Actualidad » au lieu de « Seguimiento ».
- Le titre « Actualité » est passé en titre de niveau 1, sans changement visible.

### Brève CFJM (passerelle, quatre langues)

- « CHF 2'000 par mois » devient « CHF 2'000.– par mois », au format des montants suisses.

### Autres corrections de langue

- Sécurité (EN) : « «Press» armband » devient « "Press" armband », avec des guillemets anglais.
- Conditions générales (DE) : « bei der Anmeldung » figurait deux fois dans la même phrase.
- Confidentialité : en espagnol, « decisión del comité » devient « decisión de la Société » ; en anglais, « also… also » est remplacé par « also… likewise ».

### Plan du site (sitemap.xml)

- Retiré : les 12 pages marquées `noindex`, c'est-à-dire les redirections Berne et Bataille de Paris et les pages merci. Elles n'ont rien à faire dans le plan.
- Ajouté : 20 pages publiées qui manquaient, soit la Déclaration de Munich, AlphaTango, les données de la Commission de la carte, la Fédération internationale des journalistes et franceinfo Trappes, chacune en quatre langues.

### Images

- Les quatre visuels de carte de l'espace sociétaires sont réduits à la taille d'affichage (520 px de large) : 54 Ko chacun au lieu de 165 à 203 Ko. Le rendu reste net, j'ai vérifié à l'œil.
- Les photographies JPEG sont déjà bien compressées. Les réenregistrer les aurait alourdies, je n'y ai pas touché.

## Vérifications faites

- Débordements horizontaux : les 174 pages testées à 390 px de large n'en ont aucun, ni avant ni après les changements.
- Liens internes : seuls les deux liens `#formulaire` étaient cassés (8 pages). Aucune image manquante.
- Accessibilité (axe-core, sur 16 pages principales) : les défauts de contraste et l'absence de titre de niveau 1 sont corrigés. Le tableau de parrainage n'affiche son titre qu'une fois les données chargées.
- Règles éditoriales : aucune grève, aucune mention de Reporters sans frontières ni de Signal, aucun ß. « CHF 20.– » est cohérent partout.
- Scripts : la syntaxe est vérifiée. Les roues ont été testées avec un serveur volontairement muet, sans erreur JavaScript.

## Ce qui reste à décider par Olivier

1. Le texte de la vraie carte imprimée, produit par le programme « SUJ adhésions », porte encore « (Munich, 1971) ». Je n'avais pas le droit d'y toucher. Il faut y reporter « 24 novembre 1971 » pour que la carte corresponde au spécimen.
2. Le préambule français de la page Déclaration de Munich porte plusieurs fautes : « le 24 et 25 novembre » au lieu de « les 24 et 25 novembre », « des 6 pays » au lieu de « des six pays », « Communauté Européenne » et « Fédération Internationale des Journalistes » avec des majuscules en trop. Comme c'est la version que tu as fournie, je l'ai laissé tel quel. Dis-moi si je corrige.
3. Le mot « manifestation » apparaît dans des comptes rendus : violences contre BFMTV « en marge de manifestations », « organisateurs d'une manifestation » devant le tribunal. Il apparaît aussi dans la mission Sécurité : « manifestations tendues » parmi les alertes partagées, dans les quatre langues. Il s'agit de couvrir des manifestations, pas d'en organiser. La règle dit pourtant « ne jamais parler de manifestations ». À toi de trancher.
4. Conditions générales, article 11 : l'anglais (« fees ») et l'allemand (« Beitrag ») parlent de cotisation payée, ce qui contredit la gratuité de l'inscription posée à l'article 4. C'est une question de fond, je n'y ai pas touché.
5. FAQ allemande : elle cite le registre suisse des journalistes là où les trois autres langues citent la Commission de la carte d'identité des journalistes professionnels.
6. Espagnol : « socio » et « miembro » alternent pour désigner les sociétaires. Il faut choisir un seul terme.
7. Versions à aligner :
   - Mentions légales : « la version française fait foi » manque en espagnol.
   - Mentions légales : le téléphone est au format national en français, international ailleurs.
   - Confidentialité : « comme sur les réseaux de cooptation » n'existe qu'en français.
8. Les traductions EN, ES et DE de la Déclaration de Munich sont abrégées par rapport au français, et elles seules numérotent les deux parties.
9. Actualités :
   - La brève du 4 décembre est placée avant celles du 8.
   - ESJ Paris, ESJ Lille et CFPJ ne sont jamais développés.
   - IHECS, CFJ et CFJM apparaissent dans un titre avant d'être développés dans le chapeau.
10. FAQ française : l'effacement des données de la carte est expliqué deux fois.
11. Fichiers que plus aucune page n'utilise, mais toujours publiés : `police_A.jpg`, `police_B.jpg`, `police_C.jpg`, `fond-securite.png`, `apercu_specimen.png`, `apercu_tel_mobile.png`. Je ne les ai pas supprimés. Ils sont peut-être utilisés ailleurs, dans des courriels par exemple.
12. Référencement :
    - Beaucoup de titres d'actualités dépassent 75 caractères, et 95 descriptions dépassent 170 caractères. Google les coupera.
    - « Services » a le même titre en français et en anglais.
    - Les raccourcir, c'est réécrire : je ne l'ai pas fait.
13. Le dossier `essai/` (copies de test de l'adhésion, de l'espace sociétaires et du parrainage) n'a pas été modifié.

## Les points où je n'étais pas sûr

- La date : j'ai retenu le 24 novembre 1971. Trois sources le donnent : Wikipédia en anglais (« signed on November 24, 1971, in Munich »), le texte de la Charte publié par graphism.fr (« 24 November 1971, Munich ») et l'Association des journalistes professionnels de Belgique (« le 24 et 25 novembre 1971 »). La réunion a duré deux jours ; la page de la déclaration garde la mention « les 24 et 25 ».
- Le titre « Actualité » de la page Actualités est au singulier, alors que le menu dit « Actualités ». Je l'ai laissé.
- Le nouveau gros plan du code QR sur verif.html est fidèle au spécimen, mais le code y est plus petit que sur l'ancien visuel. Un nouveau visuel cadré plus serré serait peut-être préférable.
- La règle « pas de gras dans le texte » : sur les pages légales, les intitulés en gras qui ouvrent chaque paragraphe (« Si vous commandez une carte de presse : ») font office de sous-titres. Je les ai gardés.
- Sur les titres passés en niveau 1, une hiérarchie imparfaite demeure : on passe parfois du niveau 1 au niveau 3. C'est sans gravité, et je l'ai laissé.
