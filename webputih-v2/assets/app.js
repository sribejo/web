/* Buku Panduan Warvida — interaksi */
(() => {
  'use strict';

  const root = document.documentElement;
  const THEME_KEY = 'warvida-handbook-theme';

  /* ---------- tema ---------- */
  const stored = localStorage.getItem(THEME_KEY);
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = stored || (prefersDark ? 'dark' : 'light');

  document.getElementById('themeBtn')?.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    localStorage.setItem(THEME_KEY, next);
  });

  /* ---------- cetak ---------- */
  document.getElementById('printBtn')?.addEventListener('click', () => window.print());

  /* ---------- sidebar mobile ---------- */
  const sidebar = document.getElementById('sidebar');
  const menuBtn = document.getElementById('menuBtn');
  const scrim = document.getElementById('scrim');

  const setMenu = (open) => {
    sidebar?.classList.toggle('is-open', open);
    menuBtn?.setAttribute('aria-expanded', String(open));
    if (scrim) scrim.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
  };

  menuBtn?.addEventListener('click', () => setMenu(!sidebar?.classList.contains('is-open')));
  scrim?.addEventListener('click', () => setMenu(false));
  sidebar?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  /* ---------- progress bar ---------- */
  const bar = document.getElementById('progressBar');
  const onScroll = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    const pct = max > 0 ? (doc.scrollTop / max) * 100 : 0;
    if (bar) bar.style.width = pct.toFixed(2) + '%';
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);

  /* ---------- scroll-spy ---------- */
  const links = Array.from(document.querySelectorAll('.toc a'));
  const targets = links
    .map((a) => {
      const id = a.getAttribute('href')?.slice(1);
      const el = id ? document.getElementById(id) : null;
      return el ? { link: a, el } : null;
    })
    .filter(Boolean);

  const setActive = (link) => {
    links.forEach((l) => l.classList.toggle('is-active', l === link));
  };

  if ('IntersectionObserver' in window && targets.length) {
    const visible = new Map();

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const hit = targets.find((t) => t.el === entry.target);
        if (!hit) return;
        if (entry.isIntersecting) visible.set(entry.target.id, entry.boundingClientRect.top);
        else visible.delete(entry.target.id);
      });

      if (visible.size) {
        const topId = [...visible.entries()].sort((a, b) => a[1] - b[1])[0][0];
        const hit = targets.find((t) => t.el.id === topId);
        if (hit) setActive(hit.link);
      }
    }, { rootMargin: '-15% 0px -70% 0px', threshold: 0 });

    targets.forEach((t) => io.observe(t.el));
  }

  /* ---------- tahun ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
