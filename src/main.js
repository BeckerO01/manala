import './styles/tokens.css';
import './styles/base.css';
import './sections/nav.css';
import './sections/hero.css';
import './sections/cat.css';
import './sections/feed.css';
import './sections/foot.css';
import './sections/lp.css';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { smoothScroll } from './motion/smooth.js';
import { hero as makeHero } from './motion/hero.js';
import { galeria, manifesto, editorial, cursor, cortina as makeCortina } from './motion/editorial.js';
import { feed } from './motion/feed.js';
import { textos } from './motion/textos.js';
import { scrubTexto } from './motion/scrubtexto.js';
import { scrollbar } from './motion/scrollbar.js';
import { nav } from './motion/nav.js';
import { loader } from './motion/loader.js';

gsap.registerPlugin(ScrollTrigger);
window.__booted = true;

const html = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fonts = Promise.all(['300', '400', '500'].map((w) => document.fonts.load(`${w} 40px "Jost"`)).concat([document.fonts.load('400 40px "Cormorant Garamond"'), document.fonts.load('italic 400 40px "Cormorant Garamond"')])).catch(() => {});

const navOffset = () => document.querySelector('.nav').getBoundingClientRect().height;
function targetY(sel) {
  if (sel === '#topo') return 0;
  const el = document.querySelector(sel);
  if (!el) return null;
  return el.getBoundingClientRect().top + scrollY - navOffset();
}

fonts.then(() => {
  const hero = makeHero({ reduced });
  galeria({ reduced });
  manifesto({ reduced });
  editorial({ reduced });
  cursor({ reduced });
  const lenis = reduced ? null : smoothScroll();
  const curtain = makeCortina({ reduced });
  feed({ reduced });
  textos({ reduced });
  scrubTexto({ reduced });
  html.classList.add('motion-ready');
  requestAnimationFrame(() => requestAnimationFrame(() => html.classList.remove('is-booting')));
  scrollbar({ lenis });
  nav({ lenis });
  document.fonts.ready.then(() => ScrollTrigger.refresh());

  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const y = targetY(a.getAttribute('href'));
    if (y == null) return;
    e.preventDefault();
    const jump = () => { const yy = targetY(a.getAttribute('href')); if (lenis) lenis.scrollTo(yy, { immediate: true, force: true }); else scrollTo(0, yy); ScrollTrigger.update(); };
    if (Math.abs(y - scrollY) < innerHeight * 1.2) { if (lenis) lenis.scrollTo(y, { duration: 1.4 }); else scrollTo(0, y); }
    else curtain(jump);
    history.replaceState(null, '', a.getAttribute('href') === '#topo' ? location.pathname : a.getAttribute('href'));
  });

  if (location.hash && document.querySelector(location.hash)) {
    html.classList.remove('is-loading');
    document.querySelector('.loader')?.remove();
    history.scrollRestoration = 'manual';
    const go = () => { const y = targetY(location.hash); if (lenis) lenis.scrollTo(y, { immediate: true, force: true }); else scrollTo(0, y); };
    go(); requestAnimationFrame(go);
    hero.show();
    document.fonts.ready.then(() => { ScrollTrigger.refresh(); go(); });
  } else {
    loader({ lenis, onReveal: () => hero.in() });
  }
});
