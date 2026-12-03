/* Parcours propres à Aux Âmes Éveillées : filtres de l'annuaire (gardés dans l'adresse), fiche en panneau
   (ouverture par lien profond, Échap, retour du focus), calendrier de l'agenda (jours passés, le 20), statut « joignable ». */
export default async function ({ contexte, attendrePret, attendre, BASE, R, T }) {
  const { ctx, page } = await contexte({ taille: T('390×844') });
  try {
    /* Filtres : domaine « lieu de vie » → seule Marie-Laure Guille ; ville Fayence → Isabelle Marini. */
    await page.goto(BASE + '/praticiennes?domaine=lieu', { waitUntil: 'load' });
    await attendrePret(page);
    let visibles = await page.$$eval('[data-carte]:not(.masquee)', (l) => l.map((c) => c.querySelector('.annu-nom').textContent.trim()));
    if (visibles.length !== 1 || visibles[0] !== 'Marie-Laure Guille') R.echec('annuaire', `filtre domaine=lieu : ${visibles.join(', ') || 'aucune'} au lieu de Marie-Laure Guille`, { page: '/praticiennes', taille: '390×844' });
    await page.click('button[data-filtre-domaine=""]');
    await page.click('button[data-filtre-ville="fayence"]');
    await attendre(400);
    visibles = await page.$$eval('[data-carte]:not(.masquee)', (l) => l.map((c) => c.querySelector('.annu-nom').textContent.trim()));
    if (visibles.join() !== 'Isabelle Marini') R.echec('annuaire', `filtre ville=fayence : ${visibles.join(', ')}`, { page: '/praticiennes', taille: '390×844' });
    if (!page.url().includes('ville=fayence')) R.echec('annuaire', 'le filtre n’est pas gardé dans l’adresse', { page: '/praticiennes' });
    const compte = await page.textContent('[data-annu-compte]');
    if (!/^1 praticienne$/.test(compte.trim())) R.echec('annuaire', `compteur « ${compte} »`, { page: '/praticiennes' });

    /* Fiche par lien profond, puis Échap et retour du focus. */
    await page.goto(BASE + '/praticiennes?praticienne=audrey-cinti', { waitUntil: 'load' });
    await attendrePret(page);
    await attendre(700);
    const ouverte = await page.evaluate(() => { const t = document.querySelector('[data-tiroir]'); return !t.hidden && t.classList.contains('ouvert') && /Audrey Cinti/.test(t.textContent); });
    if (!ouverte) R.echec('fiche', 'le lien ?praticienne=audrey-cinti n’ouvre pas sa fiche', { page: '/praticiennes', taille: '390×844' });
    await page.keyboard.press('Escape');
    await attendre(600);
    const fermee = await page.evaluate(() => document.querySelector('[data-tiroir]').hidden);
    if (!fermee) R.echec('fiche', 'Échap ne ferme pas la fiche', { page: '/praticiennes' });
    await page.click('[data-ouvrir-fiche="sarah-depigny"]');
    await attendre(600);
    await page.keyboard.press('Escape');
    await attendre(600);
    const focus = await page.evaluate(() => document.activeElement?.dataset?.ouvrirFiche || '');
    if (focus !== 'sarah-depigny') R.echec('fiche', `le focus ne revient pas sur la carte (« ${focus} »)`, { page: '/praticiennes' });

    /* Agenda : calendrier rendu, le 20 marqué, aucun jour à venir barré. */
    await page.goto(BASE + '/agenda', { waitUntil: 'load' });
    await attendrePret(page);
    const cal = await page.evaluate(() => {
      const j = [...document.querySelectorAll('.cal-jour')];
      const f = new Intl.DateTimeFormat('fr-FR', { timeZone: 'Europe/Paris', day: 'numeric' }).format(new Date());
      return { n: j.length, vingt: j.filter((x) => x.classList.contains('cal-jour--vingt')).map((x) => x.textContent), passesApres: j.filter((x) => x.classList.contains('cal-jour--passe') && +x.textContent >= +f).length };
    });
    if (cal.n < 28 || cal.vingt.join() !== '20') R.echec('agenda', `calendrier incomplet (${cal.n} jours, 20 : ${cal.vingt.join()})`, { page: '/agenda' });
    if (cal.passesApres) R.echec('agenda', `${cal.passesApres} jour(s) à venir marqués passés`, { page: '/agenda' });

    /* Contact : objet prérempli par l'adresse. */
    await page.goto(BASE + '/contact?sujet=rejoindre#ecrire', { waitUntil: 'load' });
    await attendrePret(page);
    const sujet = await page.$eval('#f-sujet', (s) => s.value);
    if (sujet !== 'rejoindre') R.echec('contact', `objet « ${sujet} » au lieu de rejoindre`, { page: '/contact' });
  } finally { await ctx.close(); }
}
