// Gera, a partir de src/data/pecas.js:
//   - a grade do catálogo dentro do index.html (entre <!-- grade:inicio --> e <!-- grade:fim -->)
//   - os painéis (sacola, busca, conta, ajuda), os mesmos no início e nas peças (entre <!-- paineis:... -->)
//   - uma página estática por peça em peca/<slug>/index.html (endereço próprio que abre direto em qualquer hospedagem:
//     /peca/moletom-ziper-osso/ é uma pasta com index.html, sem rewrite nem .htaccess)
// Roda sozinho antes do dev e do build (package.json: predev/prebuild). Uso manual: node scripts/paginas.mjs
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { PECAS, ENTREGA, COLECAO, money } from '../src/data/pecas.js';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const total = String(PECAS.length).padStart(2, '0');

// ---------- grade ----------
const card = (p) => `        <li class="card" data-slug="${p.slug}">
          <div class="card__media">
            <a class="card__fig" href="${p.url}" data-troca aria-label="${esc(p.nome)}, ${money(p.preco)}">
              <img class="card__img card__img--1" src="/img/grade/${p.slug}-modelo.webp" alt="${esc(p.alt)}, vestido pelo modelo" width="720" height="900" loading="lazy" decoding="async" />
              <img class="card__img card__img--2" src="/img/grade/${p.slug}-frente.webp" alt="" width="720" height="900" loading="lazy" decoding="async" />
            </a>
            <div class="card__quick"><span class="dim">Adicionar</span><span class="card__sizes">${p.tamanhos.map((t) => `<button type="button" data-add="${p.slug}" data-size="${t}">${t}</button>`).join('')}</span></div>
          </div>
          <a class="card__cap" href="${p.url}" data-troca tabindex="-1">
            <span class="card__name">${esc(p.nome)}</span>
            <span class="card__price dim">${money(p.preco)}</span>
          </a>
        </li>`;
const grade = `<!-- grade:inicio (gerado por scripts/paginas.mjs a partir de src/data/pecas.js; não editar à mão) -->
      <ul class="grade">
${PECAS.map(card).join('\n')}
      </ul>
      <!-- grade:fim -->`;

// ---------- painéis ----------
const MEDIDAS = [
  ['Vestidos, blusas e camisas', ['Busto', '84–88', '89–93', '94–98', '99–104'], ['Cintura', '64–68', '69–73', '74–78', '79–84'], ['Quadril', '90–94', '95–99', '100–104', '105–110']],
  ['Calças e saias', ['Cintura', '64–68', '69–73', '74–78', '79–84'], ['Quadril', '90–94', '95–99', '100–104', '105–110'], ['Comprimento', '[preencher]', '[preencher]', '[preencher]', '[preencher]']],
];
const paineis = `<!-- paineis:inicio (gerado por scripts/paginas.mjs; não editar à mão) -->
  <aside class="panel panel--sacola" data-name="sacola" aria-label="Sacola" aria-hidden="true">
    <p class="panel__head"><span>Sacola</span><span class="bag__n dim">0 peças</span></p>
    <ul class="bag__list"><li class="bag__empty dim">Sua sacola está vazia.</li></ul>
    <p class="bag__total"><span>Total</span><span class="bag__sum">R$ 0</span></p>
    <a class="bag__go btn" href="https://wa.me/5541999999999" target="_blank" rel="noopener"><span class="pill__t" data-t="Finalizar pelo WhatsApp">Finalizar pelo WhatsApp</span></a>
  </aside>
  <aside class="panel panel--busca" data-name="busca" aria-label="Buscar" aria-hidden="true">
    <label class="busca__field"><span class="sr-only">Buscar peça</span><input class="busca__in" type="search" placeholder="Buscar peça" autocomplete="off" /></label>
    <ul class="busca__list">
${PECAS.map((p) => `      <li data-q="${esc(`${p.nome} ${p.cat}`.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''))}"><a href="${p.url}" data-troca><img src="/img/grade/${p.slug}-frente.webp" alt="" width="720" height="900" loading="lazy" decoding="async" /><span>${esc(p.nome)}</span><span class="dim">${money(p.preco)}</span></a></li>`).join('\n')}
    </ul>
    <p class="busca__none dim" hidden>Nenhuma peça com esse nome.</p>
  </aside>
  <aside class="panel panel--conta" data-name="conta" aria-label="Conta" aria-hidden="true">
    <p class="panel__head"><span>Entrar</span></p>
    <form class="conta__form">
      <p class="dim">Sem senha: mandamos um link de acesso para o seu e-mail.</p>
      <label><span class="sr-only">E-mail</span><input type="email" required placeholder="seu@email.com" autocomplete="email" /></label>
      <button class="btn" type="submit"><span class="pill__t" data-t="Receber link">Receber link</span></button>
      <p class="conta__ok dim" aria-live="polite"></p>
    </form>
  </aside>
  <aside class="panel panel--ajuda" data-name="ajuda" aria-label="Ajuda" aria-hidden="true">
    <section id="ajuda-envio"><h3>Envio</h3><p class="dim">Postamos em até 2 dias úteis, para todo o Brasil, com código de rastreio por e-mail. Frete grátis acima de R$ 400.</p></section>
    <section id="ajuda-trocas"><h3>Trocas</h3><p class="dim">30 dias para trocar ou devolver, com a etiqueta. A primeira troca de tamanho tem frete por nossa conta.</p></section>
    <section id="ajuda-medidas"><h3>Tabela de medidas</h3><p class="dim">Medidas do corpo, em centímetros. Provisórias: confirmar com a tabela da Manala.</p>
${MEDIDAS.map(([t, ...rows]) => `      <table><caption>${t}</caption><thead><tr><th></th><th>P</th><th>M</th><th>G</th><th>GG</th></tr></thead><tbody>${rows.map(([k, ...v]) => `<tr><th>${k}</th>${v.map((x) => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`).join('\n')}
    </section>
  </aside>
  <p class="toast" role="status" aria-live="polite"></p>
  <!-- paineis:fim -->`;

const fill = (html, name, body) => {
  const re = new RegExp(`<!-- ${name}:inicio[\\s\\S]*?<!-- ${name}:fim -->`);
  if (!re.test(html)) throw new Error(`sem os marcadores ${name}`);
  return html.replace(re, body);
};
let index = readFileSync('index.html', 'utf8');
index = fill(index, 'grade', grade);
index = fill(index, 'paineis', paineis);
writeFileSync('index.html', index);

// ---------- páginas das peças ----------
const FOTOS = [['modelo', 'Modelo'], ['frente', 'Frente'], ['costas', 'Costas']];
const head = (p) => `<!doctype html>
<html lang="pt-BR" class="pg-peca">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(p.nome)} · Manala</title>
  <meta name="description" content="${esc(p.desc)}" />
  <meta name="theme-color" content="#fffcf5" />
  <link rel="icon" href="/favicon.png" type="image/png" />
  <link rel="preload" as="font" type="font/woff2" href="/src/fonts/jost-400.woff2" crossorigin />
  <link rel="preload" as="image" type="image/webp" href="/img/peca/${p.slug}-modelo.webp" imagesrcset="/img/peca/${p.slug}-modelo-800.webp 800w, /img/peca/${p.slug}-modelo.webp 1200w" imagesizes="(max-width: 760px) 100vw, 42vw" />
  <script>
    // chegou por uma troca de página (motion/troca.js): a tela nasce coberta de branco e só faz a metade de descobrir
    (function () {
      var d = document.documentElement;
      try { if (sessionStorage.getItem('argila:troca')) d.classList.add('is-troca'); } catch (e) {}
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) d.classList.add('js-motion');
      d.classList.add('is-booting');
      setTimeout(function () { if (!window.__booted) d.classList.remove('js-motion', 'is-booting'); }, 5000);
    })();
  </script>
  <style>html.is-troca::after { content: ''; position: fixed; inset: 0; z-index: 300; background: #fffcf5; } html.js-motion { background: #fffcf5; } .is-booting *, .is-booting *::before, .is-booting *::after { transition: none !important; } .js-motion:not(.motion-ready) body > * { visibility: hidden; }</style>
  <script type="module" src="/src/peca.js"></script>
</head>`;

// recomendadas: as 4 seguintes na ordem do catálogo, primeiro as de outra categoria (o moletom puxa calça, camiseta, gorro)
const recs = (p, i) => {
  const rest = PECAS.slice(i + 1).concat(PECAS.slice(0, i));
  return [...rest.filter((q) => q.cat !== p.cat), ...rest.filter((q) => q.cat === p.cat)].slice(0, 4);
};
// marquee do feed antes do rodapé: as mesmas fotos do feed do início (lidas do index.html), duas vezes para emendar
const feedLis = readFileSync('index.html', 'utf8').match(/<ul class="feed__grid">([\s\S]*?)<\/ul>/)[1].trim().split('\n').map((l) => l.trim());
const feed = '\n          ' + feedLis.join('\n          ') + '\n        ';
const feedCopy = feed.replace(/<a /g, '<a tabindex="-1" ').replace(/alt="[^"]*"/g, 'alt=""');

const page = (p, i) => {
  const one = p.tamanhos.length === 1;
  const sizes = (name) => p.tamanhos.map((t) => `<label class="size"><input type="radio" name="${name}" value="${t}"${one ? ' checked' : ''} /><span>${t}</span></label>`).join('');
  return `${head(p)}
<body data-slug="${p.slug}">
  <header class="pnav">
    <nav class="pnav__crumb" aria-label="Você está em"><a class="ul" href="/#catalogo" data-troca>Catálogo</a><span class="dim"> / </span><span class="dim">${esc(p.cat === 'Calça' ? 'Calças' : p.cat + 's')}</span></nav>
    <a class="brand" href="/" data-troca aria-label="Manala, início"><span class="brand__in logo"><span class="logo__mark" role="img" aria-label="Manala"></span></span></a>
    <div class="pnav__right">
      <a class="pnav__back ul" href="/#catalogo" data-troca>Voltar ao catálogo</a>
      <button class="nav__bag pnav__bag" type="button" data-panel="sacola" aria-label="Sacola, 0 peças" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8.5h14l-1 12H6l-1-12Z" /><path d="M8.8 8.5V7a3.2 3.2 0 0 1 6.4 0v1.5" /></svg><span>Sacola</span><b class="nav__count">0</b></button>
    </div>
  </header>

  <main class="peca">
    <aside class="peca__info">
      <div class="peca__top">
        <p class="peca__k dim" data-in>${COLECAO} · ${p.n}/${total}</p>
        <h1 class="peca__t" data-in>${esc(p.nome)}</h1>
        <p class="peca__price" data-in>${money(p.preco)}</p>
        <p class="peca__desc" data-in>${esc(p.desc)}</p>
      </div>
      <dl class="peca__ficha" data-in>
${p.ficha.map(([k, v]) => `        <div><dt class="dim">${k}</dt><dd>${esc(v)}</dd></div>`).join('\n')}
      </dl>
    </aside>

    <div class="peca__fotos" aria-label="Fotos da peça">
${FOTOS.map(([k, label], j) => `      <figure class="peca__foto" id="foto-${j + 1}">
        <img src="/img/peca/${p.slug}-${k}.webp" srcset="/img/peca/${p.slug}-${k}-800.webp 800w, /img/peca/${p.slug}-${k}.webp 1200w" sizes="(max-width: 760px) 100vw, 42vw" alt="${esc(p.nome)}, ${label.toLowerCase()}${j === 0 ? ': ' + esc(p.alt.toLowerCase()) + ', vestido pelo modelo' : ''}" width="1200" height="1500"${j ? ' loading="lazy"' : ' fetchpriority="high"'} decoding="async" />
      </figure>`).join('\n')}
    </div>

    <aside class="peca__buy">
      <form class="peca__form" data-slug="${p.slug}">
        <fieldset class="peca__sizes" data-in>
          <legend><span>Tamanho</span><button class="ul dim" type="button" data-panel="ajuda" data-ajuda="medidas">Tabela de medidas</button></legend>
          <div class="sizes">${sizes('tam')}</div>
          <p class="peca__warn" aria-live="polite"></p>
        </fieldset>
        <button class="peca__add btn" type="submit" data-in><span class="pill__t" data-t="Adicionar à sacola · ${money(p.preco)}">Adicionar à sacola · ${money(p.preco)}</span></button>
      </form>
      <div class="peca__bottom">
        <dl class="peca__ship" data-in>
${ENTREGA.map(([k, v]) => `          <div><dt class="dim">${k}</dt><dd>${esc(v)}</dd></div>`).join('\n')}
        </dl>
        <ol class="peca__idx" aria-label="Fotos" data-in>
${FOTOS.map(([, label], j) => `          <li><a class="${j ? '' : 'is-on'}" href="#foto-${j + 1}" data-ir="${j}"><span>0${j + 1}</span>${label}</a></li>`).join('\n')}
        </ol>
      </div>
    </aside>
  </main>

  <section class="cat recs" aria-labelledby="recs-t">
    <div class="cat__head">
      <h2 class="cat__t" id="recs-t">Você também pode gostar</h2>
      <a class="cat__n ul is-line" href="/#catalogo" data-troca>Ver o catálogo</a>
    </div>
    <ul class="grade">
${recs(p, i).map(card).join('\n')}
    </ul>
  </section>

  <section class="mq" aria-labelledby="mq-t">
    <div class="mq__head">
      <h2 class="mq__t" id="mq-t">@manala</h2>
      <a class="mq__follow ul is-line" href="https://www.instagram.com/" target="_blank" rel="noopener">Seguir no Instagram</a>
    </div>
    <div class="mq__vp">
      <div class="mq__track">
        <ul class="mq__set">${feed}</ul>
        <ul class="mq__set" aria-hidden="true">${feedCopy}</ul>
      </div>
    </div>
  </section>

  <footer class="pfoot dim">
    <p>Manala © 2026</p>
    <p><a class="ul" href="mailto:contato@manala.com.br">contato@manala.com.br</a> · <a class="ul" href="https://wa.me/5541999999999" target="_blank" rel="noopener">(41) 99999-9999</a></p>
  </footer>

  <!-- celular: tamanho e "Adicionar" numa barra fixa embaixo -->
  <div class="pbar" aria-label="Comprar">
    <p class="pbar__row"><span class="pbar__name">${esc(p.nome)}</span><span class="pbar__price">${money(p.preco)}</span></p>
    <div class="pbar__row">
      <div class="sizes sizes--bar">${sizes('tam-bar')}</div>
      <button class="pbar__add btn" type="button">Adicionar</button>
    </div>
  </div>
  <ol class="pdots" aria-hidden="true">${FOTOS.map((_, j) => `<li${j ? '' : ' class="is-on"'}></li>`).join('')}</ol>

  ${paineis}
</body>
</html>
`;
};

if (existsSync('peca')) rmSync('peca', { recursive: true });
PECAS.forEach((p, i) => {
  mkdirSync(`peca/${p.slug}`, { recursive: true });
  writeFileSync(`peca/${p.slug}/index.html`, page(p, i));
});
console.log(`grade com ${PECAS.length} peças; ${PECAS.length} páginas em peca/`);
