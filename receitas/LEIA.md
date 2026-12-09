# Receitas: como as fotos da argila foram feitas

Todas as fotos da demo (as duas da capa, as três de cada uma das oito peças e as doze do Instagram, 38 no total) foram geradas por IA a partir destes prompts. Aqui está a ordem em que foram feitas, para você refazer com as **suas** peças. Os prompts estão em inglês porque os geradores entendem melhor.

## Do que você precisa

- **Um gerador de imagem que aceite foto de referência**: ChatGPT (imagens), Gemini, Midjourney (com referência de imagem) ou outro. Nos planos pagos desses geradores, as 38 imagens saem na assinatura do mês.
- **Fotos reais das suas peças** (frente e costas, em fundo claro): são a referência que mantém a peça igual em todas as imagens.
- Para converter: Python 3 com Pillow e numpy (a IA do seu editor instala).

## A ordem

Os prompts das peças têm dois blocos: STYLE (igual em toda a série: fundo branco puro, luz, escala, tecido) e SUBJECT (a peça). Mantenha o STYLE e troque só o SUBJECT. Se as suas peças não forem de moletom pesado, troque a frase do tecido no STYLE (`Heavy 500 g brushed-back cotton fleece...`) pelo material da sua coleção.

1. **A capa** (`hero-corpo`, depois `hero-perto`). Descreva o lugar (na demo, uma parede lisa marrom-chocolate e piso de taco claro, com luz de janela), a pessoa e o look. A capa fixa o rosto e o clima de todo o resto: gere até gostar. Depois gere a segunda anexando a primeira (mesmo modelo, mesmo lugar, mais perto).
2. **Quem veste cada peça** (`*-modelo`). Na demo, a primeira peça é do modelo da capa e cada uma das outras é de uma pessoa diferente (a linha `THIS PHOTO'S MODEL` de cada prompt). Anexe a foto da primeira peça (para a luz, o fundo e o enquadramento baterem, não o rosto) e a frente da peça. Troque as pessoas pelo casting da sua marca.
3. **A peça sozinha, frente** (`*-frente`). Anexe a foto real e uma foto de modelo já pronta (para a cor e o caimento baterem).
4. **A peça sozinha, costas** (`*-costas`). Anexe a frente pronta da mesma peça ("the same garment as in the first attached image").
5. **O Instagram** (`feed-01` a `feed-12`). Anexe as duas fotos da capa. São fotos casuais, de celular ou de filme, com o mesmo modelo e amigos: troque as cenas pelas da sua marca (o seu bairro, a sua embalagem, o seu estoque). Se já tem um Instagram, use as suas fotos em vez de gerar.

Para não parecer IA: peça grão de filme, luz natural um pouco dura, enquadramento menos centrado, pele com textura e tecido com ruga e fiapo (já está nos prompts). Descarte o que ficar com cara de campanha brilhante.

## Depois

Ponha cada imagem em `fonte/` com o nome do prompt (`moletom-ziper-osso-frente.png`, `hero-corpo.png`, `feed-01.png`...), confira a lista `PECAS` do `scripts/imagens.py` e rode `python3 scripts/imagens.py` da raiz do projeto. Peça nova entra na lista do script e em `src/data/pecas.js`, com o mesmo nome (`slug`).

Formatos que o site espera (o script faz sozinho): capa em WebP 1024 × 1536 e 720 px; página da peça em WebP 1200 × 1500 e 800 × 1000 (4:5), fundo `#ffffff` exato até a borda; grade em WebP 720 × 900 (4:5, o modelo da cabeça até a coxa e a peça sozinha); Instagram em WebP 640 × 640.
