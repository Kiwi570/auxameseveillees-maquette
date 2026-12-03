/* Les cinq domaines : ouverture scindée (titre et index des domaines, rosée au premier soleil), puis un domaine par section,
   sur trois compositions qui alternent (image à côté, bandeau large, fond heure bleue). */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'domaines', fichier: 'domaines', imagePartage: 'grok/domaine-spiritualite-1600.webp' };

const MISE = ['cote', 'bandeau', 'cote cote--inverse', 'bandeau', 'nuit'];

export default (c) => {
  const P = Object.fromEntries(c.donnees.praticiennes.map((p) => [p.slug, p]));
  const D = c.donnees.domaines;
  return html`
<section class="dom-tete tete" id="debut">
  <div class="conteneur dom-tete-grille">
    <div class="dom-tete-texte">
      <p class="surtitre" data-anime="gsap">${c.t('domainesPage.surtitre')}</p>
      <h1 data-anime="gsap">${c.t('domainesPage.titre')}</h1>
      <p class="dom-intro" data-anime="gsap">${c.t('domainesPage.texte')}</p>
      <ol class="dom-index" data-anime="gsap" data-info-cle>
        ${D.map((d) => html`<li><a href="#${d.cle}" data-sans-transition>${d.titre}</a></li>`)}
      </ol>
      <p data-anime="gsap">${c.lien('praticiennes', { classe: 'bouton', texte: c.t('domainesPage.action'), attrs: 'data-action-principale' })}</p>
    </div>
    ${c.media({ nom: 'grok/domaines-ouverture', alt: "Brins d'herbe couverts de rosée, éclairés par le premier soleil", cadrage: '50% 50%', priorite: true, classe: 'dom-tete-media', sizes: '(max-width: 760px) 100vw, 44vw', ratio: '4 / 5', attrs: 'data-iris-centre data-fx="parallaxe" data-fx-force="8"' })}
  </div>
</section>

${D.map((d, i) => {
  const ps = c.donnees.praticiennes.filter((p) => p.domaines.includes(d.cle));
  const mise = MISE[i];
  const image = c.media({ nom: d.image, alt: c.s(`domainesPage.alt.${d.cle}`), cadrage: '50% 50%', classe: 'dom-media', sizes: mise === 'bandeau' ? '100vw' : '(max-width: 760px) 100vw, 46vw', attrs: mise === 'bandeau' ? 'data-fx="parallaxe" data-fx-force="12"' : 'data-anime="rideau"' });
  return html`<section class="dom dom--${mise.replace(' ', ' dom--')}" id="${d.cle}">
  <div class="conteneur dom-grille">
    ${image}
    <div class="dom-texte">
      <p class="surtitre">${c.t('accueil.aube.prendre')}</p>
      <h2 data-anime="lignes">${d.titre}</h2>
      <p class="dom-lead" data-anime>${d.intro}</p>
      <blockquote class="dom-citation" data-anime><p data-eveil>«&nbsp;${d.citation}&nbsp;»</p>${d.auteur ? html`<footer>${d.auteur}</footer>` : ''}</blockquote>
    </div>
    <div class="dom-details">
      <p class="dom-label">${c.t('domainesPage.pratiques')}</p>
      <dl class="dom-pratiques">
        ${d.pratiques.map((p) => html`<div><dt>${p.nom}</dt><dd>${p.definition}${(p.par.length || (p.autres || []).length) ? html` <span class="dom-par">· ${[...p.par.map((s) => P[s].nom), ...(p.autres || [])].join(', ')}</span>` : ''}</dd></div>`)}
      </dl>
      <p class="dom-label">${c.t('domainesPage.praticiennes')}</p>
      ${ps.length ? html`<ul class="dom-avec">${ps.map((p) => html`<li>${c.lien('praticiennes', { params: `praticienne=${p.slug}`, texte: p.nom })}</li>`)}</ul>
      <p>${c.lien('praticiennes', { params: `domaine=${d.cle}`, ancre: 'annuaire', classe: 'lien-fleche', texte: c.t('domainesPage.voirAnnuaire') })}</p>` : ''}
      ${d.appel ? html`<p class="dom-appel">${d.appel} ${c.lien('contact', { params: 'sujet=rejoindre', ancre: 'ecrire', classe: 'lien-fleche', texte: c.t('domainesPage.rejoindre') })}</p>` : ''}
    </div>
  </div>
</section>`;
})}

<section class="fin-courte" id="suite">
  <div class="conteneur fin-courte-grille">
    <p class="fin-courte-texte" data-anime>${c.t('commun.precaution')}</p>
    <p data-anime>${c.lien('praticiennes', { classe: 'bouton', texte: c.t('domainesPage.action') })}</p>
  </div>
</section>
`;
};
