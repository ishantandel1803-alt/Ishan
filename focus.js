/* ---------- Niche links: one site, three angles ----------
   Send the link that matches the role you're applying for:
     .../Ishan/?focus=fintech    (also the default for the plain link)
     .../Ishan/?focus=health
     .../Ishan/?focus=consumer
   The choice is remembered for the visit, so coming back from a case study keeps it.

   title     hero headline
   sub       line under the headline; [square brackets] mark the hand-drawn underline
   order     work cards to show first, by `company` from projects.js (the rest keep their order)
   industry  industry chip to show first on the hero card ('Fintech' | 'Healthtech' | 'Consumer')
------------------------------------------------------------------ */
const FOCUS = {
  fintech: {
    title: 'Product designer for fintech, building products people trust with their money.',
    sub: 'Payments at Aspora, investing at Zoth and property at PropFTX, from 0→1 at [early-stage startups.]',
    order: ['Aspora', 'Zoth.io', 'LookafterAI', 'W’supMate'],
    industry: 'Fintech',
  },
  health: {
    title: 'Product designer for health tech, building AI care that families can trust.',
    sub: 'I took LookAfter AI from zero to the App Store, with the trust and consent design I learned at [fintech startups.]',
    order: ['LookafterAI', 'DEcent', 'Aspora', 'Zoth.io'],
    industry: 'Healthtech',
  },
  consumer: {
    title: 'Product designer for consumer apps, from first idea to live in the store.',
    sub: 'I’ve shipped W’supMate and LookAfter AI on iOS and Android, and lifted referrals at [Aspora from 51% to 84%.]',
    order: ['W’supMate', 'LookafterAI', 'Aspora', 'Zoth.io'],
    industry: 'Consumer',
  },
};
const DEFAULT_FOCUS = 'fintech';

(() => {
  const fromUrl = new URLSearchParams(location.search).get('focus');
  let key = fromUrl && FOCUS[fromUrl.toLowerCase()] ? fromUrl.toLowerCase() : null;
  try {
    if (key) sessionStorage.setItem('focus', key);
    else key = FOCUS[sessionStorage.getItem('focus')] ? sessionStorage.getItem('focus') : null;
  } catch (e) { /* storage blocked: fall back to the default */ }
  key = key || DEFAULT_FOCUS;
  const f = FOCUS[key];
  document.documentElement.dataset.focus = key;

  // Reorder the work cards before script.js renders them
  if (typeof PROJECTS !== 'undefined') {
    const rank = (p) => { const i = f.order.indexOf(p.company); return i < 0 ? f.order.length : i; };
    const sorted = PROJECTS.map((p, i) => [p, i]).sort((a, b) => rank(a[0]) - rank(b[0]) || a[1] - b[1]).map((x) => x[0]);
    PROJECTS.splice(0, PROJECTS.length, ...sorted);
  }

  // Hero headline + subline (keeps the existing hand-drawn underline)
  const title = document.querySelector('.hero-title');
  if (title) title.textContent = f.title;
  const sub = document.querySelector('.hero-sub');
  const sketch = sub && sub.querySelector('.sketch');
  const m = f.sub.match(/^(.*)\[(.+)\](.*)$/);
  if (sub && sketch && m) {
    const svg = sketch.querySelector('svg');
    sketch.textContent = m[2];
    if (svg) sketch.appendChild(svg);
    sub.textContent = m[1];
    sub.appendChild(sketch);
    if (m[3]) sub.appendChild(document.createTextNode(m[3]));
  } else if (sub) sub.textContent = f.sub.replace(/[[\]]/g, '');

  // Put the focus industry first on the hero's "Industries" card
  const tpl = document.getElementById('card-content');
  const chips = tpl && [...tpl.content.querySelectorAll('.chips')].find((c) => /Healthtech/.test(c.textContent));
  if (chips) {
    let chip = [...chips.children].find((c) => c.textContent.trim().endsWith(f.industry));
    if (!chip && f.industry === 'Consumer') {
      chip = document.createElement('span');
      chip.className = 'chip';
      chip.innerHTML = '<span class="chip-ic">📱</span>Consumer';
    }
    if (chip) chips.prepend(chip);
  }

  document.title = `Ishan Tandel — Product Designer, ${{ fintech: 'Fintech', health: 'Health tech', consumer: 'Consumer apps' }[key]}`;
})();
