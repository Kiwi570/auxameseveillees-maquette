# Rapport d’audit

Projet : `auxameseveillees-maquette` · 03/12/2026 16:54:07 · 6 min · 6 page(s) · audit complet (étapes : fichiers, mesures, ecran)

## Résumé

- Statut : **6 échec(s)**
- Passe : `20261203-154835-complet-partiel` · version ?v=1
- Échecs : **6**
- À regarder : **16**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (234), balayage (5)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261203-151134-rapide-cible | rapide | /,/praticiennes,/domaines,/agenda,/contact,/404 | toutes | 66 | 39 | 1 | échecs |
| 20261203-153039-standard | standard | toutes | toutes | 5 | 20 | 1 | échecs |
| **20261203-154835-complet-partiel** (celle-ci) | complet | toutes | fichiers, mesures, ecran | 6 | 16 | 0 | échecs |

## Échecs

### premier écran : information clé hors de l’écran (4)

- **premier écran : information clé hors de l’écran** — `/agenda` — section#debut > div.ag-panneau > p.ag-actions:nth-of-type(5) > span.ag-info « Renseignements au 06 75 52 55 25 » _(1000×560 normal, 1024×768 sansJs, 1000×560 sansJs, 1280×720 sansJs, 1000×560 sansWebgl)_
- **premier écran : information clé hors de l’écran** — `/contact` — div.conteneur.ct-tete-grille > div > p.ct-actions:nth-of-type(3) > span.ct-statut « Du lundi au vendredi de 10 h à 17 h, le samedi de  » _(1000×560 sansJs)_
- **premier écran : information clé hors de l’écran** — `/praticiennes` — div.conteneur.annu-tete-grille > div:nth-of-type(2) > p:nth-of-type(2) > span.annu-compte « 6 praticiennes » _(320×568 normal, 320×568 sansWebgl)_
- **premier écran : information clé hors de l’écran** — `/praticiennes` — div.conteneur.annu-tete-grille > div:nth-of-type(2) > p:nth-of-type(2) > span.annu-compte « 6 praticienne(s) » _(320×568 sansJs)_

### premier écran : bouton principal hors de l’écran (2)

- **premier écran : bouton principal hors de l’écran** — `/agenda` — section#debut > div.ag-panneau > p.ag-actions:nth-of-type(5) > a.bouton « Réserver ma place » _(1000×560 sansJs)_
- **premier écran : bouton principal hors de l’écran** — `/domaines` — div.conteneur.dom-tete-grille > div.dom-tete-texte > p:nth-of-type(3) > a.bouton « Trouver une praticienne » _(1000×560 sansJs)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (15)

- **section sans visuel** — `/` — section#rendez-vous « HAPPY 20'S 20 Dimanche 20 décembre à 20 h Se retro » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +20)_
- **section sans visuel** — `/` — section#mots « Les mots de la 5D Le lexique du réseau compte une  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/` — section#rendez-vous « HAPPY 20'S 20 Tous les 20 du mois à 20 h Se retrou » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 sansJs, 375×667 sansJs, 390×844 sansJs, 844×390 sansJs, 768×1024 sansJs, 1024×768 sansJs, +7)_
- **section sans visuel** — `/agenda` — section#ce-mois « Ce mois-ci Décembre 2026 Le 20, jour des Happy 20' » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +20)_
- **section sans visuel** — `/agenda` — section#toute-l-annee « Toute l'année Jeudi matin et samedi après-midi Séa » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/agenda` — section#deja-vecus « Déjà vécus 21 au 23 février 2025 Joÿa, l'Art de la » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/agenda` — section#organiser « Organiser un événement ? Le réseau vous aide à org » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/agenda` — section#ce-mois « Ce mois-ci Tous les 20 du mois Le 20, jour des Hap » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 sansJs, 375×667 sansJs, 390×844 sansJs, 844×390 sansJs, 768×1024 sansJs, 1024×768 sansJs, +7)_
- **section sans visuel** — `/contact` — section#coordonnees « Coordonnées 06 75 52 55 25 contact@auxameseveillee » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/contact` — section#ecrire « Votre message Une question, une praticienne à trou » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/domaines` — section#suite « Les praticiennes du réseau proposent un accompagne » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/praticiennes` — section#debut « Trouver la bonne personne Les praticiennes Six pra » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 768×1024 normal, 1024×768 normal, 1280×720 normal, +30)_
- **section sans visuel** — `/praticiennes` — section#fiches « Fondatrice Céline Andreo Thérapeute psycho-corpore » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/praticiennes` — section#rejoindre « Vous accompagnez des âmes en chemin ? Le réseau ac » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/praticiennes` — section#debut « Trouver la bonne personne Les praticiennes Trouver » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal, 844×390 sansJs, 844×390 sansWebgl)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 7 étape(s) notée(s), 34 min de travail pour 95 min de budget, 2 min d’attente de l’utilisateur.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /agenda : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /domaines : aucune section épinglée ou plein écran.
- Tient dans l'écran /praticiennes : aucune section épinglée ou plein écran.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/agenda,/contact,/domaines,/praticiennes --seulement=fichiers,mesures
```
