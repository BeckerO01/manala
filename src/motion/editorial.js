// Efeitos da landing: galeria horizontal presa ao scroll, manifesto correndo dentro de uma cortina chocolate,
// fotos editoriais com parallax e zoom, cursor próprio e a cortina das âncoras.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EASE } from './ease.js';

// Galeria: a trilha anda para o lado enquanto a seção fica presa. Criar antes do Lenis.
export function galeria({ reduced }) {
  const sec = document.querySelector('.hg');
  if (!sec || reduced) return;
  const track = sec.querySelector('.hg__track');
  const dist = () => Math.max(0, track.scrollWidth - innerWidth);
  const tween = gsap.to(track, {
    x: () => -dist(), ease: 'none',
    scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: true, invalidateOnRefresh: true, anticipatePin: 1 },
  });
  // cada foto dá um leve zoom para fora conforme atravessa a tela
  sec.querySelectorAll('.hg__img img').forEach((img) => {
    gsap.fromTo(img, { scale: 1.18 }, {
      scale: 1, ease: 'none',
      scrollTrigger: { trigger: img.parentElement, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
    });
  });
  // título e texto da galeria entram por tempo
  const intro = sec.querySelectorAll('.hg__intro > *');
  gsap.set(intro, { opacity: 0, y: 30 });
  ScrollTrigger.create({ trigger: sec, start: 'top 70%', onEnter: () => gsap.to(intro, { opacity: 1, y: 0, duration: 1.2, ease: EASE.out, stagger: 0.1 }), onLeaveBack: () => gsap.to(intro, { opacity: 0, y: 30, duration: 0.35, ease: EASE.in }) });
}

// Manifesto: a cortina chocolate sobe do pé enquanto a seção chega; as duas linhas correm em sentidos opostos.
export function manifesto({ reduced }) {
  const sec = document.querySelector('.manifesto');
  if (!sec || reduced) return;
  const box = sec.querySelector('.manifesto__in');
  gsap.fromTo(box, { clipPath: 'inset(22% 6% 0% 6% round 0px)' }, {
    clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none',
    scrollTrigger: { trigger: sec, start: 'top bottom', end: 'top 25%', scrub: true },
  });
  const [l1, l2] = sec.querySelectorAll('.mq span');
  gsap.fromTo(l1, { xPercent: 0 }, { xPercent: -38, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.fromTo(l2, { xPercent: -40 }, { xPercent: -2, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: true } });
}

// Fotos editoriais: a imagem desce mais devagar que a moldura e sai de um zoom leve.
export function editorial({ reduced }) {
  if (reduced) return;
  document.querySelectorAll('.ed').forEach((box, i) => {
    const img = box.querySelector('img');
    gsap.fromTo(img, { yPercent: -8, scale: 1.22 }, {
      yPercent: 8, scale: 1.04, ease: 'none',
      scrollTrigger: { trigger: box, start: 'top bottom', end: 'bottom top', scrub: true },
    });
    gsap.fromTo(box, { clipPath: 'inset(12% 0% 0% 0%)' }, {
      clipPath: 'inset(0% 0% 0% 0%)', ease: 'none',
      scrollTrigger: { trigger: box, start: 'top bottom', end: 'top 45%', scrub: true },
    });
  });
}

// Cursor: um ponto chocolate que segue o mouse; cresce com rótulo sobre as fotos e fica claro sobre o manifesto.
export function cursor({ reduced }) {
  const el = document.querySelector('.cursor');
  if (!el || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  document.documentElement.classList.add('has-cursor');
  const label = el.querySelector('.cursor__t');
  const dur = reduced ? 0.01 : 0.35;
  const xTo = gsap.quickTo(el, 'x', { duration: dur, ease: 'power3' });
  const yTo = gsap.quickTo(el, 'y', { duration: dur, ease: 'power3' });
  addEventListener('pointermove', (e) => {
    xTo(e.clientX); yTo(e.clientY);
    el.classList.add('is-on');
    const t = e.target.closest ? e.target : e.target.parentElement;
    const big = t.closest('[data-cursor]');
    const link = !big && t.closest('a, button');
    el.classList.toggle('is-big', !!big);
    el.classList.toggle('is-link', !!link);
    el.classList.toggle('is-dark', !!t.closest('.manifesto, .cortina'));
    if (big) label.textContent = big.dataset.cursor;
  }, { passive: true });
  document.addEventListener('pointerleave', () => el.classList.remove('is-on'));
}

// Cortina das âncoras: o chocolate sobe e cobre a tela, a página pula e a cortina sai por cima.
export function cortina({ reduced }) {
  const el = document.querySelector('.cortina');
  return (go) => {
    if (reduced || !el) { go(); return; }
    gsap.timeline()
      .set(el, { yPercent: 100 })
      .to(el, { yPercent: 0, duration: 0.6, ease: 'power3.inOut' })
      .add(go)
      .to(el, { yPercent: -100, duration: 0.7, ease: 'power3.inOut' }, '+=0.12');
  };
}
