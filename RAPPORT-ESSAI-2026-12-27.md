# Relecture du site · essai du 27 décembre 2026

À retirer avant toute fusion : ce fichier est à la racine de la branche. Fusionné tel quel, il serait public sur suj-presse.ch (`git rm RAPPORT-ESSAI-2026-12-27.md`). Le dépôt GitHub est lui-même public : la branche d'essai, ce rapport compris, se lit déjà sur github.com.

Branche : `essai-2026-12-27`, créée depuis `main` au commit 1f9075f. Rien n'a été poussé sur `main`, rien n'a été fusionné, aucune demande de fusion n'a été ouverte. Aucun changement n'est en ligne tant que tu n'as pas validé la fusion.

## Adresse personnelle

Sur le site lui-même, aucune trace. [Certain] Recherche faite sur le texte de toutes les pages, des scripts et des feuilles de style, sur les métadonnées des 29 images JPEG et PNG (aucune donnée EXIF ni coordonnée GPS) et sur tout l'historique git, toutes branches confondues. Seules adresses présentes : Genève (siège affiché), Neuilly-sur-Seine (adresse de l'entreprise individuelle, mentions légales et confidentialité), les adresses des écoles citées dans les articles et l'adresse fictive du dossier `essai/`.

Une trace indirecte existe dans l'historique public. [Certain] Le rapport du 24 décembre (commit b222533, aujourd'hui dans l'historique de `main`) porte un titre de section qui nomme la ville de ton domicile, sans rue ni numéro. Le fichier a été retiré du site (commit dc18caa), mais le dépôt étant public, ce commit reste lisible sur GitHub. Le faire disparaître suppose de réécrire l'historique de `main` et de forcer la publication : je ne l'ai pas fait, c'est à toi de décider. Ce rapport-ci ne nomme pas la ville.

## Les trois constats les plus importants

1. Une contradiction nouvelle sur l'effacement des données de la carte. Depuis la mise à jour Kartenstudio d'aujourd'hui, la FAQ, les conditions générales et la politique de confidentialité disent que les informations, la photo et la signature sont effacées dès que la carte a été commandée à l'imprimeur. La page de commande elle-même (carte.html, quatre langues) dit encore « dès l'envoi de la carte ». C'est la page que lit la personne au moment de transmettre sa photo. Non corrigé : c'est un engagement, donc du fond.
2. Le paiement en ligne n'apparaît pas dans la politique de confidentialité. La page « Paiement reçu » appelle un retour de paiement Stripe ; la politique ne cite que « notre établissement bancaire, pour le paiement de la carte par virement ». Même constat pour la police Satoshi chargée depuis api.fontshare.com par le formulaire d'inscription (seule requête vers un tiers relevée pendant les tests), alors que les mentions légales affirment que les polices sont hébergées sur le site.
3. Le parcours du candidat fonctionne désormais dans les quatre langues, de l'accueil au tableau de parrainage, mais les pages de langue du pied de page de deux pages clés étaient fausses : sur « Vérifier une carte », les liens « Langue du site » menaient à la FAQ ; sur le tableau du candidat, à « Paiement reçu ». Corrigé, avec conservation des paramètres de l'adresse (le jeton du candidat et le numéro de carte ne se perdent plus en changeant de langue).

## Changements depuis le 24 décembre : vérifiés

- En-tête. « Connexion » remplace le bouton « Nous rejoindre » sur les 184 pages, dans les deux variantes (en-tête propre header.top des pages principales, en-tête injecté entete.js). Menu identique partout : Missions, Actualités, Qui sommes-nous ?, Vérifier une carte, Nous rejoindre, Connexion. Aucun débordement de 320 à 1280 px.
- Choix de la langue. Visible sur téléphone sur toutes les pages, à 320 comme à 1280 px. À 320 px, le nom en toutes lettres s'efface (classe tight) en français, allemand et espagnol ; en anglais il reste, « Sign in » étant plus court. Conforme.
- « Vérifier une carte ». Les quatre versions existent. Testé avec un serveur simulé : un téléphone allemand, espagnol (Mexique), anglais (États-Unis), italien ou portugais qui ouvre verif.html?n=…&c=… arrive sur la bonne langue (anglais par défaut), paramètres conservés, carte affichée comme valide. Le menu des langues garde les paramètres. Spécimen et « Lien incomplet » corrects dans les quatre langues.
- Tableau du candidat. Traduit (tableau.js). L'inscription simulée en anglais, allemand et espagnol mène bien à parrainage-en, -de, -es ; parrainage.html renvoie un téléphone germanophone, hispanophone ou anglophone vers sa langue (un téléphone italien reste en français). Aucun texte français résiduel dans l'affichage simulé.
- Décor de Noël. Il ne bloque aucun clic (la neige laisse passer les clics). Deux défauts corrigés : le titre de l'accueil était lu « Réunir et défendre celles et ceux qui informent. Faire tomber la neige » par les lecteurs d'écran ; avec « réduire les animations », le sapin restait un bouton qui ne faisait rien. Il s'éteint seul le 7 janvier.
- Badges « Réservé aux sociétaires ». La branche `reserve-lien` est déjà fusionnée dans `main` (commit e7da3b1) : elle est en ligne. Vérifié : 24 liens, chacun vers l'espace sociétaires de sa langue, avec un état au survol et au clavier. Rien à reprendre.

## Corrections faites (forme et technique uniquement)

Sept commits sur la branche, 184 fichiers, plus ce rapport.

### Liens et navigation
- verif, verif-en, -de, -es et parrainage, -en, -de, -es : liens « Langue du site » du pied de page vers la bonne page, avec les paramètres de l'adresse.

### Accessibilité
- Lien du logo : il s'annonçait « Accueil » alors que son texte visible est « Société unie des journalistes » (critère WCAG 2.5.3). Il s'annonce désormais « Société unie des journalistes, accueil » sur les 36 pages à en-tête propre, et « SUJ, Société unie des journalistes, accueil » sur les 140 pages à en-tête injecté, dont le logo dessine le sigle en texte (entete.js, v=6). C'était le seul défaut relevé par axe-core (WCAG A et AA) sur les 184 pages ; il n'en reste aucun.
- Libellé du logo resté en français (« Logo de la Société… ») sur 27 pages anglaises, allemandes et espagnoles : traduit.
- Décor de Noël : voir plus haut (noel.js, v=2) ; script inutile retiré de « Qui sommes-nous », qui n'a pas de titre à décorer.

### Référencement
- Tableau du candidat anglais, allemand et espagnol : titre de partage, adresse de partage et langue déclaraient la page française.
- Descriptions de partage vides retirées (tableau, « Demande envoyée »).
- Ancienne adresse actu-esj-paris-bataille-de-paris (simple redirection vers l'article des Mardis de l'ESJ Paris) : retirée du plan du site, marquée noindex.

### Textes restés en français dans les scripts
- Commande de carte en anglais, allemand et espagnol : « Aucune adresse trouvée », « Aucune ville trouvée », « La signature n'a pas pu être lue » s'affichaient en français.
- Espace sociétaires : pendant une connexion avec Facebook, le site affichait « Connexion avec Google en cours… » (quatre langues).
- Spécimen anglais : « example » au lieu de « demonstration ».

### Relecture, page par page
Français
- charte : « en cliquant à cet effet sur « Continuer » », « invite l'intéressé à donner sa version » (le sociétaire mis en cause était nommé deux fois dans la phrase).
- confidentialite : « le cas échéant » répété dans la même phrase.
- actu-cfpj-devenir-journaliste : « une enquête menée en octobre 2026 auprès de 27 certifiés ».
- actu-cfjm-passerelle : « Université de Neuchâtel ».
- actu-ccijp-donnees : « la notification à la Commission nationale de l'informatique et des libertés est en cours ».
- actu-communique-entrave-tribunal : « La Société apporte son soutien » (« Elle » renvoyait à « cette liberté »).
- actualites (quatre langues) : nom de la Commission de la carte d'identité des journalistes professionnels en toutes lettres ; brève franceinfo du 4 décembre remise après celles du 8.
- tableau.js : « Bienvenue, Camille ».

Anglais
- faq-en, charte-en : « press card » au lieu de « member card » dans les descriptions.
- actu-alphatango-drones-en, actu-ccijp-donnees-en : Commission nationale de l'informatique et des libertés nommée ; génitif fautif (« the French civil aviation's »).
- actu-etats-generaux-information-en : Christophe Deloire délégué général des États généraux (« its » renvoyait au comité de pilotage).
- tableau.js : « Welcome, Camille ».

Allemand
- faq-de : « Widerspruch » (terme du reste du site), « die sie oder ihn kennen ».
- parrain-de : « dieselben Sanktionen wie diese Person » (le complément manquait).
- index-de, actu-communique-entrave-tribunal-de : « Informationsfreiheit » pour « liberté d'informer », comme dans la rubrique.
- actu-franceinfo-trappes-de : « Journalistengesellschaft », comme dans les sources de la page.
- confidentialite-de : Union européenne et États-Unis en toutes lettres.
- actu-esj-lille-formation-continue-de, actu-ihecs-albert-londres-de : 1'750, 1'250, 3'000, 5'000.
- actu-ger-journalismes-metz-de, actualites-de : « zweite Tagung » (un seul événement).
- charte-de : titre de la Déclaration de Munich aligné sur la page de la Déclaration.
- mission-solidarite-de : « Medienmitteilungen ».
- actu-cfj-promotion-81-de : « Matura » au lieu d'« Abitur » (usage suisse).
- actu-alphatango-drones-de, actu-ccijp-donnees-de : Commission nationale de l'informatique et des libertés nommée.
- tableau.js : « Vorschlag: Suchen Sie », « Ihren Kolleginnen und Kollegen vor Ort ».

Espagnol
- confidentialite-es, charte-es, faq-es, carte-es, merci-es, index-es : « miembros » au lieu de « socios » (le site dit « Área de miembros » partout). Le texte du verso de la carte, sur l'accueil, n'est pas touché.
- index-es, la-societe-es, mission-formation-es, actu-communique-bfmtv-es : « reporteros de imagen » (« reportero gráfico » désigne un photographe).
- index-es, services-es, mission-defense-juridique-es : « la abogada Virginie Feuz, del Colegio de Abogados de Draguignan » (« letrada… abogada » faisait doublon).
- charte-es, faq-es, confidentialite-es : prépositions répétées (« a él y a su trabajo »), « contesta: responde por él ».
- mission-solidarite-es : « Alertar sobre un colega en peligro ».
- actu-alphatango-drones-es, actu-ccijp-donnees-es : Commission nationale de l'informatique et des libertés nommée.

Versions de cache augmentées : entete.js v=6, noel.js v=2, tableau.js v=10.

## Méthode

- Analyse automatique des 188 fichiers HTML : liens internes et ancres, title, description, canonical, hreflang (réciprocité), Open Graph, textes alternatifs, plan du site, règles éditoriales (mots exclus, apostrophes, montants, ß).
- Relecture par quatre relecteurs distincts (français, anglais, allemand, espagnol), versions étrangères comparées au français. Chaque proposition a été revérifiée dans le code ; celles qui touchaient au fond sont reportées plus bas.
- Mesures Playwright sur les 184 pages à 320, 390 et 1280 px : débordements, textes coupés, éléments recouverts, erreurs JavaScript, fichiers manquants, avant et après.
- Parcours rejoués avec un serveur simulé : 49 contrôles, tous réussis. Toute autre requête vers l'extérieur était bloquée ; tentatives relevées : la police Fontshare, et les redirections vers suj-presse.ch attendues après l'inscription.
- axe-core (WCAG 2.0, 2.1, 2.2, niveaux A et AA) sur les 184 pages, à 390 et 1280 px, avant et après.
- Poids des pages sur téléphone : de 220 Ko (article) à 410 Ko (accueil), dont 110 à 175 Ko de polices.

Résultat des mesures sur `main` : aucun débordement horizontal, aucun texte coupé, aucune erreur JavaScript, aucun fichier manquant. Le seul recouvrement est celui du bandeau des cookies, tant qu'on ne l'a pas fermé (voir suggestion 1).

## À décider par Olivier

### Points nouveaux, par impact

1. Effacement des données de la carte : « dès l'envoi » (carte.html, quatre langues) contre « dès la commande à l'imprimeur » (FAQ, charte, confidentialité). Il faut aussi trancher si la charte et la FAQ doivent dire, comme la politique de confidentialité, que l'imprimeur garde le fichier de la carte et l'adresse d'envoi.
2. Stripe absent de la politique de confidentialité (prestataire du paiement en ligne de la carte). La politique ne mentionne que le virement.
3. Police Fontshare (Satoshi) chargée par le formulaire d'inscription : à héberger sur le site ou à retirer, sinon la mentionner (mentions légales : « Les polices de caractères sont hébergées sur le site lui-même »).
4. Mentions légales : « Le site ne dépose aucun cookie », alors que le bandeau et la confidentialité précisent que Google ou Facebook peuvent en déposer à la connexion.
5. Le mode d'emploi du parrainage ne décrit plus le site. La charte dit que le candidat indique « au moins trois parrains » dans sa demande et qu'il les « choisit dans sa demande » ; merci.html parle des sociétaires « que vous avez désigné[s] comme parrain[s] ». Or le formulaire n'en demande aucun (inscription.js envoie une liste vide) : le candidat les sollicite ensuite depuis son tableau. La FAQ ne cite que les contacts Google, alors que le tableau propose aussi Facebook.
6. FAQ : « Chacun reçoit votre demande par e-mail et répond pour vous » (espagnol « responde por usted ») : laisse croire que le parrain répond à la place du candidat, alors qu'il peut aussi refuser ou s'opposer.
7. « Paiement reçu » promet une confirmation « dans les minutes qui viennent » dans le texte et « dans l'heure » dans le script de la même page.
8. Langue des courriels. Le formulaire d'inscription et le tableau du candidat n'envoient pas la langue au serveur (l'espace sociétaires, lui, l'envoie). [Probable] Les courriels de confirmation et de demande de parrainage partent donc dans une seule langue. La page du parrain reconnaît la réussite d'une réponse à des phrases françaises du serveur (« Merci », « C'est noté », « Votre opposition ») ; si le serveur change ces phrases, le parrain verra un message d'erreur alors que sa réponse est enregistrée. Non vérifiable sans le programme Apps Script, que je n'ai pas ouvert.
9. Gouvernance : l'accueil écrit « Responsable : Olivier Azpitarte » (anglais « Head: », allemand « Verantwortlich: », espagnol « Responsable: »), la règle maison donne « Responsable de la Société ». C'est une mention de gouvernance, je n'y ai pas touché.
10. Liste des actualités : la brève sur la commission de la carte cite des « photos » volées, que l'article ne mentionne pas ; celle du cursus de Metz dit « reconnu pour quatre ans », durée absente de l'article.
11. Neuchâtel : « jusqu'au 30 avril » dans le titre, « avant le 30 avril » dans le chapô et les données (le 30 est-il inclus ?).
12. Déclaration de Munich : « les 24 et 25 novembre 1971 » en tête de la page (correction du 24 décembre), « 24 novembre 1971 » au bas de la même page et sur l'accueil, « Vérifier une carte », « Qui sommes-nous » et les mentions. [Probable] Les deux dates de la réunion de Munich sont les 24 et 25 novembre ; à harmoniser dans un sens ou dans l'autre.
13. mission-securite-de : « im In- und Ausland » ; pour un lecteur suisse, « Inland » désigne la Suisse, alors que le français dit « en France comme à l'étranger ».
14. Espagnol : la page de confidentialité et la charte traduisent « signalement » tantôt par « aviso », tantôt par « denuncia ». « Denuncia » a en espagnol un sens judiciaire ; à choisir.
15. Allemand : « nur Beamte der Kriminalpolizei » pour « officiers et agents de police judiciaire » (article tribunal). Le terme français est une qualité juridique ; je n'ai pas trouvé d'équivalent sûr.

### Points ouverts du 24 décembre

| N° | Point | État |
|---|---|---|
| 1 | Charte, article 11 : « prix de l'inscription » non remboursé, alors que l'inscription est gratuite ; « à jour de leur inscription » (anglais « fees », allemand « mit bezahltem Beitrag ») | Ouvert |
| 2 | Inscription « validée automatiquement » (charte, FAQ, tableau) contre « la Société examine votre demande » (charte article 5, merci, confidentialité, qui dit aussi « aucune décision automatisée ») | Ouvert |
| 3 | Mentions légales : formulaire Tally BV (Belgique) qui n'est plus utilisé ; Belgique parmi les États destinataires de la confidentialité | Ouvert |
| 4 | Tableau du candidat entièrement en français | Réglé (vérifié dans les quatre langues) |
| 5 | Dossier public `essai/` (anciennes maquettes, 77 liens cassés, un lien « #syndicat ») | Ouvert, toujours en ligne |
| 6 | « Vérifier une carte » en allemand et en espagnol | Réglé |
| 7 | « La version française fait foi » en anglais et en allemand seulement | Ouvert |
| 8 | Fédération internationale des journalistes : « huit organisations » mais neuf départs décrits ; « un tiers de ses recettes » dans le chapô, « de ses recettes de cotisations » dans le corps | Ouvert |
| 9 | ESJ Lille formation continue : daté de juin 2026 avec une source de novembre et des sessions 2027 ; résumé de la liste (« série documentaire », « second semestre 2026 ») | Ouvert |
| 10 | Qui sommes-nous : « Constitution de la Société » face au statut d'entrepreneur individuel des mentions légales | Ouvert |
| 11 | « manifestations tendues » (mission Sécurité) et manifestations couvertes dans les articles BFMTV, tribunal et franceinfo | Ouvert, rien touché |
| 12 | Sigles jamais développés : SIRET, HEC, ENS-PSL, ESCP, ISIT, CELSA, CFJ, CUEJ, EJCAM, EPJT, IJBA, IPJ, IUT, LCI, DJV, ECTS | Ouvert |
| 13 | FAQ allemande : exemple de registre suisse au lieu de la commission française | Ouvert |
| 14 | Accueil allemand « Verantwortlich » | Ouvert (voir point nouveau 9) |
| 15 | Téléphone des mentions légales en français : « 01 75 34 76 74 », non composable depuis la Suisse | Ouvert |
| 16 | Fichiers inutilisés : police_A, _B, _C.jpg, fond-securite.png, apercu_tel_mobile.png, apercu_specimen.png, parrains.js (environ 740 Ko). img/noel-2026.jpg sert aux courriels | Ouvert |
| 17 | Police externe Fontshare | Ouvert (voir point nouveau 3) |
| 18 | « dont l'accès par parrainage d'un média » (CFJ) ; « le cas échéant » répété ; « Liberad a Christophe Gleizes » | Le deuxième est réglé, les deux autres restent ouverts |

## Suggestions pour l'expérience, par impact

1. Bandeau des cookies sur téléphone. À la première visite, il couvre environ 40 % de l'écran : sur l'espace sociétaires, il cache les boutons Google et Facebook ; sur l'accueil, la moitié du texte d'ouverture. Le texte peut rester, mais le bandeau gagnerait à tenir sur deux lignes avec le bouton « Compris » à côté du lien, et à laisser une marge en bas de page tant qu'il est ouvert.
2. Confirmation après la demande de parrainage. La fenêtre « Demander le parrainage de… » se ferme sur le tableau ; une confirmation visible (coche, « Demande envoyée à Jean Dupont ») rassurerait le candidat.
3. « e-mail » et « courriel » coexistent dans les pages françaises (12 « e-mail », 15 « courriel »). Choisir l'un des deux.
4. Descriptions propres pour Qui sommes-nous, Nous rejoindre et Espace sociétaires : ces pages reprennent la description générale de l'accueil, ce qui affaiblit leur présence dans les résultats de recherche. La plupart des articles ont, à l'inverse, des descriptions de 180 à 300 caractères, que Google coupe vers 160.
5. Étapes du candidat. Le tableau montre déjà trois points d'avancement ; leur libellé (« 1 sur 3 ») n'est pas annoncé par les lecteurs d'écran (attribut posé sur un simple bloc). Un texte visible « 1 parrain sur 3 » servirait à tout le monde.
6. Le badge « Réservé aux sociétaires » est un lien dont le texte ne dit pas où il mène. Un petit « Se connecter → » à côté, ou un titre au survol, lèverait le doute.
7. Images : footer.jpg (78 Ko) est chargé sur chaque page ; en WebP, environ moitié moins [Probable]. Les polices représentent le tiers du poids des pages.

## Points incertains

- Les messages renvoyés par le serveur (connexion refusée, erreurs) n'ont pas pu être lus : je les ai simulés. L'espace sociétaires envoie la langue, le reste non.
- « Matura » pour le bac français et « Informationsfreiheit » pour « liberté d'informer » sont des choix de traduction défendables, pas des certitudes.
- Les quatre relecteurs ont pu laisser passer des fautes, en particulier dans les pages longues (charte, confidentialité, article sur la Fédération internationale des journalistes).

## Ce qui n'a pas été touché

Aucun texte de fond, tarif, règle de parrainage, prise de position ou mention de gouvernance. Programme Google Apps Script « SUJ adhésions », Google Drive, comptes Stripe, Meta et Infomaniak : non consultés. Aucun courriel envoyé, aucun compte créé.
