# Rapport d’audit

Projet : `auxameseveillees-maquette` · 03/12/2026 16:27:03 · 15 min · 6 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /,/praticiennes,/domaines,/agenda,/contact,/404

## Résumé

- Statut : **66 échec(s)**
- Passe : `20261203-151134-rapide-cible` · version ?v=1
- Échecs : **66**
- À regarder : **39**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (36), films d’ouverture (10), films de transition (10), bords de l’écran (5), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (16), liens vers la page en cours (5), changements de hauteur (2), parcours du projet (1), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (2), souris immobile (4), vitesse (5), captures (1)

## Échecs

### image de partage (5)

- **image de partage** — `agenda.html` — fichier introuvable : /assets/partage/agenda-fr.jpg
- **image de partage** — `contact.html` — fichier introuvable : /assets/partage/contact-fr.jpg
- **image de partage** — `domaines.html` — fichier introuvable : /assets/partage/domaines-fr.jpg
- **image de partage** — `index.html` — fichier introuvable : /assets/partage/accueil-fr.jpg
- **image de partage** — `praticiennes.html` — fichier introuvable : /assets/partage/praticiennes-fr.jpg

### zone tactile sous 44 px (14)

- **zone tactile sous 44 px** — `/` — article.palier.actif:nth-of-type(1) > ul.palier-avec:nth-of-type(2) > li:nth-of-type(4) > a « Sarah » — 42 × 44 px _(390×844 sansWebgl, 390×844 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — article.palier.actif:nth-of-type(1) > ul.palier-avec:nth-of-type(2) > li:nth-of-type(1) > a « Céline » — 49 × 36 px _(844×390 normal)_
- **zone tactile sous 44 px** — `/` — article.palier.actif:nth-of-type(1) > ul.palier-avec:nth-of-type(2) > li:nth-of-type(2) > a « Isabelle » — 59 × 36 px _(844×390 normal)_
- **zone tactile sous 44 px** — `/` — article.palier.actif:nth-of-type(1) > ul.palier-avec:nth-of-type(2) > li:nth-of-type(3) > a « Audrey » — 55 × 36 px _(844×390 normal)_
- **zone tactile sous 44 px** — `/` — article.palier.actif:nth-of-type(1) > ul.palier-avec:nth-of-type(2) > li:nth-of-type(5) > a « Marie-Laure » — 93 × 36 px _(844×390 normal)_
- **zone tactile sous 44 px** — `/` — article.palier.actif:nth-of-type(1) > ul.palier-avec:nth-of-type(2) > li:nth-of-type(6) > a « Angélique » — 76 × 36 px _(844×390 normal)_
- **zone tactile sous 44 px** — `/` — article.palier:nth-of-type(4) > ul.palier-avec:nth-of-type(2) > li:nth-of-type(4) > a « Sarah » — 42 × 44 px _(390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — body#haut > header > div.entete-rangee > a.entete-logo « Aux Âmes Éveillées » — 30 × 50 px _(320×568 sansJs)_
- **zone tactile sous 44 px** — `/404` — body#haut > header > div.entete-rangee > a.entete-logo « Aux Âmes Éveillées » — 30 × 50 px _(320×568 sansJs)_
- **zone tactile sous 44 px** — `/agenda` — body#haut > header > div.entete-rangee > a.entete-logo « Aux Âmes Éveillées » — 30 × 50 px _(320×568 sansJs)_
- **zone tactile sous 44 px** — `/contact` — div.conteneur.ct-infos-grille > div.ct-bloc:nth-of-type(1) > p.ct-gros:nth-of-type(1) > a « 06 75 52 55 25 » — 173 × 33 px _(390×844 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/contact` — body#haut > header > div.entete-rangee > a.entete-logo « Aux Âmes Éveillées » — 30 × 50 px _(320×568 sansJs)_
- **zone tactile sous 44 px** — `/domaines` — body#haut > header > div.entete-rangee > a.entete-logo « Aux Âmes Éveillées » — 30 × 50 px _(320×568 sansJs)_
- **zone tactile sous 44 px** — `/praticiennes` — body#haut > header > div.entete-rangee > a.entete-logo « Aux Âmes Éveillées » — 30 × 50 px _(320×568 sansJs)_

### textes qui se chevauchent (17)

- **textes qui se chevauchent** — `/` — section#rendez-vous > div.conteneur.rdv-grille > div.rdv-date:nth-of-type(1) > p.rdv-nom:nth-of-type(1) « HAPPY 20'S » — avec section#rendez-vous > div.conteneur.rdv-grille > div.rdv-date:nth-of-type(1) > p.rdv-jour:nth-of-type(2) « 20 » _(390×844 sansWebgl, 1366×768 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **textes qui se chevauchent** — `/` — section#rendez-vous > div.conteneur.rdv-grille > div.rdv-date:nth-of-type(1) > p.rdv-jour:nth-of-type(2) « 20 » — avec div.conteneur.rdv-grille > div.rdv-date:nth-of-type(1) > p.rdv-quand:nth-of-type(3) > span « Dimanche 20 décembre » _(390×844 sansWebgl, 1366×768 normal, 390×844 normal, 844×390 normal)_
- **textes qui se chevauchent** — `/` — section#rendez-vous > div.conteneur.rdv-grille > div.rdv-date:nth-of-type(1) > p.rdv-jour:nth-of-type(2) « 20 » — avec section#rendez-vous > div.conteneur.rdv-grille > div.rdv-date:nth-of-type(1) > p.rdv-quand:nth-of-type(3) « Dimanche 20 décembre à 20 h » _(390×844 sansWebgl, 1366×768 normal, 390×844 normal, 844×390 normal)_
- **textes qui se chevauchent** — `/` — footer#pied > div.conteneur.pied-bas:nth-of-type(2) > p:nth-of-type(2) > span:nth-of-type(1) « Mentions légales : à compléter » — avec span#confidentialite « Politique de confidentialité : à compléter » _(390×844 sansWebgl, 390×844 normal, 390×844 sansJs, 320×568 sansJs)_
- **textes qui se chevauchent** — `/` — section#rendez-vous > div.conteneur.rdv-grille > div.rdv-date:nth-of-type(1) > p.rdv-jour:nth-of-type(2) « 20 » — avec div.conteneur.rdv-grille > div.rdv-date:nth-of-type(1) > p.rdv-quand:nth-of-type(3) > span « Tous les 20 du mois » _(390×844 sansJs, 320×568 sansJs)_
- **textes qui se chevauchent** — `/` — section#rendez-vous > div.conteneur.rdv-grille > div.rdv-date:nth-of-type(1) > p.rdv-jour:nth-of-type(2) « 20 » — avec section#rendez-vous > div.conteneur.rdv-grille > div.rdv-date:nth-of-type(1) > p.rdv-quand:nth-of-type(3) « Tous les 20 du mois à 20 h » _(390×844 sansJs, 320×568 sansJs)_
- **textes qui se chevauchent** — `/404` — footer#pied > div.conteneur.pied-bas:nth-of-type(2) > p:nth-of-type(2) > span:nth-of-type(1) « Mentions légales : à compléter » — avec span#confidentialite « Politique de confidentialité : à compléter » _(390×844 normal, 390×844 sansJs, 320×568 sansJs, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/agenda` — section#debut > div.ag-panneau > h1.ag-titre « Happy 20's » — avec section#debut > div.ag-panneau > p.ag-vingt:nth-of-type(2) « 20 » _(390×844 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs, 1366×768 normal, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/agenda` — section#debut > div.ag-panneau > p.ag-vingt:nth-of-type(2) « 20 » — avec section#debut > div.ag-panneau > p.ag-mois:nth-of-type(3) > span « Dimanche 20 décembre » _(390×844 normal, 844×390 normal, 1366×768 normal, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/agenda` — section#debut > div.ag-panneau > p.ag-vingt:nth-of-type(2) « 20 » — avec section#debut > div.ag-panneau > p.ag-mois:nth-of-type(3) « Dimanche 20 décembre, 20 h » _(390×844 normal, 844×390 normal, 1366×768 normal, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/agenda` — footer#pied > div.conteneur.pied-bas:nth-of-type(2) > p:nth-of-type(2) > span:nth-of-type(1) « Mentions légales : à compléter » — avec span#confidentialite « Politique de confidentialité : à compléter » _(390×844 normal, 390×844 sansJs, 320×568 sansJs, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/agenda` — section#debut > div.ag-panneau > p.ag-vingt:nth-of-type(2) « 20 » — avec section#debut > div.ag-panneau > p.ag-mois:nth-of-type(3) > span « Tous les 20 du mois » _(390×844 sansJs, 320×568 sansJs)_
- **textes qui se chevauchent** — `/agenda` — section#debut > div.ag-panneau > p.ag-vingt:nth-of-type(2) « 20 » — avec section#debut > div.ag-panneau > p.ag-mois:nth-of-type(3) « Tous les 20 du mois, 20 h » _(390×844 sansJs, 320×568 sansJs)_
- **textes qui se chevauchent** — `/contact` — figure.ct-carte > svg.carte > g.carte-ville.carte-ville--fort:nth-of-type(3) > text:nth-of-type(1) — avec figure.ct-carte > svg.carte > g.carte-ville.carte-ville--fort:nth-of-type(3) > text.carte-note:nth-of-type(2) _(390×844 normal, 1366×768 normal, 390×844 sansJs, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/contact` — footer#pied > div.conteneur.pied-bas:nth-of-type(2) > p:nth-of-type(2) > span:nth-of-type(1) « Mentions légales : à compléter » — avec span#confidentialite « Politique de confidentialité : à compléter » _(390×844 normal, 390×844 sansJs, 320×568 sansJs, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/domaines` — footer#pied > div.conteneur.pied-bas:nth-of-type(2) > p:nth-of-type(2) > span:nth-of-type(1) « Mentions légales : à compléter » — avec span#confidentialite « Politique de confidentialité : à compléter » _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **textes qui se chevauchent** — `/praticiennes` — footer#pied > div.conteneur.pied-bas:nth-of-type(2) > p:nth-of-type(2) > span:nth-of-type(1) « Mentions légales : à compléter » — avec span#confidentialite « Politique de confidentialité : à compléter » _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_

### contraste insuffisant (7)

- **contraste insuffisant** — `/` — div.aube-paliers > article.palier.actif:nth-of-type(1) > p.palier-lien:nth-of-type(4) > a.lien-fleche « Voir le domaine » — 4.49:1 (minimum 4.5:1) _(390×844 sansWebgl, 1366×768 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/` — div.aube-paliers > article.palier:nth-of-type(2) > p.palier-lien:nth-of-type(4) > a.lien-fleche « Voir le domaine » — 4.49:1 (minimum 4.5:1) _(390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/` — div.aube-paliers > article.palier:nth-of-type(3) > p.palier-lien:nth-of-type(4) > a.lien-fleche « Voir le domaine » — 4.49:1 (minimum 4.5:1) _(390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/` — div.aube-paliers > article.palier:nth-of-type(4) > p.palier-lien:nth-of-type(4) > a.lien-fleche « Voir le domaine » — 4.49:1 (minimum 4.5:1) _(390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/` — div.aube-paliers > article.palier:nth-of-type(5) > p.palier-lien:nth-of-type(4) > a.lien-fleche « Voir le domaine » — 4.49:1 (minimum 4.5:1) _(390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/agenda` — div.conteneur.ag-mois-grille > div.calendrier:nth-of-type(2) > div.cal-grille > span.cal-jour.cal-jour--passe:nth-of-type(9) « 1 » — 3.96:1 (minimum 4.5:1) _(390×844 normal, 844×390 normal, 1366×768 normal, 390×844 sansWebgl)_
- **contraste insuffisant** — `/agenda` — div.conteneur.ag-mois-grille > div.calendrier:nth-of-type(2) > div.cal-grille > span.cal-jour.cal-jour--passe:nth-of-type(10) « 2 » — 3.96:1 (minimum 4.5:1) _(390×844 normal, 844×390 normal, 1366×768 normal, 390×844 sansWebgl)_

### photo faible affichée en grand (15)

- **photo faible affichée en grand** — `/` — section#debut > figure.media.ouv-media > picture > img « Lac de montagne à l'heure bleue, juste avant l'aub » — grok/accueil-ouverture (5/5, faible, 99 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/` — section#ame > figure.media.ame-media > picture > img « Une femme de dos, enveloppée d'un châle, face au l » — grok/accueil-ame (5/5, faible, 33 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/` — section#appel > figure.media.appel-media > picture > img « Le lac en plein matin, soleil levé au-dessus des m » — grok/accueil-appel (5/5, faible, 100 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal, 390×844 normal)_
- **photo faible affichée en grand** — `/` — section#debut > figure.media.ouv-media > picture > img « Lac de montagne à l'heure bleue, juste avant l'aub » — grok/accueil-ouverture (5/5, faible, 100 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/` — section#ame > figure.media.ame-media > picture > img « Une femme de dos, enveloppée d'un châle, face au l » — grok/accueil-ame (5/5, faible, 49 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/agenda` — section#debut > figure.media.ag-media > picture > img « Salle préparée pour une rencontre du soir : coussi » — grok/agenda-ouverture (4/5, faible, 47 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/domaines` — div.conteneur.dom-tete-grille > figure.media.dom-tete-media > picture > img « Brins d'herbe couverts de rosée, éclairés par le p » — grok/domaines-ouverture (4/5, faible, 63 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/domaines` — div.conteneur.dom-grille > figure.media.dom-media > picture > img « Séjour clair d'une maison de montagne, fenêtre ouv » — grok/domaine-lieu (4/5, faible, 36 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/domaines` — div.conteneur.dom-grille > figure.media.dom-media > picture > img « Sentier qui monte dans un alpage vers un col au le » — grok/domaine-mission (4/5, faible, 36 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/domaines` — div.conteneur.dom-tete-grille > figure.media.dom-tete-media > picture > img « Brins d'herbe couverts de rosée, éclairés par le p » — grok/domaines-ouverture (4/5, faible, 41 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/domaines` — div.conteneur.dom-grille > figure.media.dom-media > picture > img « Salle de soin au matin, table en lin et bol d'eau  » — grok/domaine-corps (4/5, faible, 42 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/domaines` — div.conteneur.dom-grille > figure.media.dom-media > picture > img « Séjour clair d'une maison de montagne, fenêtre ouv » — grok/domaine-lieu (4/5, faible, 88 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/domaines` — div.conteneur.dom-grille > figure.media.dom-media > picture > img « Table en chêne au matin : herbes fraîches, carafe  » — grok/domaine-alimentation (4/5, faible, 42 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/domaines` — div.conteneur.dom-grille > figure.media.dom-media > picture > img « Sentier qui monte dans un alpage vers un col au le » — grok/domaine-mission (4/5, faible, 88 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/domaines` — div.conteneur.dom-grille > figure.media.dom-media > picture > img « Rocher au-dessus d'une mer de nuages au lever du s » — grok/domaine-spiritualite (5/5, faible, 42 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_

### premier écran : information clé hors de l’écran (3)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.ouv-contenu.conteneur:nth-of-type(1) > p.ouv-actions:nth-of-type(3) > span.ouv-info « Happy 20's : tous les 20 du mois, à 20 h » _(320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/domaines` — section#debut > div.conteneur.dom-tete-grille > div.dom-tete-texte > ol.dom-index « votre corpsvotre lieu de vievotre alimentationvotr » _(844×390 normal)_
- **premier écran : information clé hors de l’écran** — `/domaines` — section#debut > div.conteneur.dom-tete-grille > div.dom-tete-texte > ol.dom-index « votre corps votre lieu de vie votre alimentation v » _(320×568 sansJs)_

### accessibilité (axe) : color-contrast (1)

- **accessibilité (axe) : color-contrast** — `/` — .actif > .palier-label.masque-ecran-tres-bas ; .actif > .palier-label:nth-child(5) ; a[href$="domaines#corps"] — Elements must meet minimum color contrast ratio thresholds _(390×844 normal, 1366×768 normal)_

### élément recouvert (1)

- **élément recouvert** — `/agenda` — section#debut > div.ag-panneau > h1.ag-titre « Happy 20's » — par section#debut > div.ag-panneau > p.ag-vingt:nth-of-type(2) « 20 » _(390×844 normal, 1366×768 normal)_

### accessibilité (axe) : aria-required-children (1)

- **accessibilité (axe) : aria-required-children** — `/agenda` — .cal-grille — Certain ARIA roles must contain particular children _(390×844 normal, 1366×768 normal)_

### accessibilité (axe) : aria-required-parent (1)

- **accessibilité (axe) : aria-required-parent** — `/agenda` — span[aria-label="lundi"] ; span[aria-label="mardi"] ; span[aria-label="mercredi"] — Certain ARIA roles must be contained by particular parents _(390×844 normal, 1366×768 normal)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/domaines` — div.conteneur.dom-tete-grille > div.dom-tete-texte > p:nth-of-type(3) > a.bouton « Trouver une praticienne » _(320×568 sansJs)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (15)

- **section sans visuel** — `/` — section#rendez-vous « HAPPY 20'S 20 Dimanche 20 décembre à 20 h Se retro » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansWebgl, 1366×768 normal, 390×844 normal, 844×390 normal)_
- **section sans visuel** — `/` — section#mots « Les mots de la 5D Le lexique du réseau compte une  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansWebgl, 1366×768 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/` — section#rendez-vous « HAPPY 20'S 20 Tous les 20 du mois à 20 h Se retrou » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/agenda` — section#ce-mois « Ce mois-ci Décembre 2026 Le 20, jour des Happy 20' » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 844×390 normal, 1366×768 normal, 390×844 sansWebgl)_
- **section sans visuel** — `/agenda` — section#toute-l-annee « Toute l'année Jeudi matin et samedi après-midi Séa » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs, 1366×768 normal, 390×844 sansWebgl)_
- **section sans visuel** — `/agenda` — section#deja-vecus « Déjà vécus 21 au 23 février 2025 Joÿa, l'Art de la » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs, 1366×768 normal, 390×844 sansWebgl)_
- **section sans visuel** — `/agenda` — section#organiser « Organiser un événement ? Le réseau vous aide à org » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs, 1366×768 normal, 390×844 sansWebgl)_
- **section sans visuel** — `/agenda` — section#ce-mois « Ce mois-ci Tous les 20 du mois Le 20, jour des Hap » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/contact` — section#coordonnees « Coordonnées 06 75 52 55 25 contact@auxameseveillee » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 844×390 normal, 1366×768 normal, 390×844 sansJs, 320×568 sansJs, 390×844 sansWebgl)_
- **section sans visuel** — `/contact` — section#ecrire « Votre message Une question, une praticienne à trou » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 844×390 normal, 1366×768 normal, 390×844 sansJs, 320×568 sansJs, 390×844 sansWebgl)_
- **section sans visuel** — `/domaines` — section#suite « Les praticiennes du réseau proposent un accompagne » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/praticiennes` — section#debut « Trouver la bonne personne Les praticiennes Six pra » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/praticiennes` — section#fiches « Fondatrice Céline Andreo Thérapeute psycho-corpore » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/praticiennes` — section#rejoindre « Vous accompagnez des âmes en chemin ? Le réseau ac » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/praticiennes` — section#debut « Trouver la bonne personne Les praticiennes Trouver » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal)_

### texte de contenu sous 13 px (ordinateur) (16)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#debut > figure.media.ouv-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#ame > figure.media.ame-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#appel > figure.media.appel-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > div.conteneur.introuvable-grille > figure.media.introuvable-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/agenda` — section#debut > figure.media.ag-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/domaines` — section#debut > div.conteneur.dom-tete-grille > figure.media.dom-tete-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/domaines` — section#corps > div.conteneur.dom-grille > figure.media.dom-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/domaines` — section#corps > div.conteneur.dom-grille > div.dom-details:nth-of-type(2) > p.dom-label:nth-of-type(2) « PRATICIENNES DU DOMAINE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/domaines` — section#lieu > div.conteneur.dom-grille > figure.media.dom-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/domaines` — section#lieu > div.conteneur.dom-grille > div.dom-details:nth-of-type(2) > p.dom-label:nth-of-type(2) « PRATICIENNES DU DOMAINE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/domaines` — section#alimentation > div.conteneur.dom-grille > figure.media.dom-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/domaines` — section#alimentation > div.conteneur.dom-grille > div.dom-details:nth-of-type(2) > p.dom-label:nth-of-type(2) « PRATICIENNES DU DOMAINE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/domaines` — section#mission > div.conteneur.dom-grille > figure.media.dom-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/domaines` — section#mission > div.conteneur.dom-grille > div.dom-details:nth-of-type(2) > p.dom-label:nth-of-type(2) « PRATICIENNES DU DOMAINE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/domaines` — section#spiritualite > div.conteneur.dom-grille > figure.media.dom-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/domaines` — section#spiritualite > div.conteneur.dom-grille > div.dom-details:nth-of-type(2) > p.dom-label:nth-of-type(2) « PRATICIENNES DU DOMAINE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

### typographie française (2)

- **typographie française** — `/` — section#debut > div.ouv-contenu.conteneur:nth-of-type(1) > p.ouv-actions:nth-of-type(3) > span.ouv-info « Prochaine Happy 20's : dimanche 20 décembre, 20 h » — espace insécable manquante avant ou après « : » _(1366×768 normal)_
- **typographie française** — `/agenda` — section#ce-mois > div.conteneur.ag-mois-grille > div.calendrier:nth-of-type(2) > p.cal-note « Le 20 à 20 h : Happy 20’s. Renseignements au 06 75 » — espace insécable manquante avant ou après « : » _(1366×768 normal)_

### ouverture : changement brusque (1)

- **ouverture : changement brusque** — `/domaines` — à 2233 ms (différence 21 %) (films/ouverture-domaines-1366.png) _(1366×768 film)_

### retour arrière : changement brusque (1)

- **retour arrière : changement brusque** — `/` — à 81 ms (différence 62 %) (films/retour-arrière-1366.png) _(1366×768 retour arrière)_

### retour avant : changement brusque (1)

- **retour avant : changement brusque** — `/praticiennes` — à 71 ms (différence 60 %) (films/retour-avant-1366.png) _(1366×768 retour avant)_

### fluidité (1)

- **fluidité** — `/` — 5 % d'images de plus de 50 ms _(1366×768 défilement à la molette, processeur ralenti 4 fois)_

### effet qui ne bouge pas au défilement (1)

- **effet qui ne bouge pas au défilement** — `/contact` — svg — trace : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_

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
- Audit rapide : étapes lourdes sur /, /agenda, /contact, /domaines, /praticiennes.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture / (1366×768) : 2556 ms depuis le premier octet
- Ouverture /agenda (1366×768) : 2486 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2472 ms depuis le premier octet
- Ouverture /domaines (1366×768) : 2454 ms depuis le premier octet
- film de l'ouverture /domaines 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /praticiennes (1366×768) : 2413 ms depuis le premier octet
- Ouverture / (390×844) : 2491 ms depuis le premier octet
- Ouverture /agenda (390×844) : 2459 ms depuis le premier octet
- Ouverture /contact (390×844) : 2420 ms depuis le premier octet
- Ouverture /domaines (390×844) : 2473 ms depuis le premier octet
- Ouverture /praticiennes (390×844) : 2442 ms depuis le premier octet
- Bords de l’écran : 401 images d’intro, 30 de voile et 115 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Changements de hauteur /agenda : aucun effet ScrollTrigger, rien à recalculer.
- Changements de hauteur /contact : aucun effet ScrollTrigger, rien à recalculer.
- Changements de hauteur /praticiennes : aucun effet ScrollTrigger, rien à recalculer.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /agenda : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /domaines : aucune section épinglée ou plein écran.
- Tient dans l'écran /praticiennes : aucune section épinglée ou plein écran.
- Fluidité /agenda 1366×768 (molette) : 0 % d'images lentes sur 187, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 134, tâche la plus longue 0 ms
- Fluidité /domaines 1366×768 (molette) : 0 % d'images lentes sur 400, tâche la plus longue 0 ms
- Fluidité /praticiennes 1366×768 (molette) : 0 % d'images lentes sur 132, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1375, tâche la plus longue 0 ms
- Fluidité /agenda 390×844 (doigt) : 0 % d'images lentes sur 1351, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1342, tâche la plus longue 0 ms
- Fluidité /domaines 390×844 (doigt) : 0 % d'images lentes sur 1346, tâche la plus longue 0 ms
- Fluidité /praticiennes 390×844 (doigt) : 0 % d'images lentes sur 1339, tâche la plus longue 0 ms
- mouvement / 1366×768 : 8 section(s) sur 8 bougent au défilement
- mouvement /agenda 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement /contact 1366×768 : 2 section(s) sur 3 bougent au défilement
- mouvement /domaines 1366×768 : 6 section(s) sur 7 bougent au défilement
- mouvement /praticiennes 1366×768 : 1 section(s) sur 3 bougent au défilement
- mouvement / 390×844 : 8 section(s) sur 8 bougent au défilement
- mouvement /agenda 390×844 : 5 section(s) sur 5 bougent au défilement
- mouvement /contact 390×844 : 2 section(s) sur 3 bougent au défilement
- mouvement /domaines 390×844 : 6 section(s) sur 7 bougent au défilement
- mouvement /praticiennes 390×844 : 1 section(s) sur 3 bougent au défilement
- Vitesse / : 0.42 s de calcul au chargement (téléphone ralenti).
- Vitesse /agenda : 0.33 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.24 s de calcul au chargement (téléphone ralenti).
- Vitesse /domaines : 0.33 s de calcul au chargement (téléphone ralenti).
- Vitesse /praticiennes : 0.25 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --seulement=fichiers,mesures
```
