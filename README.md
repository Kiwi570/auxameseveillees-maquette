# Aux Âmes Éveillées : maquette v1

Maquette du site du réseau Aux Âmes Éveillées (« 1er réseau 5D »), d'après www.auxameseveillees.fr.
Adresse prévue : https://auxameseveillees-maquette.vercel.app

## La direction : « L'aube sur le lac »

- Lait d'aube (fond #F8F1EA), heure bleue (#1D2742) pour l'ouverture, le moment, les rendez-vous et le pied de page, orange d'aurore (#B24C29) réservé aux boutons.
- Gloock en titres, Hanken Grotesk en texte, Josefin Sans fine pour le logotype. Le symbole du logo (soleil, axe aux quatre cercles, coupe) est redessiné en SVG : intro, en-tête, voile, favicon.
- Le moment de l'accueil : le visiteur fait se lever le jour sur le lac en descendant ; à chaque palier, un des cinq domaines s'éclaire avec ses pratiques et ses praticiennes. Le rail des cinq cercles reprend l'axe du logo.

## Pages

Accueil · Praticiennes (annuaire filtrable, fiche dans un panneau : `/praticiennes?praticienne=celine-andreo`) · Les cinq domaines · Agenda (le prochain 20, calendrier du mois, rendez-vous, dates passées) · Contact (statut « joignable », carte du réseau, formulaire simulé) · 404.

Pages du site actuel non reprises en v1 (possibles en v2) : Lexique complet (environ 120 mots), Blog et Actualités (« Focus de la semaine »), À propos (reprise en partie sur l'accueil).

## À fournir par le client (à compléter)

- **Mentions légales** : éditeur du site, directeur de la publication, SIRET ou statut (association, entreprise individuelle…), adresse du siège.
- **Hébergeur** : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (adresse vérifiée dans les documents juridiques de Vercel).
- **Politique de confidentialité** (RGPD) : responsable du traitement, usage des messages du formulaire, durée de conservation.
- **Crédits** : les images marquées « Illustration générée » viennent de Grok ; la mention reste sur le site final.
- **Assurances et qualifications** des praticiennes, si elles souhaitent les afficher.

### Retiré ou remplacé faute d'information

| Élément | Page | Ce que la maquette affiche |
|---|---|---|
| Tarifs des praticiennes (aucun publié) | Praticiennes | « Tarifs donnés par chaque praticienne au premier échange. » |
| Lieu, organisatrice et prix des Happy 20's | Accueil, Agenda | « Renseignements au 06 75 52 55 25 » |
| Dates de l'atelier « Parler de soi » | Agenda | « Dates sur demande » |
| Praticienne pour le feng shui, la naturopathie, l'hydrothérapie, la phytothérapie | Les cinq domaines | « Vous pratiquez… ? Rejoignez le réseau. » |
| Fiche d'Isabelle Roptin-Saillant (citée dans trois domaines, sans fiche) | Les cinq domaines | Son nom, sans titre ni fiche |
| Liens Facebook, Instagram et LinkedIn du réseau | Pied de page | Retirés : adresses à fournir |
| Âges des praticiennes | Praticiennes | Retirés |

### À confirmer

- Les domaines d'Isabelle Marini (corps, mission de vie) et de Sarah Depigny (mission de vie, corps) ont été déduits de leurs fiches.
- Isabelle Roptin-Saillant : « psychothérapeute » est un titre réglementé ; la maquette écrit seulement la pratique citée par le site.
- Les Happy 20's ont-ils toujours lieu le 20 de chaque mois à 20 h ?
- Portraits plus grands pour Audrey Cinti et Angélique Roland (les photos actuelles font 400 px de large), et un portrait de Céline Andreo sans ordinateur.

## Choix éditoriaux

- Aucune promesse de soin ni de résultat (douleurs, Alzheimer, autisme, « guérir », « nettoyage des mémoires cellulaires » ne sont pas repris). Une phrase figure dans l'annuaire, sur la page des domaines et dans le pied de page : les praticiennes proposent un accompagnement de bien-être, qui ne remplace pas un avis ni un traitement médical.
- L'article « Le jeûne hydrique » n'est pas repris (sujet de santé).
- Les formations de 2023 et le cycle Joÿa de 2025 sont marqués « Terminé ».

## Incohérences relevées sur le site actuel

- Nom du site resté « My Site » dans les aperçus de partage ; la fiche d'Isabelle Marini porte le titre et la description de Céline Andreo.
- Les liens e-mail de plusieurs fiches mènent à une autre adresse que celle affichée (contact@…, sacoame@outlook.fr).
- Isabelle Roptin-Saillant figure dans trois catégories mais pas dans « Nos professionnels ».
- Formations de 2023 présentées comme à venir ; dates sans année.
- « Contactez-moi » et « nous » mélangés ; « concience » dans une description ; aucune mention RGPD.

## Travailler sur la maquette

- Textes : `donnees/textes/fr.json` ; praticiennes, domaines, agenda, lexique : `donnees/*.json`. Puis `node outils/generer.mjs` (ne jamais modifier les pages `.html` à la main).
- Images : `plan-images.json`, puis le pipeline de la bibliothèque (`produire.mjs`, `partage.mjs`).
- Audit : `node _audit/audit.mjs` (rapport dans `_audit/rapport/rapport.md`).

## À la mise en ligne définitive

- Retirer : `noindex` (balise robots dans `source/gabarits/commun.mjs` et en-tête X-Robots-Tag dans `vercel.json`), le formulaire simulé (le brancher sur un vrai envoi), les mentions « à compléter » du pied de page, les phrases d'attente ci-dessus une fois les vraies informations reçues.
- Garder : la mention « Illustration générée » sur les images créées par IA.
