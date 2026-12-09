import './styles/tokens.css';
import './styles/base.css';
import './sections/nav.css';
import './sections/cat.css';
import './sections/paineis.css';
import './sections/peca.css';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { troca as makeTroca } from './motion/troca.js';
import { smoothScroll } from './motion/smooth.js';
import { paineis as makePaineis } from './motion/paineis.js';
import { sacola as makeSacola } from './motion/sacola.js';
import { catalogo } from './motion/catalogo.js';
import { scrollbar } from './motion/scrollbar.js';
import { EASE } from './motion/ease.js';

gsap.registerPlugin(ScrollTrigger);
window.__booted = true;

const html = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fonts = Promise.all(['300', '400', '500'].map((w) => document.fonts.load(`${w} 40px "Jost"`)).concat([document.fonts.load('400 40px "Cormorant Garamond"')])).catch(() => {});

const troca = makeTroca({ reduced });
const lenis = reduced ? null : smoothScroll();
const panels = makePaineis({ lenis });
const bag = makeSacola({ reduced, panels });
scrollbar({ lenis });
catalogo({ reduced, bag, sel: '.recs' });

const ins = [...document.querySelectorAll('[data-in]')];
if (!reduced) gsap.set(ins, { opacity: 0, y: 16 });
html.classList.add('motion-ready');
requestAnimationFrame(() => requestAnimationFrame(() => html.classList.remove('is-booting')));

const firstImg = document.querySelector('.peca__foto img');
const ready = Promise.all([fonts, firstImg.decode ? firstImg.decode().catch(() => {}) : null]);
ready.then(() => {
  ScrollTrigger.refresh();
  if (!reduced) gsap.to(ins, { opacity: 1, y: 0, duration: 1.1, ease: EASE.out, stagger: 0.05, clearProps: 'transform', delay: html.classList.contains('is-troca') ? 0.25 : 0 });
});
troca.arrive(ready);

// tamanho: a coluna e a barra do celular são o mesmo estado
const slug = document.body.dataset.slug;
const radios = [...document.querySelectorAll('input[name="tam"], input[name="tam-bar"]')];
let size = radios.find((r) => r.checked)?.value || null;
radios.forEach((r) => r.addEventListener('change', () => {
  size = r.value;
  radios.forEach((o) => { o.checked = o.value === size; });
  warn.textContent = '';
}));
const warn = document.querySelector('.peca__warn');
const sizesEls = [...document.querySelectorAll('.sizes')];
function add() {
  if (!size) {
    warn.textContent = 'Escolha o tamanho';
    sizesEls.forEach((s) => { s.classList.remove('is-shake'); void s.offsetWidth; s.classList.add('is-shake'); });
    return;
  }
  bag.add(slug, size);
}
document.querySelector('.peca__form').addEventListener('submit', (e) => { e.preventDefault(); add(); });
document.querySelector('.pbar__add').addEventListener('click', add);

// índice das fotos: acompanha a foto que está no meio da tela; clicar rola até ela
const fotos = [...document.querySelectorAll('.peca__foto')];
const idx = [...document.querySelectorAll('.peca__idx a')];
const dots = [...document.querySelectorAll('.pdots li')];
function mark() {
  const mid = innerHeight / 2;
  let on = 0;
  fotos.forEach((f, i) => { if (f.getBoundingClientRect().top < mid) on = i; });
  idx.forEach((a, i) => a.classList.toggle('is-on', i === on));
  dots.forEach((d, i) => d.classList.toggle('is-on', i === on));
}
if (lenis) lenis.on('scroll', mark); else addEventListener('scroll', mark, { passive: true });
mark();
idx.forEach((a) => a.addEventListener('click', (e) => {
  e.preventDefault();
  const f = fotos[+a.dataset.ir];
  const y = f.getBoundingClientRect().top + scrollY - document.querySelector('.pnav').offsetHeight;
  if (lenis) lenis.scrollTo(y, { duration: 1.2 }); else scrollTo(0, y);
}));
