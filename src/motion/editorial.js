// Efeitos da landing: galeria horizontal presa ao scroll e a cortina das âncoras.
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

// Cortina das âncoras: o chocolate sobe e cobre a tela, a página pula e a cortina sai por cima.
export function cortina({ reduced }) {
  const el = document.querySelector('.cortina');
  return (go) => {
    if (reduced || !el) { go(); return; }
    gsap.timeline()
      .set(el, { y: 0, yPercent: 100, visibility: 'visible' })
      .to(el, { yPercent: 0, duration: 0.6, ease: 'power3.inOut' })
      .add(go)
      .to(el, { yPercent: -100, duration: 0.7, ease: 'power3.inOut' }, '+=0.12')
      .set(el, { visibility: 'hidden' });
  };
}
