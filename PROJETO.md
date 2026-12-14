# Manala · site institucional

Documento vivo do site da Manala (moda feminina). Reúne o que existe, as decisões tomadas, o histórico e o que falta.

- **No ar:** https://manala.pedroprendim.com (Hostinger, subdomínio de pedroprendim.com)
- **Prévia de teste (privada):** https://claude.ai/artifact/NJNoLfdv8xZBeSTEKUUtwh
- **Repositório:** `main` = código-fonte · `site` = build pronto (`dist/`), que a Hostinger puxa
- **Contato usado no site:** contato@manala.com.br · WhatsApp (41) 99999-9999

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
3. **Quem somos** (`#sobre`): frase grande que **se preenche com o scroll** (palavras saem de um tom claro e ganham a cor final, `motion/scrubtexto.js`, atributo `data-scrub`) + um parágrafo.
4. **Coleção** (`#colecao`): **galeria horizontal presa ao scroll** com 4 looks (modelo + peça sozinha), zoom suave nas fotos, fecho "Peças que ficam" + botão WhatsApp (`motion/editorial.js`, `galeria`).
5. **Instagram** (`#feed`): 12 fotos, entrada em cascata; hover com véu de cor e "@manala".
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
| `--accent` | `#7a1f2b` | **vinho, cor de destaque em avaliação** |

Onde o vinho aparece hoje (só no código de `main` e na prévia, **não no ar**): palavras em itálico do Quem somos e do rodapé, sublinhado do menu, botão "Quero conhecer", numeração da coleção, véu do Instagram no hover. Alternativa sugerida: azul-marinho.

## 5. Fotos

- Todas geradas com IA no Figma do Becker (arquivo "Manala", plano Starter, com limite de uso).
- Originais em `fonte/` (fora do repo) e no projeto do Claude.
- Peças com foto: vestido midi linho areia, blusa tricô off-white, saia longa cetim chocolate, calça pantalona caramelo.
- Feed do Instagram: recortes das fotos das peças (provisório).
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

## 7. Pendências e anotações (14/12/2026)

Direção nova pedida pelo Becker, **ainda não executada**:

- [ ] **Mudar a vibe:** o site está com cara de roupa ecológica. Precisa sair do tom "natural/artesanal".
- [ ] **Peças, não coleções:** as peças funcionam bem como vitrine, mas são peças avulsas, não coleções. Revisar textos como "Coleção Verão 26" e "Cada coleção é pequena...".
- [ ] **Público:** roupa de trabalho **smart casual**. Nem terno, nem desleixado: pensar num **escritório descontraído**.
- [ ] **Trocar a modelo da capa:** o vestido não ficou bom. Novas fotos com roupa de trabalho casual.
- [ ] Provavelmente trocar também as fotos das peças e do feed para o novo público.
- [ ] **Cor de destaque:** vinho `#7a1f2b` em avaliação (alternativa: azul-marinho). Decidir e publicar.
- [ ] Reescrever o Quem somos e o rodapé com a nova vibe (textos atuais são provisórios).
- [ ] Instagram real: trocar o link genérico e o @ provisório.
- [ ] WhatsApp real (o número atual é de exemplo).

## 8. Como publicar

1. `npm run build`
2. Copiar o conteúdo de `dist/` para o branch `site` e dar push.
3. Na Hostinger, puxar o repositório de novo no subdomínio manala.pedroprendim.com (o Claude faz isso pelo conector da Hostinger).
