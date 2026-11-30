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

// Estado do jogo: tudo que muda durante a partida fica guardado neste objeto
const estado = {
    palavraSecreta: "",
    dica: "",
    letrasTentadas: []
};

// Elementos da página que o JavaScript vai atualizar
const elementoPalavra = document.querySelector("#palavra");
const elementoDica = document.querySelector("#dica");
const elementoTeclado = document.querySelector("#teclado");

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
        elementoTeclado.appendChild(botao);
    }
}

// Prepara uma nova partida
function iniciarJogo() {
    estado.letrasTentadas = [];
    sortearPalavra();
    elementoDica.textContent = estado.dica;
    mostrarPalavra();
    criarTeclado();
}

iniciarJogo();
