// Texto que se preenche junto com o scroll: as palavras começam num tom claro e ganham a cor final uma a uma,
// como tinta correndo pela frase. Sem desfoque e sem deslocamento.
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
    const finals = [...words].map((w) => getComputedStyle(w).color);
    gsap.set(words, { color: '#e4d6c6' });
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true } });
    words.forEach((w, i) => tl.to(w, { color: finals[i], duration: 1, ease: 'none' }, i * 0.5));
  });
}
