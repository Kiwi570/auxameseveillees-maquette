/* Praticiennes : l'annuaire d'abord. Titre, filtres (domaine, ville, gardés dans l'adresse), les portraits en arc
   comme un soleil qui se lève, puis la fiche de chacune dans un panneau (?praticienne=…). Sans JavaScript,
   les fiches sont listées sous l'annuaire et les cartes y mènent par leur ancre. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'praticiennes', fichier: 'praticiennes', imagePartage: 'marie-laure-guille-480.webp' };

export default (c) => {
  const P = c.donnees.praticiennes;
  const D = c.donnees.domaines;
  const villes = [...new Set(P.map((p) => p.ville))];
  const slugVille = (v) => v.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-');
  const nomDomaine = Object.fromEntries(D.map((d) => [d.cle, d.nom]));
  return html`
<section class="annu-tete tete" id="debut">
  <div class="conteneur annu-tete-grille">
    <div>
      <p class="surtitre" data-anime="gsap">${c.t('pages.praticiennes.accroche')}</p>
      <h1 data-anime="gsap">${c.t('annuaire.titre')}</h1>
    </div>
    <div>
      <p class="annu-intro" data-anime="gsap">${c.t('annuaire.texte')}</p>
      <p data-anime="gsap"><a class="bouton" href="#annuaire" data-action-principale data-sans-transition>${c.t('accueil.ouverture.action')}</a>
      <span class="annu-compte" data-info-cle data-annu-compte aria-live="polite">${c.t('annuaire.resultat', { n: P.length })}</span></p>
    </div>
  </div>
</section>

<section class="annu" id="annuaire" aria-label="${c.s('annuaire.titre')}">
  <div class="conteneur">
    <div class="annu-filtres" role="group" aria-label="${c.s('annuaire.filtres')}">
      <div class="filtre-ligne">
        <span class="filtre-titre">${c.t('annuaire.domaine')}</span>
        <div class="filtre-choix">
          <button type="button" data-filtre-domaine="" aria-pressed="true">${c.t('annuaire.tous')}</button>
          ${D.map((d) => html`<button type="button" data-filtre-domaine="${d.cle}" aria-pressed="false">${d.nom}</button>`)}
        </div>
      </div>
      <div class="filtre-ligne">
        <span class="filtre-titre">${c.t('annuaire.ville')}</span>
        <div class="filtre-choix">
          <button type="button" data-filtre-ville="" aria-pressed="true">${c.t('annuaire.toutes')}</button>
          ${villes.map((v) => html`<button type="button" data-filtre-ville="${slugVille(v)}" aria-pressed="false">${v}</button>`)}
        </div>
      </div>
    </div>
    <ul class="annu-grille">
      ${P.map((p, i) => html`<li class="annu-carte" data-carte data-domaines="${p.domaines.join(' ')}" data-ville="${slugVille(p.ville)}" style="--i:${i}"${i === 0 ? '' : ''}>
        <a href="#fiche-${p.slug}" data-ouvrir-fiche="${p.slug}" data-sans-transition aria-label="${c.s('annuaire.ouvrir', { nom: p.nom })}">
          ${c.media({ nom: p.slug, alt: '', cadrage: '50% 30%', classe: 'annu-photo', sizes: '(max-width: 760px) 46vw, 16vw', ratio: '4 / 5', priorite: i < 3, attrs: i === 0 ? 'data-iris-centre' : '' })}
          <span class="annu-nom">${p.nom}</span>
          <span class="annu-metier">${p.metier}</span>
          <span class="annu-ville">${p.ville}</span>
        </a>
      </li>`)}
    </ul>
    <div class="annu-vide" data-annu-vide hidden>
      <p>${c.t('annuaire.aucune')}</p>
      <p>${c.lien('contact', { params: 'sujet=rejoindre', ancre: 'ecrire', classe: 'lien-fleche', texte: c.t('annuaire.aucuneAction') })}</p>
    </div>
    <p class="annu-tarifs">${c.t('annuaire.tarifs')} ${c.t('commun.precaution')}</p>
  </div>
</section>

<section class="fiches" id="fiches" aria-label="Fiches des praticiennes">
  <div class="conteneur">
    ${P.map((p) => html`<article class="fiche" id="fiche-${p.slug}" data-fiche="${p.slug}" aria-labelledby="fiche-titre-${p.slug}">
      <div class="fiche-corps">
        ${p.fondatrice ? html`<p class="fiche-badge">${c.t('annuaire.fondatrice')}</p>` : ''}
        <h2 class="fiche-nom" id="fiche-titre-${p.slug}">${p.nom}</h2>
        <p class="fiche-metier">${p.metier}</p>
        <p class="fiche-lieu">${p.lieu}</p>
        <blockquote class="fiche-citation"><p>«&nbsp;${p.citation}&nbsp;»</p></blockquote>
        <p>${p.texte}</p>
        <p class="fiche-label">${c.t('annuaire.pratiques')}</p>
        <ul class="puces">${p.pratiques.map((x) => html`<li>${x}</li>`)}</ul>
        <p class="fiche-domaines">${p.domaines.map((d, j) => html`${j ? ' · ' : ''}${c.lien('domaines', { ancre: d, texte: nomDomaine[d] })}`)}</p>
        ${p.formations.length ? html`<p class="fiche-label">${c.t('annuaire.formations')}</p><ul class="fiche-formations">${p.formations.map((x) => html`<li>${x}</li>`)}</ul>` : ''}
        ${p.creneaux ? html`<p class="fiche-label">${c.t('annuaire.creneaux')}</p><p>${p.creneaux}</p>` : ''}
        <div class="fiche-contact">
          <a class="bouton" href="tel:${p.telephoneLien}">${c.t('commun.appeler')} ${p.telephone}</a>
          <a class="fiche-email" href="mailto:${p.email}">${p.email}</a>
          ${p.liens.map((l) => html`<a class="lien-fleche" href="${l.url}" target="_blank" rel="noopener">${l.texte}</a>`)}
        </div>
        <p class="fiche-note">${c.t('annuaire.tarifs')}</p>
      </div>
    </article>`)}
  </div>
</section>

<div class="tiroir" data-tiroir data-recouvrement hidden>
  <div class="tiroir-fond" data-fermer-fiche></div>
  <div class="tiroir-panneau" role="dialog" aria-modal="true" aria-label="Fiche" tabindex="-1">
    <button type="button" class="tiroir-fermer" data-fermer-fiche>${c.t('annuaire.fermer')}</button>
    <div class="tiroir-contenu" data-tiroir-contenu></div>
  </div>
</div>

<section class="rejoindre" id="rejoindre">
  <div class="conteneur rejoindre-grille">
    <h2 data-anime="lignes">${c.t('annuaire.rejoindreTitre')}</h2>
    <div>
      <p data-anime>${c.t('annuaire.rejoindreTexte')}</p>
      <p data-anime>${c.lien('contact', { params: 'sujet=rejoindre', ancre: 'ecrire', classe: 'bouton', texte: c.t('annuaire.rejoindre') })}</p>
    </div>
  </div>
</section>
`;
};
