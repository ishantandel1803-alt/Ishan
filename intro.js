/* ---------- Opening animation ----------
   1. The kicker + headline appear word by word in the middle of the screen.
   2. They glide up to their real place in the hero.
   3. Everything else (subline, backed-by, tabs, card, nav) fades in.
   Plays once per visit (sessionStorage), skipped for reduced motion. The <head> sets html.intro
   before first paint so nothing flashes. Tweak timings in T below.
------------------------------------------------------------------ */
(() => {
  const root = document.documentElement;
  if (!root.classList.contains('intro')) return;
  const T = { word: 130, wordDur: 1100, hold: 1100, glide: 1600, rest: 1100 };   // ms (slow, calm pace per Ishan)
  const kicker = document.querySelector('.hero-kicker');
  const title = document.querySelector('.hero-title');
  if (!kicker || !title) { root.classList.remove('intro'); return; }

  // Wrap each word (and the italic accent as one piece) so they can rise in one by one
  const parts = [];
  [...title.childNodes].forEach((n) => {
    if (n.nodeType === 3) {
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach((w) => {
        if (!w) return;
        if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(w)); return; }
        const s = document.createElement('span'); s.className = 'iw'; s.textContent = w; frag.appendChild(s); parts.push(s);
      });
      n.replaceWith(frag);
    } else {
      const s = document.createElement('span'); s.className = 'iw'; n.replaceWith(s); s.appendChild(n); parts.push(s);
    }
  });

  const run = () => {
    window.scrollTo(0, 0);
    // Centre the kicker + headline group in the viewport
    const a = kicker.getBoundingClientRect(), b = title.getBoundingClientRect();
    // Big photo above the name in the opener; it shrinks into the small avatar as everything glides up
    const av = kicker.querySelector('.hero-avatar');
    const r = av && av.getBoundingClientRect();   // measure before anything moves
    const BIG = Math.min(132, innerHeight * 0.16), GAP = 22;
    const top = av ? a.top - BIG - GAP : a.top;
    const dy = innerHeight / 2 - (top + b.bottom) / 2;
    const dx = innerWidth / 2 - (a.left + a.right) / 2;   // the facts sit beside the kicker, so centre the kicker on its own
    kicker.style.transform = `translate(${dx}px, ${dy}px)`;
    title.style.transform = `translateY(${dy}px)`;
    if (av) {
      const tx = innerWidth / 2 - (r.left + r.width / 2 + dx);
      const ty = (a.top - GAP - BIG / 2) - (r.top + r.height / 2);
      av.style.transform = `translate(${tx}px, ${ty}px) scale(${BIG / r.width})`;
      av.style.opacity = 0;
    }
    kicker.style.opacity = 0;

    requestAnimationFrame(() => {
      root.classList.add('intro-go');
      kicker.style.transition = `opacity ${T.wordDur}ms ease, color 1400ms ease`; kicker.style.opacity = 1;
      if (av) { av.style.transition = `opacity ${T.wordDur}ms ease`; av.style.opacity = 1; }
      parts.forEach((p, i) => { p.style.transitionDelay = 150 + i * T.word + 'ms'; });
      const wordsDone = 150 + parts.length * T.word + T.wordDur;

      setTimeout(() => {
        root.classList.add('intro-light');   // green opener fades to the regular cream as the headline glides up
        if (av) { av.style.transition = `transform ${T.glide}ms cubic-bezier(.65,0,.25,1)`; av.style.transform = 'none'; }
        [kicker, title].forEach((el) => {
          el.style.transition = `transform ${T.glide}ms cubic-bezier(.65,0,.25,1), opacity ${T.wordDur}ms ease, color 1400ms ease, -webkit-text-stroke-color 1400ms ease`;
          el.style.transform = 'none';
        });
        setTimeout(() => root.classList.add('intro-rest'), T.glide * 0.55);
        setTimeout(() => {
          root.classList.remove('intro', 'intro-go', 'intro-rest', 'intro-light');
          [kicker, title].forEach((el) => { el.style.transition = el.style.transform = ''; });
          if (av) av.style.transition = av.style.transform = av.style.opacity = '';
          parts.forEach((p) => { p.style.transitionDelay = ''; });
          try { sessionStorage.setItem('introSeen', '1'); } catch (e) {}
        }, T.glide + T.rest + 200);
      }, wordsDone + T.hold);
    });
  };
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(run);
})();
