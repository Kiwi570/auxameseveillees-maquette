/* Effets propres à Aux Âmes Éveillées. Le socle gère l'ouverture, les transitions, l'en-tête, le menu, les boucles,
   les mesures et la bibliothèque d'effets (posés par attributs dans les pages).
   Effets du plan : « aube » (le moment de l'accueil : le jour se lève sur les cinq domaines) et « lueur »
   (la lueur du soleil de l'ouverture, qui suit doucement la souris et grandit quand on quitte la nuit). */
import { demarrer, versObjet } from './socle/index.js?v=1';

const gsap = window.gsap;
const ST = window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ——— Le prochain 20 (Happy 20's, tous les 20 du mois à 20 h), à l'heure de Paris. Une seule fonction pour toute la page. ——— */
function maintenantParis() {
  const f = new Intl.DateTimeFormat('fr-FR', { timeZone: 'Europe/Paris', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hour12: false });
  const o = Object.fromEntries(f.formatToParts(new Date()).map((p) => [p.type, p.value]));
  return { a: +o.year, m: +o.month - 1, j: +o.day, h: +o.hour % 24, min: +o.minute };
}
export function prochain20() {
  const n = maintenantParis();
  let a = n.a, m = n.m;
  if (n.j > 20 || (n.j === 20 && n.h >= 22)) { m += 1; if (m > 11) { m = 0; a += 1; } }
  const d = new Date(Date.UTC(a, m, 20, 12));
  const jour = new Intl.DateTimeFormat('fr-FR', { weekday: 'long', timeZone: 'UTC' }).format(d);
  const mois = new Intl.DateTimeFormat('fr-FR', { month: 'long', timeZone: 'UTC' }).format(d);
  return { date: d, annee: a, mois: m, texte: `${jour} 20 ${mois}`, aujourdhui: n.j === 20 && n.m === m && n.a === a, maintenant: n };
}
function afficherProchain20() {
  const p = prochain20();
  const maj = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  $$('[data-prochain-20]').forEach((el) => { el.textContent = p.aujourdhui ? "Happy 20's\u00a0: ce soir, 20\u00a0h" : `Prochaine Happy 20's\u00a0: ${p.texte}, 20\u00a0h`; });
  $$('[data-prochain-20-court]').forEach((el) => { el.textContent = p.aujourdhui ? 'Ce soir' : maj(p.texte); });
  $$('[data-prochain-20-mois]').forEach((el) => { el.textContent = maj(new Intl.DateTimeFormat('fr-FR', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(p.date)); });
  return p;
}

/* ——— Le moment de l'accueil : le jour se lève sur le lac, un domaine par palier. ——— */
function aube() {
  const s = $('.aube');
  if (!s || !gsap || !ST) return;
  const scene = $('.aube-scene', s);
  const paliers = $$('.palier', s);
  const boutons = $$('[data-aube-aller]', s);
  const n = paliers.length;
  const debut = 0.03, pas = (1 - debut - 0.06) / n;   // zone morte au début, dernier palier tenu jusqu'à la fin
  let courant = 0;
  const choisir = (i) => {
    if (i === courant) return;
    courant = i;
    paliers.forEach((p, k) => p.classList.toggle('actif', k === i));
    boutons.forEach((b, k) => (k === i ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')));
  };
  const indice = (p) => Math.max(0, Math.min(n - 1, Math.floor((p - debut) / pas)));
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: s, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true,
      onUpdate: (self) => choisir(indice(self.progress)),
      onRefresh: (self) => choisir(indice(self.progress)),
    },
  });
  const h = () => scene.clientHeight;
  tl.fromTo('.ciel--bleue', { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0)
    .fromTo('.ciel--aurore', { opacity: 0 }, { opacity: 1, duration: 0.32 }, 0.24)
    .fromTo('.ciel--jour', { opacity: 0 }, { opacity: 1, duration: 0.36 }, 0.58)
    .fromTo('.aube-etoiles', { opacity: 1 }, { opacity: 0, duration: 0.5 }, 0)
    .fromTo('.aube-soleil', { y: () => h() * 0.16, scale: 1.15 }, { y: () => -h() * 0.36, scale: 0.85, duration: 1 }, 0)
    .fromTo('.aube-halo', { opacity: 0.25 }, { opacity: 1, duration: 0.6 }, 0.15)
    .fromTo('.aube-rayons', { opacity: 0, rotate: -12 }, { opacity: 0.9, rotate: 6, duration: 0.6 }, 0.4)
    .fromTo('.aube-brume', { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.2)
    .fromTo('.mont--loin', { color: '#2C355C' }, { color: '#A9B8D0', duration: 0.85 }, 0.1)
    .fromTo('.mont--moyen', { color: '#222B4E' }, { color: '#7689A8', duration: 0.85 }, 0.1)
    .fromTo('.mont--pres', { color: '#161D38' }, { color: '#44587B', duration: 0.85 }, 0.1)
    .fromTo('.aube-lac', { '--jour-lac': 0 }, { '--jour-lac': 1, duration: 0.7 }, 0.3)
    .fromTo('.aube-reflet', { opacity: 0, scaleY: 0.25 }, { opacity: 1, scaleY: 1, duration: 0.6 }, 0.22);
  /* Le rail : un cercle par domaine, qui mène au milieu de son palier. */
  boutons.forEach((b, i) => b.addEventListener('click', () => {
    const st = tl.scrollTrigger;
    const y = st.start + (st.end - st.start) * (debut + pas * (i + 0.45));
    window.scrollTo({ top: Math.round(y), behavior: 'instant' });
  }));
}

/* ——— La lueur du soleil de l'ouverture : suit doucement la souris, grandit au défilement. ——— */
function lueur() {
  const el = $('.ouv-lueur');
  if (!el || !gsap) return;
  const ouv = el.closest('.ouv');
  if (ST) gsap.fromTo(el, { scale: 1 }, { scale: 1.7, ease: 'none', scrollTrigger: { trigger: ouv, start: 'top top', end: 'bottom top', scrub: true } });
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const vx = gsap.quickTo(el, 'x', { duration: 1.1, ease: 'power3.out' });
  const vy = gsap.quickTo(el, 'y', { duration: 1.1, ease: 'power3.out' });
  ouv.addEventListener('pointermove', (e) => {
    const r = ouv.getBoundingClientRect();
    vx(((e.clientX - r.left) / r.width - 0.5) * 60);
    vy(((e.clientY - r.top) / r.height - 0.5) * 40);
  });
  ouv.addEventListener('pointerleave', () => { vx(0); vy(0); });
}

/* ——— Intro (accueil et toutes les pages) : une étoile dans la nuit, le logo qui se lève, puis il glisse jusqu'à l'objet
   d'ouverture de la page et le panneau s'ouvre en cercle depuis lui (versObjet). ——— */
function intro() {
  if (!gsap) return null;
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl.fromTo('.ouverture-symbole .symbole-point', { scale: 0, transformOrigin: '263px 220px' }, { scale: 1, duration: 0.35 }, 0.05)
    .fromTo('.ouverture-symbole .symbole-rayons', { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.6 }, 0.2)
    .fromTo('.ouverture-symbole :is(.symbole-axe, .symbole-disque)', { opacity: 0 }, { opacity: 1, duration: 0.45 }, 0.35)
    .fromTo('.ouverture-panneau :is(.ouverture-nom, .ouverture-ligne)', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.08 }, 0.4)
    .to('.ouverture-panneau :is(.ouverture-nom, .ouverture-ligne)', { opacity: 0, duration: 0.25 }, 0.9);
  versObjet(tl, { a: 1.0 });
  entreePage(tl, 1.55);
  return tl;
}
/* Arrivée des textes du premier écran de chaque page (data-anime="gsap") : dans l'intro, ou pendant le retrait du voile. */
const PREMIER = '.ouv [data-anime="gsap"], .tete [data-anime="gsap"]';
function entreePage(tl, t) {
  const els = $$(PREMIER);
  if (!els.length) return;
  const f = () => gsap.fromTo(els, { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.09, ease: 'power3.out', overwrite: true });
  if (tl) tl.call(f, null, t); else f();
}


/* ——— Annuaire : filtres gardés dans l'adresse, fiche dans un panneau (?praticienne=…). ——— */
function annuaire() {
  const grille = $('.annu-grille');
  if (!grille) return;
  const cartes = $$('[data-carte]', grille);
  const compte = $('[data-annu-compte]');
  const vide = $('[data-annu-vide]');
  const bD = $$('button[data-filtre-domaine]'), bV = $$('button[data-filtre-ville]');
  const url = new URL(location.href);
  let domaine = url.searchParams.get('domaine') || '', ville = url.searchParams.get('ville') || '';
  if (!bD.some((b) => b.dataset.filtreDomaine === domaine)) domaine = '';
  if (!bV.some((b) => b.dataset.filtreVille === ville)) ville = '';
  const appliquer = (premier) => {
    bD.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filtreDomaine === domaine)));
    bV.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filtreVille === ville)));
    let n = 0;
    cartes.forEach((c) => {
      const ok = (!domaine || c.dataset.domaines.split(' ').includes(domaine)) && (!ville || c.dataset.ville === ville);
      c.classList.toggle('masquee', !ok);
      if (ok) { n++; if (!premier && gsap) gsap.fromTo(c, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, delay: n * 0.04, ease: 'power3.out', clearProps: 'transform' }); }
    });
    grille.classList.toggle('filtree', !!(domaine || ville));
    if (compte) compte.textContent = `${n} praticienne${n > 1 ? 's' : ''}`;
    if (vide) vide.hidden = n > 0;
    const u = new URL(location.href);
    domaine ? u.searchParams.set('domaine', domaine) : u.searchParams.delete('domaine');
    ville ? u.searchParams.set('ville', ville) : u.searchParams.delete('ville');
    if (!premier) history.replaceState(history.state, '', u);
    if (!premier && ST) requestAnimationFrame(() => ST.refresh());
  };
  bD.forEach((b) => b.addEventListener('click', () => { domaine = b.dataset.filtreDomaine; appliquer(false); }));
  bV.forEach((b) => b.addEventListener('click', () => { ville = b.dataset.filtreVille; appliquer(false); }));
  appliquer(true);

  /* Panneau de la fiche. */
  const tiroir = $('[data-tiroir]');
  if (!tiroir) return;
  const panneau = $('.tiroir-panneau', tiroir), contenu = $('[data-tiroir-contenu]', tiroir);
  let retour = null, ouverte = null;
  const focusables = () => $$('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', panneau).filter((e) => e.offsetParent !== null);
  const ouvrir = (slug, depuis, pousser = true) => {
    const fiche = $(`[data-fiche="${slug}"]`);
    if (!fiche) return;
    retour = depuis || document.activeElement;
    ouverte = slug;
    contenu.replaceChildren(fiche.cloneNode(true));
    const f = $('.fiche', contenu); f.removeAttribute('id');
    const fig = $(`[data-ouvrir-fiche="${slug}"] .media`);
    if (fig) { const im = fig.cloneNode(true); im.classList.add('fiche-photo'); im.removeAttribute('data-iris-centre'); f.prepend(im); }
    panneau.setAttribute('aria-labelledby', `fiche-titre-${slug}`);
    $$('[id]', contenu).forEach((e) => { if (e.id.startsWith('fiche-titre-')) return; e.removeAttribute('id'); });
    tiroir.hidden = false;
    document.documentElement.classList.add('defilement-bloque');
    requestAnimationFrame(() => { tiroir.classList.add('ouvert'); panneau.scrollTop = 0; panneau.focus({ preventScroll: true }); });
    if (pousser) { const u = new URL(location.href); u.searchParams.set('praticienne', slug); u.hash = ''; history.replaceState(history.state, '', u); }
  };
  const fermer = () => {
    if (!ouverte) return;
    ouverte = null;
    tiroir.classList.remove('ouvert');
    document.documentElement.classList.remove('defilement-bloque');
    setTimeout(() => { if (!ouverte) { tiroir.hidden = true; contenu.replaceChildren(); } }, 450);
    const u = new URL(location.href); u.searchParams.delete('praticienne'); history.replaceState(history.state, '', u);
    if (retour && retour.focus) retour.focus({ preventScroll: true });
  };
  $$('[data-ouvrir-fiche]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); ouvrir(a.dataset.ouvrirFiche, a); }));
  $$('[data-fermer-fiche]', tiroir).forEach((b) => b.addEventListener('click', fermer));
  document.addEventListener('keydown', (e) => {
    if (!ouverte) return;
    if (e.key === 'Escape') { e.preventDefault(); fermer(); return; }
    if (e.key === 'Tab') {
      const fs = focusables(); if (!fs.length) return;
      const premier = fs[0], dernier = fs[fs.length - 1];
      if (e.shiftKey && (document.activeElement === premier || document.activeElement === panneau)) { e.preventDefault(); dernier.focus(); }
      else if (!e.shiftKey && document.activeElement === dernier) { e.preventDefault(); premier.focus(); }
    }
  });
  const demande = url.searchParams.get('praticienne') || (location.hash.startsWith('#fiche-') ? location.hash.slice(7) : '');
  if (demande && $(`[data-fiche="${demande}"]`)) window.addEventListener('socle:pret', () => ouvrir(demande, $(`[data-ouvrir-fiche="${demande}"]`), false), { once: true });
  window.__ouvrirFiche = (s) => ouvrir(s, $(`[data-ouvrir-fiche="${s}"]`), false);
}

/* ——— Calendrier du mois (heure de Paris) : jours passés barrés, aujourd'hui repéré, le 20 marqué. ——— */
function calendrier() {
  const el = $('[data-calendrier]');
  if (!el) return;
  const p = prochain20();
  const n = p.maintenant;
  const a = p.annee, m = p.mois;
  const premier = new Date(Date.UTC(a, m, 1)).getUTCDay();   // 0 = dimanche
  const decale = (premier + 6) % 7;
  const jours = new Date(Date.UTC(a, m + 1, 0)).getUTCDate();
  const memeMois = n.a === a && n.m === m;
  const entetes = 'Lu,Ma,Me,Je,Ve,Sa,Di'.split(',');
  let h = '<div class="cal-grille" aria-hidden="true">';
  h += entetes.map((e) => `<span class="cal-tete">${e}</span>`).join('');
  h += '<span></span>'.repeat(decale);
  for (let j = 1; j <= jours; j++) {
    const passe = memeMois && j < n.j, auj = memeMois && j === n.j;
    const cls = ['cal-jour', passe ? 'cal-jour--passe' : '', auj ? 'cal-jour--auj' : '', j === 20 ? 'cal-jour--vingt' : ''].filter(Boolean).join(' ');
    h += `<span class="${cls}">${j}</span>`;
  }
  h += `</div><p class="cal-note">Happy 20’s le ${p.texte} à 20 h. Renseignements au 06 75 52 55 25.</p>`;
  el.innerHTML = h;
}

/* ——— Statut « joignable » (lundi–vendredi 10 h–17 h, samedi 10 h–12 h, heure de Paris).
   Aucun statut les jours fériés : le réseau n'a pas donné ses horaires pour ces jours-là. ——— */
function paques(a) {
  const f = Math.floor, g = a % 19, c = f(a / 100), h = (c - f(c / 4) - f((8 * c + 13) / 25) + 19 * g + 15) % 30;
  const i = h - f(h / 28) * (1 - f(29 / (h + 1)) * f((21 - g) / 11)), j = (a + f(a / 4) + i + 2 - c + f(c / 4)) % 7;
  const l = i - j, mois = 3 + f((l + 40) / 44), jour = l + 28 - 31 * f(mois / 4);
  return Date.UTC(a, mois - 1, jour);
}
function ferie(a, m, j) {
  const fixes = ['0-1', '4-1', '4-8', '6-14', '7-15', '10-1', '10-11', '11-25'];
  if (fixes.includes(`${m}-${j}`)) return true;
  const p = paques(a), jourMs = 86400000, t = Date.UTC(a, m, j);
  return [1, 39, 50].some((d) => p + d * jourMs === t);
}
function statut() {
  const el = $('[data-statut]');
  if (!el) return;
  const n = maintenantParis();
  const jsem = new Date(Date.UTC(n.a, n.m, n.j)).getUTCDay();
  $$('.ct-horaires [data-jour]').forEach((d) => {
    const r = d.dataset.jour; const ok = r === String(jsem) || (r === '1-5' && jsem >= 1 && jsem <= 5);
    d.classList.toggle('aujourdhui', ok);
  });
  if (ferie(n.a, n.m, n.j)) return;
  const plage = (js) => (js >= 1 && js <= 5 ? [10, 17] : js === 6 ? [10, 12] : null);
  const t = n.h + n.min / 60, p = plage(jsem);
  if (p && t >= p[0] && t < p[1]) { el.textContent = `Joignable maintenant, jusqu'à ${p[1]} h`; el.classList.add('ouvert'); return; }
  const noms = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
  for (let k = (p && t < p[0]) ? 0 : 1; k < 8; k++) {
    const d = new Date(Date.UTC(n.a, n.m, n.j + k));
    const js = d.getUTCDay(), pl = plage(js);
    if (!pl || ferie(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate())) continue;
    const quand = k === 0 ? "aujourd'hui" : k === 1 ? 'demain' : noms[js];
    el.textContent = `Joignable ${quand} dès ${pl[0]} h`;
    return;
  }
}

demarrer({
  preparer() {
    afficherProchain20();
    aube();
    lueur();
    annuaire();
    calendrier();
    statut();
    window.dispatchEvent(new CustomEvent('site:preparer'));
  },
  jouer: intro,
  etatFinal() {
    if (!gsap) return;
    gsap.set($$(PREMIER), { clearProps: 'transform,opacity' });
    gsap.set($$(PREMIER), { opacity: 1 });
  },
  arrivee() { if (gsap) gsap.delayedCall(0.12, () => entreePage(null)); },
});
