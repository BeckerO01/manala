import './styles/tokens.css';
import './styles/base.css';
import './sections/nav.css';
import './sections/hero.css';
import './sections/cat.css';
import './sections/feed.css';
import './sections/foot.css';
import './sections/paineis.css';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { troca as makeTroca } from './motion/troca.js';
import { smoothScroll } from './motion/smooth.js';
import { paineis as makePaineis } from './motion/paineis.js';
import { sacola as makeSacola } from './motion/sacola.js';
import { hero as makeHero } from './motion/hero.js';
import { catalogo } from './motion/catalogo.js';
import { feed } from './motion/feed.js';
import { textos } from './motion/textos.js';
import { scrollbar } from './motion/scrollbar.js';
import { nav } from './motion/nav.js';
import { loader } from './motion/loader.js';

gsap.registerPlugin(ScrollTrigger);
window.__booted = true;

const html = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FAMILY = '"Jost"';
const fonts = Promise.all(['300', '400', '500'].map((w) => document.fonts.load(`${w} 40px ${FAMILY}`)).concat([document.fonts.load('400 40px "Cormorant Garamond"'), document.fonts.load('italic 400 40px "Cormorant Garamond"')])).catch(() => {});

function navOffset() {
  return document.querySelector('.nav').getBoundingClientRect().height;
}
function targetY(sel) {
  const el = document.querySelector(sel);
  if (!el) return null;
  if (sel === '#topo') return 0;
  const anchor = sel === '#catalogo' ? el.querySelector('.cat__head') : el;
  return anchor.getBoundingClientRect().top + scrollY - navOffset() - (sel === '#catalogo' ? 22 : 0);
}

fonts.then(() => {
  const troca = makeTroca({ reduced });
  const lenis = reduced ? null : smoothScroll();
  const panels = makePaineis({ lenis });
  const bag = makeSacola({ reduced, panels });
  const hero = makeHero({ reduced });
  catalogo({ reduced, bag });
  feed({ reduced });
  textos({ reduced });
  html.classList.add('motion-ready');
  requestAnimationFrame(() => requestAnimationFrame(() => html.classList.remove('is-booting')));
  scrollbar({ lenis });
  nav({ lenis });

  document.fonts.ready.then(() => ScrollTrigger.refresh());

  // âncoras internas: Lenis 1,6 s e fecha o painel aberto
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const y = targetY(a.getAttribute('href'));
    if (y == null) return;
    e.preventDefault();
    panels.close();
    if (lenis) lenis.scrollTo(y, { duration: 1.6 });
    else scrollTo(0, y);
    history.replaceState(null, '', a.getAttribute('href') === '#topo' ? location.pathname : a.getAttribute('href'));
  });

  if (location.hash && document.querySelector(location.hash)) {
    html.classList.remove('is-loading');
    document.querySelector('.loader')?.remove();
    history.scrollRestoration = 'manual';
    const go = () => { const y = targetY(location.hash); if (lenis) lenis.scrollTo(y, { immediate: true, force: true }); else scrollTo(0, y); };
    go();
    requestAnimationFrame(go);
    hero.show();
    document.fonts.ready.then(() => { ScrollTrigger.refresh(); go(); });
  } else {
    loader({ lenis, onReveal: () => hero.in() });
  }

  const first = document.querySelector('.hero__f img');
  troca.arrive(Promise.all([fonts, first.decode ? first.decode().catch(() => {}) : null]));
});
