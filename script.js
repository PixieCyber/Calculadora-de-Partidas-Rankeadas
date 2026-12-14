const form = document.getElementById("ranking-form");

const inputNome = document.getElementById("player-name");
const inputVitorias = document.getElementById("victories");
const inputDerrotas = document.getElementById("defeats");

const resultado = document.getElementById("result");
const nomeResultado = document.getElementById("result-name");
const saldoResultado = document.getElementById("result-balance");
const nivelResultado = document.getElementById("result-level");
const imagemResultado = document.getElementById("rank-image");


const imagensRanks = {
    Ferro: "assets/ranks/ferro.webp",
    Bronze: "assets/ranks/bronze.webp",
    Prata: "assets/ranks/prata.webp",
    Ouro: "assets/ranks/ouro.webp",
    Diamante: "assets/ranks/diamante.webp",
    Lendário: "assets/ranks/lendario.webp",
    Imortal: "assets/ranks/imortal.webp"
};



function calcularPartidas(vitorias, derrotas) {

    const saldoVitorias = vitorias - derrotas;

    let nivel = "";

    if (vitorias <= 10) {
        nivel = "Ferro";

    } else if (vitorias <= 20) {
        nivel = "Bronze";

    } else if (vitorias <= 50) {
        nivel = "Prata";

    } else if (vitorias <= 80) {
        nivel = "Ouro";

    } else if (vitorias <= 90) {
        nivel = "Diamante";

    } else if (vitorias <= 100) {
        nivel = "Lendário";

    } else {
        nivel = "Imortal";
    }

    return {
        saldoVitorias,
        nivel
    };
}




form.addEventListener("submit", function(event) {

    event.preventDefault();



    const nome = inputNome.value.trim();

    const vitorias = Number(inputVitorias.value);
    const derrotas = Number(inputDerrotas.value);



    if (
        nome === "" ||
        !Number.isInteger(vitorias) ||
        !Number.isInteger(derrotas) ||
        vitorias < 0 ||
        derrotas < 0
    ) {
        alert("Por favor, preencha os campos corretamente.");
        return;
    }


    const { saldoVitorias, nivel } = calcularPartidas(
        vitorias,
        derrotas
    );


    nomeResultado.textContent = nome;

    saldoResultado.textContent = saldoVitorias;

    nivelResultado.textContent = nivel;


    imagemResultado.src = imagensRanks[nivel];

    imagemResultado.alt = `Insígnia do nível ${nivel}`;


    resultado.hidden = false;

});
