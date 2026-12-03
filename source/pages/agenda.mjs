/* Agenda : le prochain 20 en très grand (Happy 20's), à côté de la salle prête pour la rencontre ; le mois en calendrier
   (jours passés grisés, aujourd'hui repéré, calculés à l'heure de Paris) ; les rendez-vous de toute l'année ; les dates
   passées, marquées « Terminé ». */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'agenda', fichier: 'agenda', imagePartage: 'grok/agenda-ouverture-1280.webp' };

export default (c) => {
  const A = c.donnees.agenda;
  const P = Object.fromEntries(c.donnees.praticiennes.map((p) => [p.slug, p]));
  return html`
<section class="ag-tete tete" id="debut">
  <div class="ag-panneau">
    <p class="surtitre" data-anime="gsap">${c.t('agendaPage.surtitre')}</p>
    <h1 class="ag-titre" data-anime="gsap">Happy 20's</h1>
    <p class="ag-vingt" data-anime="gsap" data-iris-centre aria-hidden="true">20</p>
    <p class="ag-mois" data-anime="gsap"><span data-prochain-20-court>${c.t('accueil.rendezvous.prochaine')}</span>, 20 h</p>
    <p class="ag-texte" data-anime="gsap">${c.t('agendaPage.texte')}</p>
    <p class="ag-actions" data-anime="gsap">${c.lien('contact', { params: 'sujet=rencontre', ancre: 'ecrire', classe: 'bouton', texte: c.t('agendaPage.action'), attrs: 'data-action-principale' })}
      <span class="ag-info" data-info-cle>${c.t('agendaPage.info')}</span></p>
  </div>
  ${c.media({ nom: 'grok/agenda-ouverture', alt: "Salle préparée pour une rencontre du soir : coussins en cercle, théière et lampes allumées", cadrage: '55% 55%', priorite: true, classe: 'ag-media', sizes: '(max-width: 760px) 100vw, 55vw', attrs: 'data-fx="zoom" data-fx-force="10"' })}
</section>

<section class="ag-mois-section" id="ce-mois">
  <div class="conteneur ag-mois-grille">
    <div>
      <h2 data-anime="lignes">${c.t('agendaPage.mois')}</h2>
      <p class="ag-mois-nom" data-prochain-20-mois>${c.t('accueil.rendezvous.prochaine')}</p>
      <p class="ag-legende">${c.t('agendaPage.legende')}</p>
    </div>
    <div class="calendrier" data-calendrier data-anime>
      <p class="calendrier-secours">${c.t('agendaPage.texte')}</p>
    </div>
  </div>
</section>

<section class="ag-reguliers" id="toute-l-annee">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('agendaPage.reguliers')}</h2>
    <ul class="ag-cartes" data-anime="cascade">
      ${A.reguliers.map((r) => html`<li class="ag-carte">
        <p class="ag-quand">${r.quand}</p>
        <h3>${r.titre}</h3>
        <p>${r.texte}</p>
        <p class="ag-ou">${r.ou}${r.prix ? html` · <strong>${r.prix}</strong>` : ''}</p>
        <p class="ag-carte-liens">
          ${r.praticienne ? c.lien('praticiennes', { params: `praticienne=${r.praticienne}`, classe: 'lien-fleche', texte: P[r.praticienne].nom }) : c.lien('contact', { params: 'sujet=question', ancre: 'ecrire', classe: 'lien-fleche', texte: c.t('agendaPage.voir') })}
          ${r.lien ? html`<a class="lien-fleche" href="${r.lien}" target="_blank" rel="noopener">${c.t('agendaPage.voir')}</a>` : ''}
        </p>
      </li>`)}
    </ul>
  </div>
</section>

<section class="ag-passes" id="deja-vecus">
  <div class="conteneur ag-passes-grille">
    <h2 data-anime="lignes">${c.t('agendaPage.passes')}</h2>
    <ol class="ag-liste">
      ${A.passes.map((e) => html`<li class="ag-passe">
        <p class="ag-passe-date"><time datetime="${e.date}">${e.dateTexte}</time></p>
        <div>
          <h3>${e.titre}</h3>
          <p>${e.texte}${e.ou ? html` <span class="ag-ou">${e.ou}</span>` : ''}</p>
        </div>
        <p class="ag-badge">${c.t('agendaPage.termine')}</p>
      </li>`)}
    </ol>
  </div>
</section>

<section class="ag-organiser" id="organiser">
  <div class="conteneur ag-organiser-grille">
    <h2 data-anime="lignes">${c.t('agendaPage.organiser')}</h2>
    <div>
      <p data-anime>${c.t('agendaPage.organiserTexte')}</p>
      <p data-anime><a class="bouton bouton--clair" href="tel:+33675525525">${c.t('agendaPage.appeler')}</a></p>
    </div>
  </div>
</section>
`;
};
