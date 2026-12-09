# argila: loja de streetwear com díptico de fotos na capa, catálogo com o modelo recortado e página de cada peça

## Antes de começar: pergunte

Antes de escrever qualquer código, faça estas perguntas, uma por vez e em linguagem simples (a pessoa pode não ser programadora):

1. **O que você quer fazer com este site?**
   - **Montar a demo como ela é**, para ver funcionando e trocar depois.
   - **Fazer o site da minha marca** com esta estrutura e estas animações.
   - **Usar só algumas peças** (a troca de página em quadrados, o catálogo com compra rápida, a página da peça, a grade do Instagram) num site que já tenho.
2. Se for a sua marca: o nome, o que vende e para quem, as peças com preço e tamanhos, e **que material já tem** (fotos das peças em fundo branco, fotos com modelo, fotos do Instagram, logo). Avise desde já que todas as fotos da demo são da argila, uma marca inventada: a capa, as três fotos de cada peça e as do Instagram trocam pelas fotos dela ou por fotos geradas com as receitas (`arquivos/receitas/LEIA.md`).
3. Se forem peças: quais, e onde está o site que vai recebê-las.

Depois, em qualquer caminho, **monte primeiro a demo completa como descrita abaixo** e confira que ela roda: é o caminho testado e fica de referência. Só então aplique a marca ou extraia as peças, seguindo a seção "Personalizar" do guia. Termine com uma lista curta do que ainda é da demo e do que falta a pessoa mandar.

## A demo

Construa a loja da **argila**, uma marca de básicos pesados de streetwear (moletom de 500 g, camiseta boxy, waffle, calça larga, gorro): uma loja **silenciosa**, em que a foto faz tudo. A capa é um **díptico**: duas fotos do mesmo modelo, de corpo inteiro e de perto, encostadas, cobrindo a tela, contra uma parede marrom-chocolate; o logo "argila" no centro do topo, os links à esquerda, busca, conta e sacola à direita, e a pílula de vidro "Comprar" no meio, embaixo. Embaixo, **o catálogo sem card**: cada peça vestida por uma pessoa diferente, recortada no branco, sempre da cabeça até a coxa, com nome e preço pequenos; passar o mouse troca o modelo pela peça sozinha e sobe os tamanhos para a compra rápida. Cada peça abre **a sua própria página** (as três fotos empilhadas no meio numa tira branca contínua, a ficha e a compra presas dos lados) com uma **troca de página em quadrados brancos** que crescem em diagonal. Fecha com **o Instagram da marca** numa grade de 6 × 2 fotos e um rodapé curto.

Leia antes o guia do projeto desta pasta (`CLAUDE.md`, ou `AGENTS.md` no Codex e outros agentes: design system, regras de qualidade, como checar e como personalizar) e olhe `arquivos/conceito/`: é o alvo visual (`00-hero.jpg`, `01-catalogo.jpg`, `02-feed.jpg`, `03-peca.jpg`).

Tudo o que é imagem já vem pronto em `arquivos/img/` (copie para `public/img/` mantendo as pastas):
- `hero/corpo.webp` e `hero/perto.webp` (1024 × 1536) e as versões de 720 px `-m.webp`;
- `grade/<slug>-modelo.webp` (a pessoa da cabeça até a coxa; nas calças, da cintura ao sapato) e `grade/<slug>-frente.webp` (a peça sozinha), 720 × 900 (4:5), fundo branco;
- `peca/<slug>-modelo|frente|costas.webp` (1200 × 1500) e `-800.webp` (800 × 1000), **fundo `#ffffff` exato até a borda**;
- `feed/feed-01…12.webp` (640 × 640).

Também vêm prontos: os dados das peças (`arquivos/data/pecas.js` → `src/data/`), o gerador das páginas e o tratamento das fotos (`arquivos/scripts/` → `scripts/`), e os módulos de motion e interface (`arquivos/motion/` → `src/motion/`): a abertura, a troca de página, a sacola, os painéis, a nav, o hero, o catálogo, o feed e os utilitários. Não reescreva: monte o HTML que eles esperam (Parte 2) e construa o CSS e o resto em volta.

O nível é de loja premiada, não de template: nada cortado em repouso, nenhuma transição mole, a interface quieta e as fotos grandes. A Parte 1 diz o que o site é; a Parte 2, como construir.

---

## Parte 1 — O site

### Marca e tom
- **argila** (sempre em caixa baixa) vende básicos pesados sem logo nem estampa: o que se vende é a gramatura, o corte e a cor. Coleção **Inverno 26**, oito peças, de R$ 129 a R$ 489.
- Público de 18 a 32 anos que compra moletom de marca independente pelo Instagram. Tom quase mudo: nome da peça + cor + preço; quando fala, fala de gramatura e modelagem ("Felpa de 500 g escovada por dentro. Ombro caído, barra curta na cintura e capuz duplo que fica em pé sozinho."). Nada de "premium", "exclusivo", "confira".
- Página `#ffffff`, texto `#1b1a18`, secundário `#8f8a84`, fios `#e8e5e1`. **Sem cor de acento na interface**: a única cor vem das fotos (a parede `#3a2820`, o taco claro, as peças em osso, cacau, preto, nuvem e areia).
- Uma família só: **General Sans** (Fontshare, gratuita para uso comercial), pesos 300, 400 e 500. Sem serifa e sem mono. Logo em 400 com tracking −0,035em; títulos em 300 com tracking apertado; interface em 400 a 13–15 px.

### Abertura (~2,4 s)
Tela branca. O logo "argila" aparece no centro, 2,6 vezes maior que na nav (2,1 no celular), revelado por uma máscara de borda macia da esquerda para a direita enquanto o desfoque limpa (0,95–1,1 s); a caixa do logo tem folga embaixo (`padding-bottom: 0.26em` com margem negativa igual), senão a máscara corta a perna do "g". Quando a primeira foto do hero decodificou (nunca antes de 1,2 s, no máximo 6 s), o logo voa para o lugar dele na nav (1,15 s, curva `linha`). **Sem corte do branco para o marrom**: a camada da abertura sai na hora, mas o hero continua branco por baixo (`.hero.is-in` com fundo `#fff`) e as duas fotos saem do desfoque sobre ele (opacidade 1,5 s `power1.inOut`, desfoque 30 → 0 px e escala 1,08 → 1 em 2,3 s `power3.out`, a da direita 0,2 s depois): o marrom da parede chega com elas. O logo segue escuro (`html.is-intro`) até as fotos cobrirem o branco e só então passa a branco; os links e ícones da nav entram. Só no começo da página: quem chega por `/#catalogo` ou por uma troca de página vai direto.

### 01 Hero (100svh)
- **Díptico**: duas colunas iguais, as fotos encostadas sem fio nem vão, `object-fit: cover` alinhadas pelo topo (a cabeça nunca sai cortada). Esquerda: corpo inteiro, de moletom de zíper e calça larga osso; direita: de perto, com o moletom aberto sobre a camiseta branca. Fundo da seção na cor da parede, para não piscar branco antes da foto.
- Nav branca por cima, sem fundo: "Início · Catálogo · Contato" (14 px, o ativo em 500) à esquerda; "argila" no centro (2,75vw, 30–42 px); busca, conta e sacola com o número à direita (ícones de linha fina, 22 px, traço 1,35, desenhados em SVG próprio).
- Pílula "Comprar" no meio da tela, embaixo, sobre a emenda das fotos: 44 px de altura, vidro escuro (`rgba(40,28,22,.32)` + `backdrop-filter: blur(12px)`) com contorno branco de 1 px; no hover fica branca com o texto escuro e o rótulo rola para cima. Leva ao catálogo.
- Parallax leve: as fotos descem um pouco mais devagar que a página, a da esquerda mais que a da direita (as fotos têm 10% de sobra na altura, 2,5% em cima).
- Celular: só a foto de corpo inteiro, cheia; a pílula centrada no pé.

### Nav depois do hero
No primeiro scroll (mais de 6 px), vira **barra branca fixa** (fundo branco a 96%, fio embaixo) com o texto e os ícones escuros, como numa loja de verdade. Fica sempre visível. O link da seção na tela fica marcado.

### 02 Catálogo
- Cabeçalho numa linha: "Catálogo" (300, 26–36 px) à esquerda; "Inverno 26 · 8 peças" em cinza à direita. Quem clica em "Catálogo" ou "Comprar" para com esse título logo abaixo da barra branca.
- **Grade de 4 colunas** (2 no celular), **sem card, sem borda, sem fundo**: foto 4:5 da pessoa recortada no branco (uma pessoa diferente por peça; o modelo da capa veste a primeira); nome e preço embaixo, à esquerda, em duas linhas (o preço em cinza). Todos na mesma escala e na mesma linha dos olhos; nas calças, o recorte vai da cintura ao sapato.
- Hover (só com mouse): a foto do modelo some num desfoque cruzado e aparece a peça sozinha; sobe de dentro da foto uma faixa branca translúcida "Adicionar · P M G GG"; clicar num tamanho soma na sacola, com um aviso no pé da tela ("Moletom zíper osso · M na sacola"). Clicar na foto ou no nome abre a página da peça.
- As linhas de cards entram do desfoque por tempo quando chegam na tela, da esquerda para a direita.
- As oito peças (ordem da grade, dados em `pecas.js`): Moletom zíper osso R$ 489 · Calça larga osso R$ 389 · Camiseta boxy cacau R$ 189 · Moletom curto noite R$ 449 · Camiseta waffle areia R$ 219 · Moletom nuvem R$ 459 · Calça larga nuvem R$ 389 · Gorro canelado nuvem R$ 129 (tamanho único).

### 03 Feed "@argila"
"@argila" (mesmo estilo do "Catálogo") e "Seguir no Instagram" sublinhado à direita. Grade de **6 × 2 quadrados** (3 × 4 no celular), 4 px de vão, sem legenda nem ícone, cada um levando ao Instagram; os quadrados saem do desfoque em cascata diagonal quando a grade chega na tela; no hover, a foto cresce 4,5% devagar.

### Rodapé (`#contato`)
Fio em cima. À esquerda, nas duas primeiras colunas: "Dúvida de tamanho, troca ou pedido? / Fala com a gente." (300, 26–36 px). À direita, uma tabela fina: E-mail `contato@argila.com.br`, WhatsApp "Abrir conversa", Atendimento "Segunda a sexta, das 9h às 18h". Embaixo, uma linha com fio: "argila © 2026" · "Trocas · Envio · Tabela de medidas · Contato" (os três primeiros abrem o painel de ajuda na parte certa) · "Instagram · TikTok".

### Painéis sob a nav
Um aberto por vez, presos sob a nav à direita (380 px, fundo branco, fio de 1 px e sombra longa e suave); abrem saindo do desfoque e descendo 8 px; fecham com Esc, clique fora ou quando a página rola.
- **Sacola**: as peças com tamanho, preço e "Tirar"; o total; "Finalizar pelo WhatsApp" abre o WhatsApp com o pedido escrito (não há checkout: a marca pequena fecha a venda na conversa). Guardada no navegador, a mesma em todas as páginas.
- **Busca**: um campo grande em 300 com fio embaixo, e a lista das peças (miniatura, nome, preço) filtrando enquanto digita, sem acento e sem caixa.
- **Conta**: "Entrar", "Sem senha: mandamos um link de acesso para o seu e-mail.", campo de e-mail e "Receber link", que só confirma o envio (o login de verdade fica para a loja real).
- **Ajuda**: Envio, Trocas e a Tabela de medidas (moletons e camisetas; calças; P M G GG em centímetros).

### Página de cada peça (`/peca/<slug>/`)
Igual em estrutura a uma loja de moda de alto nível: fundo `#ffffff`; nav com "Catálogo / Moletons" à esquerda, o logo no centro, "Voltar ao catálogo" e "Sacola 0" à direita. Três colunas:
- **No meio**, `min(40vw, 80svh, 660px)` de largura: as fotos modelo → frente → costas empilhadas **sem nada entre elas** (fundo 255 exato: uma tira branca só).
- **À esquerda, presa** (`sticky`, altura da tela, conteúdo dividido em cima e embaixo): "Inverno 26 · 01/08" em cinza, o nome em 300 grande (3,8vw, tracking −0,035em), o preço, a descrição; embaixo, a ficha com fios (Tecido, Modelagem, Cor, Lavagem).
- **À direita, presa**: "Tamanho" e "Tabela de medidas"; quatro quadrados de 52 px com contorno de 1 px (o escolhido preto com texto branco); "Adicionar à sacola · R$ 489" em pílula preta de 60 px (rótulo que rola no hover); sem tamanho escolhido, "Escolha o tamanho" e os quadrados tremem. Embaixo, Envio, Frete e Trocas com fios, e o índice "01 Modelo · 02 Frente · 03 Costas" que acompanha a foto na tela (clicar rola até ela).
- No fim: "Você também pode gostar" (com "Ver o catálogo" à direita), uma linha de 4 peças no mesmo card do catálogo (hover troca para a peça sozinha, faixa de tamanhos), escolhidas como as seguintes na ordem com as de outra categoria primeiro; 2 colunas no celular.
- Antes do rodapé: "@argila" e "Seguir no Instagram", e um marquee com as 12 fotos do feed (quadrados de 19vw, 44vw no celular, 4 px de vão), duas cópias da fila andando para a esquerda em CSS (70 s por volta), parado no hover; com movimento reduzido vira uma fila parada que rola com o dedo. Rodapé curto.
- Os textos dos lados sobem por tempo enquanto a troca descobre a página.
- Celular: fotos na largura toda, a ficha embaixo, nav branca sólida com o logo à esquerda e a sacola com ícone, **barra fixa no pé** com nome, preço, tamanhos e "Adicionar", e três tracinhos na direita marcando a foto.

### Troca de página
Uma grade de quadrados brancos de ~140 px (130 no celular) (colunas inteiras) cobre a tela numa **onda diagonal** a partir do canto superior esquerdo (cada quadrado cresce do centro em 0,1 s; a onda leva 0,6 s); com a tela branca, o navegador troca de página; a página nova **nasce coberta** e descobre na mesma onda. Vale catálogo → peça, peça → peça e peça → catálogo (que cai direto na grade, sem abertura). Seca: sem desfoque nem fade.

---

## Parte 2 — Como construir

### Stack
- **Vite** sem framework: HTML, CSS e JS puros. `npm create vite@latest . -- --template vanilla` (ou à mão) e depois `npm i gsap@3.15.0 lenis@1.3.26` e `npm i -D vite@8.3.3` (versões travadas). Vite 7 também serve.
- `package.json` com `"predev": "node scripts/paginas.mjs"` e `"prebuild": "node scripts/paginas.mjs"`: o gerador escreve a grade e os painéis no `index.html` e uma página por peça em `peca/<slug>/index.html`.
- `vite.config.js` com várias entradas: `index.html` e cada `peca/<slug>/index.html` (leia a pasta `peca/` com `readdirSync`), em `build.rollupOptions.input` (no Vite 8, `build.rolldownOptions.input`). O `dist/` sai com uma pasta por peça e abre em qualquer hospedagem, sem rewrite.
- **Fonte**: baixe a General Sans do Fontshare (gratuita, licença ITF Free Font License) e hospede junto: `curl -s 'https://api.fontshare.com/v2/css?f[]=general-sans@300,400,500&display=swap'` devolve o CSS com os três `.woff2`; baixe cada um para `src/fonts/general-sans-300|400|500.woff2` e declare os `@font-face` no topo de `src/styles/tokens.css`. Ponha um `<link rel="preload" as="font" type="font/woff2" href="/src/fonts/general-sans-400.woff2" crossorigin>` no `<head>` (o Vite reescreve o caminho no build). Sem internet, use `Helvetica Neue, Arial` e avise.
- Estrutura: `src/main.js` (início) e `src/peca.js` (página da peça); `src/styles/tokens.css` e `base.css`; uma folha por seção em `src/sections/` (`nav.css`, `hero.css`, `cat.css`, `feed.css`, `foot.css`, `paineis.css`, `peca.css`); `src/motion/` com os módulos prontos; `src/data/pecas.js`; `scripts/`; `public/img/` e `public/favicon.svg`.

### O HTML que os módulos esperam
**`index.html`:**
- No `<head>`, um script inline que: liga `html.is-troca` se `sessionStorage['argila:troca']` existe; liga `js-motion` e `is-booting` se o movimento não está reduzido; liga `is-loading` (a abertura) só se não veio de troca, o endereço não tem `#` e o movimento não está reduzido; tira as três classes em 5 s se `window.__booted` não existir; e faz o preload da primeira foto do hero (`/img/hero/corpo-m.webp` até 760 px, senão `corpo.webp`). E um `<style>` inline: `.loader { display: none }`, `.is-loading .loader { position: fixed; inset: 0; z-index: 90; display: block; background: #fff }`, `.is-loading body { overflow: hidden }`, `.is-loading .brand { opacity: 0 }`, `html.js-motion { background: #fff }`, `.is-booting * { transition: none !important }` (também `::before`/`::after`), `.js-motion:not(.motion-ready) body > :not(.loader) { visibility: hidden }`, `html.is-troca::after { content: ''; position: fixed; inset: 0; z-index: 300; background: #fff }`.
- `<div class="loader">` como primeiro filho do `body`.
- `<header class="nav">` com `nav.nav__links` (três `a.nav__a` com `href="#topo"`, `#catalogo`, `#contato`), `a.brand[href="#topo"] > span.brand__in.logo` "argila", e `div.nav__icons` com três `button.nav__i`: `[data-panel="busca"]`, `[data-panel="conta"]` e `.nav__bag[data-panel="sacola"]` (este com `b.nav__count` "0"), cada um com `aria-label` e o SVG do ícone.
- `<section class="hero" id="topo">` com `figure.hero__f.hero__f--1 > img` (corpo, `fetchpriority="high"`), `figure.hero__f.hero__f--2 > img` (perto), ambos com `srcset` 720w/1024w e `sizes="(max-width: 760px) 100vw, 50vw"`, e `a.hero__buy[href="#catalogo"] > span.pill__t[data-t="Comprar"]`.
- `<section class="cat" id="catalogo">` com `div.cat__head` (`h2.cat__t[data-lines]` e `p.cat__n.dim[data-lines]`) e os marcadores `<!-- grade:inicio -->` `<!-- grade:fim -->` (o gerador escreve `ul.grade` com os `li.card`).
- `<section class="feed" id="feed">` com `div.feed__head` (`h2.feed__t[data-lines]` "@argila", `a.feed__follow.ul.is-line`) e `ul.feed__grid` com 12 `li > a > img` (640 × 640, `loading="lazy"`, alt descritivo).
- `<footer class="foot" id="contato">` com `div.foot__top` (`p.foot__say[data-lines]` e `dl.foot__contact`) e `div.foot__row` (os links de ajuda são `button.ul[data-panel="ajuda"][data-ajuda="trocas|envio|medidas"]`).
- No fim do `body`, os marcadores `<!-- paineis:inicio -->` `<!-- paineis:fim -->` (o gerador escreve `aside.panel` × 4 e `p.toast`).

**Página da peça**: o gerador escreve tudo (`scripts/paginas.mjs`); ela carrega `/src/peca.js`.

### O que cada módulo faz e a ordem em `main.js`
- `troca.js` (a onda de quadrados; links com `data-troca`), `sacola.js` (localStorage, contador, aviso, pedido no WhatsApp), `paineis.js` (`data-panel`, busca, conta, ajuda), `loader.js` (abertura), `nav.js` (barra sólida depois do hero e link ativo), `hero.js` (parallax e entrada das fotos), `catalogo.js` (entrada dos cards e compra rápida), `feed.js` (cascata), `textos.js` (`[data-lines]` entram por linha), `split.js` (SplitText com máscara), `reveal.js`, `ease.js` (curvas), `smooth.js` (Lenis), `scrollbar.js` (a barra de rolagem própria).
- `main.js`: importar os CSS; `window.__booted = true`; esperar as três fontes (`document.fonts.load('300 40px "General Sans"')` etc.) → `troca()` → `smoothScroll()` (sem ele com movimento reduzido) → `paineis({ lenis })` → `sacola({ reduced, panels })` → `hero()` → `catalogo({ reduced, bag })` → `feed()` → `textos()` → `html.classList.add('motion-ready')` e tirar `is-booting` dois quadros depois → `scrollbar()` → `nav()`. Depois de `document.fonts.ready`: `ScrollTrigger.refresh()`. Se o endereço tem âncora, rolar sem animação até ela (o catálogo para com o título 22 px abaixo da nav) e mostrar as fotos do hero direto; senão `loader({ lenis, onReveal: () => hero.in() })`. Por fim `troca.arrive(...)`. Os links `href="#..."` rolam com Lenis (1,6 s) e fecham o painel aberto.
- `peca.js`: CSS (`tokens`, `base`, `nav`, `paineis`, `peca`) → `troca()`, `smoothScroll()`, `paineis()`, `sacola()`, `scrollbar()`; esconder `[data-in]` (opacidade 0, 16 px abaixo), `motion-ready`; quando a fonte e a primeira foto estiverem prontas, `troca.arrive()` e os `[data-in]` sobem em cascata (`expo.out` 1,1 s); o índice das fotos pelo meio da tela; os tamanhos da coluna e da barra do celular são o mesmo estado.

### CSS: o que não pode faltar
- Tokens em `:root` (cores acima, `--gut: clamp(16px, 2.6vw, 40px)`, `--col-gap: clamp(10px, 1.5vw, 24px)`, `--nav-h: clamp(60px, 5.4vw, 78px)`, as curvas `--ease-out: cubic-bezier(0.16, 1, 0.3, 1)`, `--ease-in: cubic-bezier(0.32, 0, 0.67, 0)`).
- `.ln-mask { padding: 0.12em 0.04em 0.22em; margin: -0.12em -0.04em -0.22em }` (folga para acento e cedilha nas linhas que sobem).
- Barra nativa escondida (`html { scrollbar-width: none }`, `::-webkit-scrollbar { display: none }`) e a `.sbar` do `scrollbar.js` (fio de 4 px, cor do texto a 38%, aparece ao rolar).
- `.troca { position: fixed; left: 0; top: 0; width: 100vw; height: 100lvh; z-index: 300; display: none; pointer-events: none }` e `html.is-trocando body { pointer-events: none }`.
- Durante a abertura a nav fica **acima do branco** (`.is-loading .nav { color: var(--fg); z-index: 95 }`): é o logo dela que voa.
- A faixa de compra rápida escondida com `translateY(calc(100% + 2px))`, para o fio dela não vazar na base da foto.
- `.panel` e `.panel.is-open` (transição de opacidade, 8 px e desfoque; `visibility` atrasada na saída).

### Regras de motion
- **O scroll dirige só o contínuo** (o parallax das fotos do hero). **Todo texto entra e sai por tempo**, quando cruza uma linha da tela (`expo.out` ~1–1,25 s na entrada, `power3.in` ~0,3–0,45 s na saída).
- **Cada texto entra uma vez e nunca aparece antes da entrada**: tudo que entra por tempo é escondido na inicialização (o portão `js-motion`/`motion-ready` do `<head>` garante que nada pinte antes).
- Uma suavização só: Lenis `lerp: 0.1`. Nenhuma transição CSS em propriedade que o GSAP anima (no card, o GSAP anima a moldura `.card__media` e o CSS troca as duas `<img>` de dentro).
- Curva `linha` (`CustomEase` `M0,0 C0.76,0 0.12,1 1,1`) no voo do logo.
- `prefers-reduced-motion`: sem abertura, sem Lenis, sem parallax, `transition: none !important`, textos direto, troca de página por fusão curta.

### Conferir
Rode `npm run dev` e siga o "Como checar" do guia. `npm run build` tem que passar sem erro, o `dist/` tem que ter uma pasta por peça, e o console tem que ficar limpo rolando a página inteira, abrindo uma peça, indo para a próxima e voltando ao catálogo.
