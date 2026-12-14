# Manala · site institucional

Documento vivo do site da Manala (moda feminina). Reúne o que existe, as decisões tomadas, o histórico e o que falta.

- **No ar:** https://manala.pedroprendim.com (Hostinger, subdomínio de pedroprendim.com)
- **Prévia de teste (privada):** https://claude.ai/artifact/NJNoLfdv8xZBeSTEKUUtwh
- **Repositório:** `main` = código-fonte · `site` = build pronto (`dist/`), que a Hostinger puxa
- **Contato usado no site:** contato@manala.com.br (confirmar se é real) · WhatsApp e Instagram `[preencher]`

> Atenção: o código de `main` pode estar **à frente** do que está no ar. O site só muda quando o branch `site` é atualizado e a Hostinger faz o pull.

---

## 1. Stack

| Item | Uso |
|---|---|
| Vite 8 | build (página única, `index.html`) |
| GSAP 3.15 + ScrollTrigger + CustomEase | animações |
| Lenis 1.3 | rolagem suave |
| Jost (300/400/500) | interface, textos |
| Cormorant Garamond (300/400/400 itálico/500) | títulos |
| Python + Pillow (`scripts/imagens.py`) | tratamento das fotos |

Comandos: `npm install` · `npm run dev` (local) · `npm run build` (gera `dist/`).

## 2. Estrutura da página (ordem atual)

1. **Abertura** (`motion/loader.js`): logo nasce no centro e voa para a nav.
2. **Capa** (`#topo`): díptico com duas fotos, parallax leve, botão "Conheça a Manala" (sem efeito no hover, a pedido).
3. **Quem somos** (`#sobre`): frase grande que **se preenche com o scroll** (palavras saem de um tom claro e ganham a cor final, `motion/scrubtexto.js`, atributo `data-scrub`) + um parágrafo curto ("Nem terno, nem desleixo...").
4. **Coleção** (`#colecao`): **galeria horizontal presa ao scroll** com 4 peças avulsas (modelo + peça sozinha), zoom suave nas fotos, fecho "Pronta para segunda." + botão WhatsApp (`motion/editorial.js`, `galeria`).
5. **Instagram** (`#feed`, título "No Instagram"): 12 fotos, entrada em cascata; hover com véu de cor e "@manala" (trocar pelo @ real).
6. **Contato / rodapé** (`#contato`): frase, logo completo, e-mail, WhatsApp, Instagram, "voltar ao topo".

Extras:
- **Cortina** nas âncoras do menu: quando o destino está longe, uma cortina chocolate cobre a tela, a página pula e a cortina sai (`cortina` em `motion/editorial.js`).
- **Cursor** nas cores da Manala: seta e mãozinha em SVG chocolate com contorno creme (`sections/lp.css`).
- **Hovers**: sublinhado nos links do menu, botões invertem, fotos da coleção sobem e as outras apagam, linha do contato ganha fundo.
- `prefers-reduced-motion`: sem abertura, sem Lenis, sem animações presas ao scroll.

## 3. Arquivos principais

```
index.html                 HTML da landing
src/main.js                liga tudo (ordem: hero, galeria, Lenis, cortina...)
src/styles/tokens.css      cores, fontes, espaçamentos
src/styles/base.css        base, botões, sublinhados
src/sections/*.css         nav, hero, cat (títulos), feed, foot, lp (seções da landing)
src/motion/                animações (loader, hero, textos, scrubtexto, editorial, feed, nav, scrollbar, smooth)
src/marca/                 logo em PNG usado como máscara (manala.png, manala-full.png)
public/img/                fotos já tratadas (hero, grade, feed)
scripts/imagens.py         trata fotos novas de fonte/ para public/img/
```

## 4. Identidade visual

| Token | Valor | Uso |
|---|---|---|
| `--bg` | `#fffcf5` | creme da logo (fundo) |
| `--fg` | `#5c3118` | chocolate da logo (títulos, botões) |
| `--ink` | `#3b2414` | texto corrido |
| `--dim` | `#a08672` | rótulos, secundário |
| `--accent` | `#1f2a44` | **azul-marinho, cor de destaque** (escolhido em 14/12; o vinho `#7a1f2b` saiu) |

Onde o marinho aparece: palavras em itálico do Quem somos e do rodapé, sublinhado do menu, botão "Quero conhecer", numeração das peças, véu do Instagram no hover.

## 5. Fotos

- Todas geradas com IA no Figma do Becker (plano Starter, com limite de uso). As atuais (smart casual, 14/12) estão no arquivo "Manala · fotos smart casual"; as antigas, no arquivo "Manala".
- Originais em `fonte/` (fora do repo) e no projeto do Claude.
- Capa: modelo com blazer caramelo, camisa de seda off-white e calça de alfaiataria marinho, parede chocolate.
- Peças com foto: blazer de alfaiataria caramelo, camisa de seda off-white, calça de alfaiataria reta marinho, vestido chemise azul-claro (cada uma com modelo diferente).
- Feed do Instagram: recortes da capa e das peças (provisório, até ter o Instagram real).
- Fotos de bastidores (ateliê, tecidos, mãos costurando) foram geradas e depois **removidas** do site a pedido; seguem no Figma.

## 6. Histórico

| Data | O que foi feito |
|---|---|
| 09/12/2026 | Projeto criado a partir do template de loja "argila" (streetwear). Trocado para Manala: creme + chocolate, logo art nouveau, fontes Jost e Cormorant. |
| 09/12/2026 | Roupas e fotos femininas geradas com IA no Figma. Contatos inseridos. |
| 09/12/2026 | Publicado na Hostinger em manala.pedroprendim.com (via Git, branch `site`). |
| 13/12/2026 | Decisão: **não é e-commerce**, é landing page institucional. Removidos catálogo com preço, sacola, busca, conta e páginas de peça. |
| 13/12/2026 | Removida a seção de 3 valores. Texto do Quem somos animado com o scroll. |
| 13/12/2026 | Adicionados galeria horizontal, manifesto, bastidores, parallax, cursor seguidor e cortinas. Manifesto e bastidores **removidos** depois (não agradaram). Cursor trocado por um convencional nas cores da marca + efeitos de hover. Corrigidos: botão da capa se mexendo e bug da cortina no "voltar ao topo". |
| 14/12/2026 | Removido o parágrafo "Trabalhamos com tecidos naturais...". Efeito do Quem somos trocado (sem desfoque: as palavras se preenchem de cor). Vinho `#7a1f2b` aplicado para avaliação. **Só na prévia, não publicado.** |
| 14/12/2026 | **Nova direção: smart casual de escritório.** Textos reescritos (Quem somos, peças, rodapé, título), "Coleção Verão 26" virou "Vitrine · As peças", destaque trocado para azul-marinho, capa e 4 peças com fotos novas, feed refeito. WhatsApp e Instagram ficaram `[preencher]`. **Só no `main`, não publicado.** |

## 7. Pendências e anotações (14/12/2026)

Feito em 14/12 (direção smart casual):

- [x] Mudar a vibe: saiu o tom "natural/artesanal".
- [x] Peças avulsas, não coleções ("Verão 26" e "Cada coleção..." removidos).
- [x] Público smart casual / escritório descontraído nos textos.
- [x] Capa nova (blazer, camisa de seda, calça de alfaiataria).
- [x] Fotos das peças e do feed trocadas.
- [x] Cor de destaque: azul-marinho.
- [x] Quem somos e rodapé reescritos (textos ainda provisórios, revisar).

Falta:

- [ ] **WhatsApp real** (hoje `[preencher]` no rodapé; os links ainda apontam para o número de exemplo).
- [ ] **Instagram real** (@ e link).
- [ ] Confirmar se contato@manala.com.br existe.
- [ ] Feed: trocar os recortes por fotos reais do Instagram.
- [ ] Publicar (seção 8).

## 8. Como publicar

1. `npm run build`
2. Copiar o conteúdo de `dist/` para o branch `site` e dar push.
3. Na Hostinger, puxar o repositório de novo no subdomínio manala.pedroprendim.com (o Claude faz isso pelo conector da Hostinger).
