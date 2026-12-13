// Coleção: as fotos saem do desfoque em cascata quando a grade chega na tela.
import { gsap } from 'gsap';
import { onReach } from './reveal.js';
import { EASE } from './ease.js';

export function looks({ reduced }) {
  const grid = document.querySelector('.looks');
  if (!grid || reduced) return;
  const items = [...grid.children];
  gsap.set(items, { opacity: 0 });
  onReach(grid, {
    start: 'top 85%',
    enter: () => gsap.fromTo(items, { opacity: 0, filter: 'blur(14px)', y: 24 }, { opacity: 1, filter: 'blur(0px)', y: 0, duration: 1.2, ease: EASE.out, stagger: 0.1, overwrite: true, clearProps: 'filter,transform' }),
    leave: () => gsap.to(items, { opacity: 0, duration: 0.3, ease: EASE.in, overwrite: true }),
  });
}
