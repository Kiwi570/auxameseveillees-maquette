# Rapport d’audit

Projet : `auxameseveillees-maquette` · 03/12/2026 16:45:52 · 15 min · 6 page(s) · audit standard

## Résumé

- Statut : **5 échec(s)**
- Passe : `20261203-153039-standard` · version ?v=1
- Échecs : **5**
- À regarder : **20**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (66), balayage (5), films d’ouverture (8), films de transition (8), bords de l’écran (5), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (16), liens vers la page en cours (5), changements de hauteur (2), parcours du projet (1), fluidité (8), défilement selon l’appareil (5), mouvement (8), effets du plan (2), souris immobile (4), vitesse (5), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261203-151134-rapide-cible | rapide | /,/praticiennes,/domaines,/agenda,/contact,/404 | toutes | 66 | 39 | 1 | échecs |
| **20261203-153039-standard** (celle-ci) | standard | toutes | toutes | 5 | 20 | 1 | échecs |

## Échecs

### accessibilité (axe) : color-contrast (1)

- **accessibilité (axe) : color-contrast** — `/` — .actif > .palier-label.masque-ecran-tres-bas ; .actif > .palier-label:nth-child(5) ; a[href$="domaines#corps"] — Elements must meet minimum color contrast ratio thresholds _(390×844 normal, 1366×768 normal)_

### premier écran : bouton principal hors de l’écran (2)

- **premier écran : bouton principal hors de l’écran** — `/agenda` — section#debut > div.ag-panneau > p.ag-actions:nth-of-type(5) > a.bouton « Réserver ma place » _(320×568 normal)_
- **premier écran : bouton principal hors de l’écran** — `/domaines` — div.conteneur.dom-tete-grille > div.dom-tete-texte > p:nth-of-type(3) > a.bouton « Trouver une praticienne » _(320×568 normal, 1366×768 sansJs, 320×568 sansJs)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/agenda` — section#debut > div.ag-panneau > p.ag-actions:nth-of-type(5) > span.ag-info « Renseignements au 06 75 52 55 25 » _(320×568 normal, 844×390 normal, 320×568 sansJs)_

### débordement horizontal (1)

- **débordement horizontal** — `/praticiennes` — page large de 580 px — largeurs : 320 à 560 px (7 largeurs) _(balayage 320–1920 normal)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (15)

- **section sans visuel** — `/` — section#rendez-vous « HAPPY 20'S 20 Dimanche 20 décembre à 20 h Se retro » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 844×390 normal, 320×568 normal, 1920×1080 normal, 1366×768 normal, +2)_
- **section sans visuel** — `/` — section#mots « Les mots de la 5D Le lexique du réseau compte une  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 844×390 normal, 320×568 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/` — section#rendez-vous « HAPPY 20'S 20 Tous les 20 du mois à 20 h Se retrou » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/agenda` — section#ce-mois « Ce mois-ci Décembre 2026 Le 20, jour des Happy 20' » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **section sans visuel** — `/agenda` — section#toute-l-annee « Toute l'année Jeudi matin et samedi après-midi Séa » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/agenda` — section#deja-vecus « Déjà vécus 21 au 23 février 2025 Joÿa, l'Art de la » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/agenda` — section#organiser « Organiser un événement ? Le réseau vous aide à org » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/agenda` — section#ce-mois « Ce mois-ci Tous les 20 du mois Le 20, jour des Hap » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/contact` — section#coordonnees « Coordonnées 06 75 52 55 25 contact@auxameseveillee » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#ecrire « Votre message Une question, une praticienne à trou » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/domaines` — section#suite « Les praticiennes du réseau proposent un accompagne » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/praticiennes` — section#debut « Trouver la bonne personne Les praticiennes Six pra » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, 1920×1080 normal, +4)_
- **section sans visuel** — `/praticiennes` — section#fiches « Fondatrice Céline Andreo Thérapeute psycho-corpore » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/praticiennes` — section#rejoindre « Vous accompagnez des âmes en chemin ? Le réseau ac » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/praticiennes` — section#debut « Trouver la bonne personne Les praticiennes Trouver » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal)_

### retour avant : changement brusque (2)

- **retour avant : changement brusque** — `/praticiennes` — à 78 ms (différence 60 %) (films/retour-avant-1366.png) _(1366×768 retour avant)_
- **retour avant : changement brusque** — `/praticiennes` — à 80 ms (différence 55 %) (films/retour-avant-390.png) _(390×844 retour avant)_

### retour arrière : changement brusque (1)

- **retour arrière : changement brusque** — `/` — à 64 ms (différence 62 %) (films/retour-arrière-390.png) _(390×844 retour arrière)_

### fluidité (1)

- **fluidité** — `/` — 7 % d'images de plus de 50 ms _(1366×768 défilement à la molette, processeur ralenti 4 fois)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 7 étape(s) notée(s), 34 min de travail pour 95 min de budget, 2 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /agenda, /domaines, /praticiennes.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2418 ms depuis le premier octet
- Ouverture /agenda (1366×768) : 2452 ms depuis le premier octet
- film de l'ouverture /agenda 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /domaines (1366×768) : 2499 ms depuis le premier octet
- Ouverture /praticiennes (1366×768) : 2429 ms depuis le premier octet
- Ouverture / (390×844) : 2484 ms depuis le premier octet
- film de l'ouverture / 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /agenda (390×844) : 2450 ms depuis le premier octet
- film de l'ouverture /agenda 390×844 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /domaines (390×844) : 2487 ms depuis le premier octet
- Ouverture /praticiennes (390×844) : 2434 ms depuis le premier octet
- Bords de l’écran : 356 images d’intro, 27 de voile et 110 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Changements de hauteur /agenda : aucun effet ScrollTrigger, rien à recalculer.
- Changements de hauteur /praticiennes : aucun effet ScrollTrigger, rien à recalculer.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /agenda : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /domaines : aucune section épinglée ou plein écran.
- Tient dans l'écran /praticiennes : aucune section épinglée ou plein écran.
- Fluidité /agenda 1366×768 (molette) : 0 % d'images lentes sur 189, tâche la plus longue 0 ms
- Fluidité /domaines 1366×768 (molette) : 0 % d'images lentes sur 401, tâche la plus longue 0 ms
- Fluidité /praticiennes 1366×768 (molette) : 0 % d'images lentes sur 130, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1373, tâche la plus longue 0 ms
- Fluidité /agenda 390×844 (doigt) : 0 % d'images lentes sur 1350, tâche la plus longue 0 ms
- Fluidité /domaines 390×844 (doigt) : 0 % d'images lentes sur 1342, tâche la plus longue 51 ms
- Fluidité /praticiennes 390×844 (doigt) : 0 % d'images lentes sur 1346, tâche la plus longue 0 ms
- mouvement / 1366×768 : 8 section(s) sur 8 bougent au défilement
- mouvement /agenda 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement /domaines 1366×768 : 6 section(s) sur 7 bougent au défilement
- mouvement /praticiennes 1366×768 : 1 section(s) sur 3 bougent au défilement
- mouvement / 390×844 : 8 section(s) sur 8 bougent au défilement
- mouvement /agenda 390×844 : 5 section(s) sur 5 bougent au défilement
- mouvement /domaines 390×844 : 6 section(s) sur 7 bougent au défilement
- mouvement /praticiennes 390×844 : 1 section(s) sur 3 bougent au défilement
- Vitesse / : 0.54 s de calcul au chargement (téléphone ralenti).
- Vitesse /agenda : 0.25 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.33 s de calcul au chargement (téléphone ralenti).
- Vitesse /domaines : 0.36 s de calcul au chargement (téléphone ralenti).
- Vitesse /praticiennes : 0.33 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/agenda,/domaines,/praticiennes --seulement=fichiers,mesures
```
