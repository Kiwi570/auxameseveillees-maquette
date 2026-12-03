/* Contact : titre, statut « joignable » calculé à l'heure de Paris, et la carte du réseau dessinée (Annecy, Chambéry,
   Fayence, Fort-de-France) qui se trace ; puis coordonnées et horaires ; puis le formulaire simulé (objet prérempli
   par l'adresse : ?sujet=question|trouver|rejoindre|evenement|rencontre). */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'celine-andreo-480.webp' };

/* Projection simple : longitude 5,4 à 7,2 °E, latitude 46,3 à 43,3 °N, sur 420 × 720. */
const pt = (lat, lon) => [Math.round((lon - 5.4) / 1.8 * 420), Math.round((46.3 - lat) / 3 * 720)];
const VILLES = [
  { nom: 'Annecy', p: pt(45.899, 6.129), note: 'Le réseau est né ici', fort: true },
  { nom: 'Chambéry', p: pt(45.564, 5.918) },
  { nom: 'Fayence', p: pt(43.624, 6.694) },
];
const CARTE = (() => {
  const [ax, ay] = VILLES[0].p;
  const liens = VILLES.slice(1).map((v) => `<path data-fx-trait d="M${ax} ${ay} Q ${(ax + v.p[0]) / 2 + 40} ${(ay + v.p[1]) / 2} ${v.p[0]} ${v.p[1]}" />`).join('')
    + `<path data-fx-trait d="M${ax} ${ay} C 40 260, 10 420, 96 540" />`;
  const villes = VILLES.map((v) => `<g class="carte-ville${v.fort ? ' carte-ville--fort' : ''}" transform="translate(${v.p[0]} ${v.p[1]})"><circle r="${v.fort ? 9 : 6}"/><text x="16" y="7">${v.nom}</text>${v.note ? `<text class="carte-note" x="16" y="36">${v.note}</text>` : ''}</g>`).join('');
  return `<svg class="carte" viewBox="0 0 420 720" role="img" aria-label="Carte du réseau : Annecy, Chambéry, Fayence et Fort-de-France" data-fx="trace">
  <g class="carte-relief" fill="none">${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${-20 + i * 6} ${150 + i * 70} C 120 ${110 + i * 70}, 260 ${200 + i * 66}, 440 ${150 + i * 72}" />`).join('')}</g>
  <path class="carte-lac" d="M169 92 C 176 100, 186 112, 192 128 C 195 136, 189 138, 184 130 C 178 120, 170 108, 166 98 Z" />
  <path class="carte-lac" d="M107 118 C 110 128, 112 142, 111 156 C 109 160, 105 156, 104 148 C 103 136, 104 126, 107 118 Z" />
  <path class="carte-mer" d="M150 700 C 210 676, 260 694, 300 684 S 380 672, 440 690 L 440 740 L 150 740 Z" />
  <text class="carte-mer-nom" x="300" y="722">Méditerranée</text>
  <g class="carte-liens" fill="none">${liens}</g>
  ${villes}
  <g class="carte-lumieres" aria-hidden="true">${VILLES.slice(1).concat([{}]).map((_, i) => `<g class="carte-lumiere" data-effet="reseau-lumiere" data-lien="${i}"><circle r="13" class="carte-lumiere-halo"/><circle r="5"/></g>`).join('')}</g>
  <g class="carte-ile" transform="translate(96 590)"><circle r="56" /><path d="M-18 -20 C -6 -30, 12 -24, 16 -8 C 22 4, 14 20, 4 26 C -8 30, -20 18, -22 4 C -24 -6, -24 -14, -18 -20 Z" /><circle class="carte-point" cx="-6" cy="4" r="6" /><text x="-56" y="84">Fort-de-France</text><text class="carte-note" x="-56" y="106">Martinique</text></g>
</svg>`;
})();

export default (c) => html`
<section class="ct-tete tete" id="debut">
  <div class="conteneur ct-tete-grille">
    <div>
      <p class="surtitre" data-anime="gsap">${c.t('contactPage.surtitre')}</p>
      <h1 data-anime="gsap">${c.t('contactPage.titre')}</h1>
      <p class="ct-intro" data-anime="gsap">${c.t('contactPage.texte')}</p>
      <p class="ct-actions" data-anime="gsap"><a class="bouton" href="#ecrire" data-action-principale data-sans-transition>${c.t('contactPage.action')}</a>
        <span class="ct-statut" data-info-cle data-statut>${c.t('commun.horaires')}</span></p>
    </div>
    <figure class="ct-carte" data-iris-centre>
      ${brut(CARTE)}
      <figcaption>${c.t('contactPage.carteTexte')}</figcaption>
    </figure>
  </div>
</section>

<section class="ct-infos" id="coordonnees">
  <div class="conteneur ct-infos-grille" data-anime="cascade">
    <div class="ct-bloc">
      <h2>${c.t('contactPage.coordonnees')}</h2>
      <p class="ct-gros"><a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
      <p><a class="ct-email" href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></p>
      <p>${c.site.contact.adresse}</p>
    </div>
    <div class="ct-bloc">
      <h2>${c.t('contactPage.horairesTitre')}</h2>
      <dl class="ct-horaires">
        <div data-jour="1-5"><dt>${c.t('contactPage.lun')}</dt><dd>${c.t('contactPage.lunH')}</dd></div>
        <div data-jour="6"><dt>${c.t('contactPage.sam')}</dt><dd>${c.t('contactPage.samH')}</dd></div>
        <div data-jour="0"><dt>${c.t('contactPage.dim')}</dt><dd>${c.t('contactPage.dimH')}</dd></div>
      </dl>
    </div>
    <div class="ct-bloc ct-bloc--nuit">
      <h2>${c.t('pages.praticiennes.accroche')}</h2>
      <p>${c.t('annuaire.texte')}</p>
      <p>${c.lien('praticiennes', { classe: 'lien-fleche', texte: c.t('accueil.praticiennes.action') })}</p>
    </div>
  </div>
</section>

<section class="ct-form" id="ecrire">
  <div class="conteneur ct-form-grille">
    <div>
      <h2 data-anime="lignes">${c.t('contactPage.formTitre')}</h2>
      <p data-anime>${c.t('contactPage.texte')}</p>
      <p class="ct-precaution" data-anime>${c.t('commun.precaution')}</p>
    </div>
    <form data-formulaire class="formulaire" action="#" novalidate>
      <div class="champs-2">
        <div class="champ"><label for="f-prenom">${c.t('contactPage.prenom')}</label><input id="f-prenom" name="prenom" autocomplete="given-name" required></div>
        <div class="champ"><label for="f-nom">${c.t('contactPage.nom')}</label><input id="f-nom" name="nom" autocomplete="family-name"></div>
      </div>
      <div class="champ"><label for="f-email">${c.t('contactPage.email')}</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
      <div class="champ"><label for="f-sujet">${c.t('contactPage.objet')}</label>
        <select id="f-sujet" name="sujet">
          <option value="question" selected>${c.t('contactPage.objetQuestion')}</option>
          <option value="trouver">${c.t('contactPage.objetTrouver')}</option>
          <option value="rejoindre">${c.t('contactPage.objetRejoindre')}</option>
          <option value="evenement">${c.t('contactPage.objetEvenement')}</option>
          <option value="rencontre">${c.t('contactPage.objetRencontre')}</option>
        </select></div>
      <div class="champ"><label for="f-message">${c.t('contactPage.message')}</label><textarea id="f-message" name="message" rows="6" required></textarea></div>
      <p class="mention-donnees">${c.tb('contactPage.donnees')}</p>
      <button type="submit" class="bouton">${c.t('contactPage.envoyer')}</button>
      <p data-message-envoi role="status" tabindex="-1" hidden></p>
    </form>
  </div>
</section>
`;
