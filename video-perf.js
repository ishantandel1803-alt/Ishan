/* Play autoplay videos only while they're on screen, pause them when not.
   Covers videos added later (work cards, folders). Videos without autoplay (e.g. folder slides) are left to their own code. */
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    const v = e.target;
    if (e.isIntersecting) { if (!reduced) v.play().catch(() => {}); } else v.pause();
  }), { rootMargin: '200px 0px' });
  const watch = (root) => root.querySelectorAll('video[autoplay]:not([data-vp])').forEach((v) => {
    v.dataset.vp = '1'; v.removeAttribute('autoplay'); v.pause(); io.observe(v);
  });
  const start = () => { watch(document); new MutationObserver(() => watch(document)).observe(document.body, { childList: true, subtree: true }); };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', start) : start();
})();
