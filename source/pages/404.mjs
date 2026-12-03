/* Page 404 aux couleurs du réseau. */
import { html } from '../../outils/gabarit.mjs';
export const page = { cle: '404', fichier: '404', partage: false };
export default (c) => html`
<section class="introuvable" id="debut">
  <div class="conteneur introuvable-grille">
    <div>
      <h1 data-anime="lignes">${c.t('introuvable.titre')}</h1>
      <p data-anime>${c.t('introuvable.texte')}</p>
      <p data-anime>${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })}</p>
    </div>
    ${c.media({ nom: 'grok/page-404', alt: c.s('introuvable.alt'), priorite: true, classe: 'introuvable-media', sizes: '(max-width: 760px) 100vw, 50vw', ratio: '3 / 2', attrs: 'data-iris-centre' })}
  </div>
</section>
`;
