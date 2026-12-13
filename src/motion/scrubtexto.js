// Texto que acende junto com o scroll: cada palavra começa apagada e ganha a cor conforme a página rola.
import { gsap } from 'gsap';

function wrapWords(node) {
  [...node.childNodes].forEach((n) => {
    if (n.nodeType === 3) {
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
        const s = document.createElement('span');
        s.className = 'w';
        s.textContent = part;
        frag.appendChild(s);
      });
      n.replaceWith(frag);
    } else if (n.nodeType === 1) wrapWords(n);
  });
}

export function scrubTexto({ reduced }) {
  document.querySelectorAll('[data-scrub]').forEach((el) => {
    if (reduced) return;
    wrapWords(el);
    const words = el.querySelectorAll('.w');
    gsap.fromTo(words, { opacity: 0.14, y: '0.18em', filter: 'blur(4px)' }, {
      opacity: 1, y: 0, filter: 'blur(0px)', ease: 'none', stagger: 0.12,
      scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 38%', scrub: 0.6 },
    });
  });
}
