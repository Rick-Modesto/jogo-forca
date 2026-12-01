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
    erros: 0
};

// Elementos da página que o JavaScript vai atualizar
const elementoPalavra = document.querySelector("#palavra");
const elementoDica = document.querySelector("#dica");
const elementoTeclado = document.querySelector("#teclado");
const elementoErros = document.querySelector("#erros");
const partesDoBoneco = document.querySelectorAll(".parte");

// Escolhe uma palavra aleatória da lista
function sortearPalavra() {
    const indice = Math.floor(Math.random() * palavras.length);
    estado.palavraSecreta = palavras[indice].palavra;
    estado.dica = palavras[indice].dica;
}

// Mostra a palavra na tela: letras já descobertas aparecem, as outras ficam vazias
function mostrarPalavra() {
    elementoPalavra.innerHTML = "";

    for (const letra of estado.palavraSecreta) {
        const caixa = document.createElement("span");
        caixa.classList.add("letra");

        if (estado.letrasTentadas.includes(letra)) {
            caixa.textContent = letra;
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

// Registra a tentativa de uma letra e atualiza a tela
function tentarLetra(letra) {
    // Se a letra já foi tentada, não faz nada
    if (estado.letrasTentadas.includes(letra)) {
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
}

// Prepara uma nova partida
function iniciarJogo() {
    estado.letrasTentadas = [];
    estado.erros = 0;
    sortearPalavra();
    elementoDica.textContent = estado.dica;
    mostrarPalavra();
    criarTeclado();
    atualizarErros();
    desenharBoneco();
}

iniciarJogo();
