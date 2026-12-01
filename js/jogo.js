// Lista de palavras do jogo: um array de objetos, cada um com a palavra e uma dica
const palavras = [
    { palavra: "JAVASCRIPT", dica: "Linguagem que roda no navegador" },
    { palavra: "TECLADO", dica: "Usado para digitar" },
    { palavra: "GIRAFA", dica: "Animal de pescoço comprido" },
    { palavra: "BRASIL", dica: "País do futebol" },
    { palavra: "MELANCIA", dica: "Fruta verde por fora e vermelha por dentro" },
    { palavra: "BICICLETA", dica: "Meio de transporte com pedais" },
    { palavra: "CHOCOLATE", dica: "Doce feito de cacau" },
    { palavra: "PIRATA", dica: "Navega em busca de tesouros" }
];

const alfabeto = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LIMITE_ERROS = 6;

// Estado do jogo: tudo que muda durante a partida fica guardado neste objeto
const estado = {
    palavraSecreta: "",
    dica: "",
    letrasTentadas: [],
    erros: 0,
    fimDeJogo: false
};

// Elementos da página que o JavaScript vai atualizar
const elementoPalavra = document.querySelector("#palavra");
const elementoDica = document.querySelector("#dica");
const elementoTeclado = document.querySelector("#teclado");
const elementoErros = document.querySelector("#erros");
const partesDoBoneco = document.querySelectorAll(".parte");
const elementoMensagem = document.querySelector("#mensagem");
const botaoReiniciar = document.querySelector("#reiniciar");

// Escolhe uma palavra aleatória da lista, diferente da palavra da partida anterior
function sortearPalavra() {
    const palavraAnterior = estado.palavraSecreta;
    let indice;

    do {
        indice = Math.floor(Math.random() * palavras.length);
    } while (palavras[indice].palavra === palavraAnterior);

    estado.palavraSecreta = palavras[indice].palavra;
    estado.dica = palavras[indice].dica;
}

// Mostra a palavra na tela: letras já descobertas aparecem, as outras ficam vazias.
// Se revelarTudo for true (quando o jogador perde), mostra também as letras que faltaram.
function mostrarPalavra(revelarTudo = false) {
    elementoPalavra.innerHTML = "";

    for (const letra of estado.palavraSecreta) {
        const caixa = document.createElement("span");
        caixa.classList.add("letra");

        if (estado.letrasTentadas.includes(letra)) {
            caixa.textContent = letra;
        } else if (revelarTudo) {
            caixa.textContent = letra;
            caixa.classList.add("faltou");
        }

        elementoPalavra.appendChild(caixa);
    }
}

// Cria um botão para cada letra do alfabeto
function criarTeclado() {
    elementoTeclado.innerHTML = "";

    for (const letra of alfabeto) {
        const botao = document.createElement("button");
        botao.textContent = letra;
        botao.classList.add("tecla");

        // Quando o jogador clica no botão, tenta aquela letra
        botao.addEventListener("click", function () {
            tentarLetra(letra);
        });

        elementoTeclado.appendChild(botao);
    }
}

// Procura o botão do teclado que tem uma determinada letra
function buscarBotao(letra) {
    const botoes = elementoTeclado.querySelectorAll(".tecla");

    for (const botao of botoes) {
        if (botao.textContent === letra) {
            return botao;
        }
    }

    return null;
}

// Mostra quantos erros o jogador já cometeu
function atualizarErros() {
    elementoErros.textContent = estado.erros;
}

// Mostra uma parte do boneco para cada erro e esconde as outras
function desenharBoneco() {
    for (let i = 0; i < partesDoBoneco.length; i++) {
        if (i < estado.erros) {
            partesDoBoneco[i].classList.add("visivel");
        } else {
            partesDoBoneco[i].classList.remove("visivel");
        }
    }
}

// Mostra uma mensagem abaixo da palavra. O tipo ("vitoria" ou "derrota") define a cor.
function mostrarMensagem(texto, tipo) {
    elementoMensagem.textContent = texto;
    elementoMensagem.classList.remove("vitoria", "derrota");

    if (tipo) {
        elementoMensagem.classList.add(tipo);
    }
}

// Desativa todas as teclas, para o jogador não continuar depois do fim
function desativarTeclado() {
    const botoes = elementoTeclado.querySelectorAll(".tecla");

    for (const botao of botoes) {
        botao.disabled = true;
    }
}

// Confere se todas as letras da palavra já foram descobertas
function palavraCompleta() {
    for (const letra of estado.palavraSecreta) {
        if (!estado.letrasTentadas.includes(letra)) {
            return false;
        }
    }

    return true;
}

// Termina a partida mostrando o resultado
function encerrarJogo(venceu) {
    estado.fimDeJogo = true;
    desativarTeclado();

    if (venceu) {
        mostrarMensagem("Parabéns, você acertou a palavra!", "vitoria");
    } else {
        mostrarPalavra(true);
        mostrarMensagem("Você perdeu! A palavra era " + estado.palavraSecreta + ".", "derrota");
    }
}

// Depois de cada jogada, confere se o jogador ganhou ou perdeu
function verificarFimDeJogo() {
    if (palavraCompleta()) {
        encerrarJogo(true);
    } else if (estado.erros >= LIMITE_ERROS) {
        encerrarJogo(false);
    }
}

// Registra a tentativa de uma letra e atualiza a tela
function tentarLetra(letra) {
    // Se a partida acabou ou a letra já foi tentada, não faz nada
    if (estado.fimDeJogo || estado.letrasTentadas.includes(letra)) {
        return;
    }

    estado.letrasTentadas.push(letra);

    // Desativa o botão e pinta de verde (acerto) ou vermelho (erro)
    const botao = buscarBotao(letra);
    botao.disabled = true;

    if (estado.palavraSecreta.includes(letra)) {
        botao.classList.add("acerto");
    } else {
        botao.classList.add("erro");
        estado.erros++;
        atualizarErros();
        desenharBoneco();
    }

    mostrarPalavra();
    verificarFimDeJogo();
}

// Prepara uma nova partida
function iniciarJogo() {
    estado.letrasTentadas = [];
    estado.erros = 0;
    estado.fimDeJogo = false;
    sortearPalavra();
    elementoDica.textContent = estado.dica;
    mostrarPalavra();
    criarTeclado();
    atualizarErros();
    desenharBoneco();
    mostrarMensagem("", "");
}

// O botão "Jogar de novo" começa uma nova partida sem recarregar a página
botaoReiniciar.addEventListener("click", iniciarJogo);

// Teclado físico: as letras fazem uma tentativa; Enter recomeça quando a partida acaba
document.addEventListener("keydown", function (evento) {
    // Ignora atalhos como Ctrl+R, para não atrapalhar o navegador
    if (evento.ctrlKey || evento.altKey || evento.metaKey) {
        return;
    }

    if (evento.key === "Enter" && estado.fimDeJogo) {
        evento.preventDefault();
        iniciarJogo();
        return;
    }

    const letra = evento.key.toUpperCase();

    if (letra.length === 1 && alfabeto.includes(letra)) {
        tentarLetra(letra);
    }
});

iniciarJogo();
