# Jogo da Forca

Jogo da forca feito com HTML, CSS e JavaScript puro, sem bibliotecas, para a avaliação C3.

**Jogue aqui:** https://rick-modesto.github.io/jogo-forca/

## Como jogar

1. O jogo sorteia uma palavra secreta e mostra uma dica.
2. Clique nas letras da tela ou digite pelo teclado do computador.
3. Uma letra certa aparece na palavra e o botão dela fica verde.
4. Uma letra errada fica vermelha e desenha uma parte do boneco.
5. Você vence se descobrir a palavra inteira. Você perde se cometer **6 erros**.
6. Para começar outra partida, clique em **Jogar de novo** ou aperte **Enter** quando a partida terminar.

## Estrutura

```
index.html       página do jogo
css/estilo.css   estilização
js/jogo.js       lógica do jogo
```

## Como o código funciona

- `palavras` é um array de objetos com cada palavra e a sua dica.
- `estado` é um objeto que guarda a partida atual: palavra secreta, letras tentadas, número de erros e se o jogo acabou.
- `iniciarJogo()` zera o estado e monta a tela. É chamada ao abrir a página e pelo botão "Jogar de novo".
- `tentarLetra()` registra cada jogada, atualiza o placar e o boneco e chama `verificarFimDeJogo()`.
- A tela é atualizada com `querySelector`, `textContent`, `classList` e `createElement`.
- A interação usa `addEventListener` (clique nos botões e `keydown` no teclado), sem `onclick` no HTML.

## Uso de inteligência artificial

Usei o assistente de IA Claude (Claude Code) durante o desenvolvimento:

- para entender o enunciado e dividir o trabalho em etapas;
- para gerar o código de cada etapa (HTML, CSS e JavaScript), que revisei e testei no navegador;
- para instalar e configurar o Git e fazer os commits e o envio para o GitHub.

Os commits feitos com ajuda da IA têm a linha `Co-Authored-By: Claude`.
