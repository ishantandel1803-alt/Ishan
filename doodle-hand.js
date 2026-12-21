/* ---------- Doodle hand: a hand-drawn pointer that pokes at CTAs on hover ----------
   Shows on: buttons (.btn, .cs-proto-btn), store badges (.pro-store, .cs-store),
   the Resume tab, and work cards (points at the card's arrow).
   Desktop only (hover + fine pointer). Reduced motion: appears without the poke.
------------------------------------------------------------------ */
(() => {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const TARGETS = '.btn, .cs-proto-btn, .pro-store, .cs-store, .tab[href$="resume.pdf"], .pro-card';
  const W = 46, GAP = 6;

  const hand = document.createElement('div');
  hand.className = 'doodle-hand';
  hand.setAttribute('aria-hidden', 'true');
  hand.innerHTML = `<svg viewBox="0 0 50 32" width="${W}" height="${Math.round(W * 32 / 50)}" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <g stroke="#1e1e20" stroke-width="1.7">
      <path d="M3.5 10.5 C3.2 15 3.4 20 3.8 24.5"/>
      <path d="M8 9.6 C10.5 8.2 14 7.6 17.6 8.6 C22 8.9 30 8.4 37.4 8.7 C40.6 8.9 40.8 13.1 37.6 13.3 C33 13.5 28 13.4 24.2 13.5" fill="#fbf8f3"/>
      <path d="M8 9.6 C7.6 14.5 7.7 20 8.2 25 C12 25.6 18 25.4 23.4 25.1 C26.4 24.8 26.4 21.2 23.8 21 C26.8 20.8 27.2 17.2 24.4 17 C27.2 16.8 27.4 13.6 24.2 13.5" fill="#fbf8f3"/>
      <path d="M17.6 8.6 C16.4 11 17.4 13.3 20.4 13.4"/>
      <path d="M23.8 21 L19.6 21.1 M24.4 17 L20 17.2"/>
    </g>
    <g stroke="#49a862" stroke-width="1.8">
      <path d="M43 5.2 L46.4 3"/><path d="M44 10.9 L48.2 10.9"/><path d="M43 16.6 L46.4 18.8"/>
    </g>
  </svg>`;
  document.body.appendChild(hand);

  let current = null;

  // The element the hand points at (a work card points at its arrow)
  const aim = (el) => (el.matches('.pro-card') ? el.querySelector('.pro-cta') || el : el);

  function place() {
    if (!current) return;
    const r = aim(current).getBoundingClientRect();
    const h = hand.offsetHeight;
    // Tabs and store badges sit side by side, so point down from above instead
    const down = current.matches('.tab, .pro-store, .cs-store');
    hand.classList.toggle('down', down);
    if (down) {
      hand.classList.remove('flip');
      hand.style.left = `${Math.round(r.left + r.width / 2 - W / 2)}px`;
      hand.style.top = `${Math.round(r.top - GAP - W / 2 - h / 2 - 6)}px`;
      return;
    }
    const roomLeft = r.left > W + GAP + 8;
    hand.classList.toggle('flip', !roomLeft);
    const x = roomLeft ? r.left - W - GAP : r.right + GAP;
    hand.style.left = `${Math.round(x)}px`;
    hand.style.top = `${Math.round(r.top + r.height / 2 - h / 2)}px`;
  }

  function show(el) {
    if (el === current) return;
    current = el;
    place();
    hand.classList.add('on');
  }

  function hide() {
    current = null;
    hand.classList.remove('on');
  }

  document.addEventListener('mouseover', (e) => {
    const el = e.target.closest(TARGETS);
    // On a card, a store badge wins over the card arrow
    if (el) show(el); else if (current) hide();
  });
  document.addEventListener('mouseleave', hide);

  // After a scroll the page moves under a still cursor: re-check what's under it
  let mx = -1, my = -1;
  document.addEventListener('mousemove', (e) => { mx = e.clientX; my = e.clientY; }, { passive: true });
  addEventListener('scroll', () => {
    if (!current) return;
    const under = mx < 0 ? null : document.elementFromPoint(mx, my);
    const el = under && under.closest(TARGETS);
    if (el) { current = null; show(el); } else hide();
  }, { passive: true });
  addEventListener('resize', place);
})();
