// Número secreto
let numSec = Math.floor(Math.random() * 10) + 1;
console.log("Número secreto:", numSec);

// Áudios
let acerto = document.getElementById("acerto");
let erro = document.getElementById("erro");
let espera = document.getElementById("espera");
let vixi = document.getElementById("vixi");

// 🔹 Recupera o nome salvo (correção principal)
let nomeUser = localStorage.getItem("nomeUser");

let jogoAtivo = true;
let tentativas = 0;
let limite = 3;

// 🔹 Salva o nome antes de ir para o game.html
function iniciaJogo() {
    let nomeUser = document.getElementById("nomeUser").value;
    localStorage.setItem("nomeUser", nomeUser);
    window.location.href = "game.html"
}

// 🔹 Evita erro se o elemento não existir
let total = document.getElementById("totalTentativas");
if (total) {
    total.innerText = tentativas;
}

function start() {
    if (!jogoAtivo) return;

    let input = document.getElementById("chute");
    let palpite = parseInt(input.value);

    if (isNaN(palpite) || palpite < 1 || palpite > 10) {
        document.getElementById("batata").innerText =
            "Digite um número entre 1 e 10!";
        return;
    }

    tentativas++;

    if (total) {
        total.innerText = tentativas;
    }

    document.getElementById("batata").innerText =
        nomeUser + " Aguardando resultado...";

    document.getElementById("cabra").src = "https://i.gifer.com/ZKZg.gif";

    if (espera) {
        espera.currentTime = 0;
        espera.play();
    }

    setTimeout(() => verificarResultado(palpite), 1000);

    input.value = "";
}

function verificarResultado(palpite) {

    if (palpite === numSec) {

        document.getElementById("batata").innerText =
            nomeUser + " 🎉 Você acertou!";

        document.getElementById("cabra").src = "https://img.freepik.com/fotos-premium/silhueta-de-um-homem-vencedor-segurando-o-premio-da-taca-do-trofeu-de-ouro_10139-262.jpg?semt=ais_hybrid&w=740&q=80";

        if (acerto) {
            acerto.currentTime = 0;
            acerto.play();
        }

        jogoAtivo = false;
        return;
    }

    if (tentativas >= limite) {

        document.getElementById("batata").innerText =
            nomeUser + " ❌ Game Over! O número era " + numSec;

        document.getElementById("cabra").src = "https://www.veinerd.com/uploads/products/large/over-estampa.jpg";

        if (vixi) {
            vixi.currentTime = 0;
            vixi.play();
        }

        jogoAtivo = false;
        return;
    }

    if (palpite < numSec) {
        document.getElementById("batata").innerText =
            nomeUser + " Muito baixo! Tente um número MAIOR.";
    } else {
        document.getElementById("batata").innerText =
            nomeUser + " Muito alto! Tente um número MENOR.";
    }

    document.getElementById("cabra").src = "https://media.istockphoto.com/id/523151561/pt/foto/peso-pesado.jpg?s=1024x1024&w=is&k=20&c=r6r5hvXl8G8FIpESRyWdUV9vxX_ZQ9N6yaIpHzL-gpg=";

    if (erro) {
        erro.currentTime = 0;
        erro.play();
    }
}

function reset() {
    location.reload();
}