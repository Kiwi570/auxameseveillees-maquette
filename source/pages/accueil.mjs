/* Accueil : une journée qui commence. La nuit au bord du lac (ouverture), puis le moment de l'accueil :
   le jour se lève sur les cinq domaines (data-moment), puis les praticiennes, les rendez-vous, les mots, le réseau,
   et l'appel final en plein jour. */
import { html, brut } from '../../outils/gabarit.mjs';
import { symbole, rayonsSoleil } from '../gabarits/commun.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'grok/accueil-ouverture-1280.webp' };

/* Étoiles du moment : positions fixes (pseudo-aléatoires), dans le haut du ciel. */
const ETOILES = Array.from({ length: 46 }, (_, i) => {
  const x = ((i * 73.13) % 100).toFixed(2), y = ((i * 37.7 + (i % 7) * 11) % 52).toFixed(2), r = (0.9 + (i % 4) * 0.45).toFixed(2);
  return `<circle cx="${x}%" cy="${y}%" r="${r}" style="--d:${(i % 9) * 0.4}s"/>`;
}).join('');

export default (c) => {
  const P = Object.fromEntries(c.donnees.praticiennes.map((p) => [p.slug, p]));
  const D = c.donnees.domaines;
  const nomsDomaine = (d) => c.donnees.praticiennes.filter((p) => p.domaines.includes(d.cle));
  return html`
<section class="ouv ecran" id="debut">
  ${c.media({ nom: 'grok/accueil-ouverture', alt: c.s('accueil.ouverture.alt'), cadrage: '66% 48%', cadrageMobile: '64% 49%', priorite: true, classe: 'ouv-media', sizes: '100vw', attrs: 'data-fx="onde"' })}
  <div class="ouv-contenu conteneur">
    <p class="ouv-surtitre masque-ecran-bas" data-anime="gsap">${c.t('accueil.ouverture.surtitre')}</p>
    <h1 class="ouv-titre" data-anime="gsap"><span class="ouv-ligne">${c.t('accueil.ouverture.titre')}</span></h1>
    <p class="ouv-texte masque-ecran-tres-bas" data-anime="gsap">${c.t('accueil.ouverture.texte')}</p>
    <p class="ouv-actions" data-anime="gsap">
      ${c.lien('praticiennes', { classe: 'bouton', texte: c.t('accueil.ouverture.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      <span class="ouv-info" data-info-cle data-prochain-20>${c.t('accueil.ouverture.info')}</span>
    </p>
  </div>
  <div class="ouv-soleil" data-iris-centre aria-hidden="true">
    <span class="ouv-lueur" data-effet="lueur" data-souris></span>
    ${symbole('ouv-symbole')}
  </div>
</section>

<section class="ame" id="ame">
  ${c.media({ nom: 'grok/accueil-ame', alt: c.s('accueil.ame.alt'), cadrage: '50% 45%', classe: 'ame-media', sizes: '(max-width: 760px) 100vw, 42vw', ratio: '4 / 5', attrs: 'data-anime="rideau"' })}
  <div class="ame-texte">
    <h2 data-anime="lignes">${c.t('accueil.ame.titre')}</h2>
    <p class="ame-grand" data-anime data-eveil>${c.t('accueil.ame.texte1')}</p>
    <p data-anime>${c.t('accueil.ame.texte2')}</p>
    <div class="ame-incarner" data-anime>
      <p class="ame-incarner-titre">${c.t('accueil.ame.incarner')}</p>
      <p>${c.t('accueil.ame.incarnerTexte')}</p>
    </div>
  </div>
</section>

<section class="aube" id="aube" data-moment data-scene data-entete-cache aria-labelledby="aube-titre">
  <div class="aube-cadre" data-collant>
    <div class="aube-scene" aria-hidden="true">
      <div class="ciel ciel--nuit"></div><div class="ciel ciel--bleue"></div><div class="ciel ciel--aurore"></div><div class="ciel ciel--jour"></div>
      <svg class="aube-etoiles" width="100%" height="100%">${brut(ETOILES)}</svg>
      <div class="aube-soleil" data-effet="aube"><span class="aube-halo"></span>${rayonsSoleil('aube-rayons')}<span class="aube-disque"></span></div>
      <svg class="aube-monts" viewBox="0 0 1600 420" preserveAspectRatio="xMidYMax slice">
        <path class="mont mont--loin" fill="currentColor" d="M0 230 L120 170 L210 196 L330 120 L430 168 L520 140 L640 86 L760 150 L880 122 L1000 170 L1090 118 L1210 64 L1330 140 L1450 112 L1600 176 L1600 420 L0 420Z"/>
        <path class="mont mont--moyen" fill="currentColor" d="M0 290 L140 232 L260 262 L380 206 L520 268 L660 224 L800 276 L940 238 L1080 286 L1200 250 L1340 290 L1470 246 L1600 280 L1600 420 L0 420Z"/>
        <path class="mont mont--pres" fill="currentColor" d="M0 330 C 180 300 300 318 460 304 S 780 330 960 316 S 1300 300 1600 322 L1600 420 L0 420Z"/>
      </svg>
      <div class="aube-brume"></div>
      <div class="aube-lac"><span class="aube-reflet"></span><span class="aube-rides"></span></div>
    </div>
    <div class="aube-panneau">
      <p class="aube-surtitre">${c.t('accueil.aube.surtitre')}</p>
      <h2 class="aube-prendre" id="aube-titre">${c.t('accueil.aube.prendre')}</h2>
      <div class="aube-paliers">
        ${D.map((d, i) => {
          const ps = nomsDomaine(d);
          return html`<article class="palier${i === 0 ? ' actif' : ''}" data-palier="${i}">
          <h3 class="palier-titre">${d.titre}</h3>
          <p class="palier-intro">${d.court}</p>
          <p class="palier-label masque-ecran-tres-bas">${c.t('accueil.aube.pratiques')}</p>
          <ul class="puces masque-ecran-tres-bas">${d.pratiques.map((p) => html`<li>${p.nom}</li>`)}</ul>
          <p class="palier-label">${c.t('accueil.aube.avec')}</p>
          ${ps.length ? html`<ul class="palier-avec">${ps.map((p) => html`<li>${c.lien('praticiennes', { params: `praticienne=${p.slug}`, texte: p.nom.split(' ')[0] })}</li>`)}</ul>` : html`<p class="palier-avec">${c.t('accueil.aube.personne')}</p>`}
          <p class="palier-lien">${c.lien('domaines', { ancre: d.cle, classe: 'lien-fleche', texte: c.t('accueil.aube.voir') })}</p>
        </article>`;
        })}
      </div>
    </div>
    <nav class="aube-rail" aria-label="${c.s('accueil.aube.surtitre')}">
      <ol>${D.map((d, i) => html`<li><button type="button" data-aube-aller="${i}"${i === 0 ? brut(' aria-current="step"') : ''}><span class="rail-rond rail-rond--${i}"></span><span class="rail-nom">${d.titre}</span></button></li>`)}</ol>
    </nav>
  </div>
</section>

<section class="equipe" id="praticiennes">
  <div class="conteneur equipe-tete">
    <h2 data-anime="lignes">${c.t('accueil.praticiennes.titre')}</h2>
    <p data-anime>${c.t('accueil.praticiennes.texte')}</p>
  </div>
  <ul class="conteneur equipe-grille" data-anime="cascade">
    ${c.donnees.praticiennes.map((p) => html`<li class="equipe-carte">
      <a href="${c.url('praticiennes', '', `praticienne=${p.slug}`)}" data-libelle="${c.libelle('praticiennes')}" aria-label="${c.s('annuaire.ouvrir', { nom: p.nom })}" data-survol="incline" data-survol-force="4">
        ${c.media({ nom: p.slug, alt: '', cadrage: '50% 30%', classe: 'equipe-photo', sizes: '(max-width: 760px) 46vw, 22vw', ratio: '4 / 5', attrs: 'data-effet="rayons"' })}
        <span class="equipe-nom">${p.nom}</span>
        <span class="equipe-metier">${p.metier}</span>
        <span class="equipe-ville">${p.ville}</span>
      </a>
    </li>`)}
  </ul>
  <p class="conteneur equipe-action">${c.lien('praticiennes', { classe: 'bouton bouton--contour', texte: c.t('accueil.praticiennes.action') })}</p>
</section>

<section class="rdv" id="rendez-vous">
  <div class="conteneur rdv-grille">
    <div class="rdv-date" data-anime>
      <p class="rdv-nom">Happy 20's</p>
      <div class="rdv-cadran">
        <svg class="rdv-anneau" viewBox="0 0 200 200" aria-hidden="true" data-superpose><circle class="rdv-anneau-fond" cx="100" cy="100" r="92" pathLength="100"/><circle class="rdv-anneau-trait" data-effet="compte" cx="100" cy="100" r="92" pathLength="100"/></svg>
        <p class="rdv-jour" aria-hidden="true">20</p>
      </div>
      <p class="rdv-dans" data-rdv-dans>${c.t('accueil.rendezvous.prochaine')}</p>
      <p class="rdv-quand"><span data-prochain-20-court>${c.t('accueil.rendezvous.prochaine')}</span> ${c.t('accueil.rendezvous.heure')}</p>
    </div>
    <div class="rdv-texte">
      <h2 data-anime="lignes">${c.t('accueil.rendezvous.titre')}</h2>
      <p data-anime>${c.t('accueil.rendezvous.texte')}</p>
      <div class="rdv-carte" data-anime>
        <p class="rdv-carte-titre">${c.t('accueil.rendezvous.seances')}</p>
        <p>${c.t('accueil.rendezvous.seancesTexte')}</p>
      </div>
      <p data-anime>${c.lien('agenda', { classe: 'bouton bouton--clair', texte: c.t('accueil.rendezvous.action') })}</p>
    </div>
  </div>
</section>

<section class="mots" id="mots">
  <div class="conteneur">
    <div class="mots-tete">
      <h2 data-anime="lignes">${c.t('accueil.mots.titre')}</h2>
      <p data-anime>${c.t('accueil.mots.texte')}</p>
    </div>
    <dl class="mots-liste" data-anime="cascade">
      ${c.donnees.lexique.map((m) => html`<div class="mot"><dt data-effet="mots">${m.mot}</dt><dd>${m.definition}</dd></div>`)}
    </dl>
  </div>
</section>

<section class="reseau" id="reseau">
  <div class="conteneur reseau-grille">
    ${c.media({ nom: 'celine-andreo', alt: c.s('annuaire.fondatrice') + ' : Céline Andreo', cadrage: '50% 30%', classe: 'reseau-photo', sizes: '(max-width: 760px) 60vw, 28vw', ratio: '4 / 5', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}
    <div class="reseau-texte">
      ${symbole('reseau-symbole')}
      <h2 data-anime="lignes">${c.t('accueil.reseau.titre')}</h2>
      <p data-anime>${c.t('accueil.reseau.texte')}</p>
      <p class="reseau-actions" data-anime>
        ${c.lien('contact', { params: 'sujet=rejoindre', ancre: 'ecrire', classe: 'bouton', texte: c.t('accueil.reseau.rejoindre') })}
        ${c.lien('praticiennes', { params: 'praticienne=celine-andreo', classe: 'lien-fleche', texte: c.t('accueil.reseau.fiche') })}
      </p>
    </div>
  </div>
</section>

<section class="appel" id="appel">
  ${c.media({ nom: 'grok/accueil-appel', alt: c.s('accueil.appel.alt'), cadrage: '60% 50%', classe: 'appel-media', sizes: '100vw', attrs: 'data-fx="zoom" data-fx-force="12"' })}
  <div class="appel-contenu conteneur">
    <h2 class="appel-titre" data-anime="lignes">${c.t('accueil.appel.titre')}</h2>
    <p data-anime>${c.t('accueil.appel.texte')}</p>
    <p class="appel-actions" data-anime>
      ${c.lien('praticiennes', { classe: 'bouton', texte: c.t('accueil.appel.action') })}
      ${c.lien('contact', { ancre: 'ecrire', classe: 'bouton bouton--contour', texte: c.t('accueil.appel.ecrire') })}
    </p>
  </div>
</section>
`;
};
