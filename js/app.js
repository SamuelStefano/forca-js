const MAX_ERROS = 6;

let palavra = "";
let letrasCertas = [];
let erradas = [];
let erros = 0;
let acabou = false;

function novoJogo() {
  palavra = sortearPalavra();
  letrasCertas = [];
  erradas = [];
  erros = 0;
  acabou = false;
  montarTeclado();
  desenhar();
}

function mascarar() {
  return palavra
    .split("")
    .map((l) => (letrasCertas.includes(l) ? l : "_"))
    .join(" ");
}

function venceu() {
  return palavra.split("").every((l) => letrasCertas.includes(l));
}

function jogar(letra) {
  if (acabou || letrasCertas.includes(letra) || erradas.includes(letra)) return;

  if (letra >= "A" && letra <= "Z" && letra.length === 1) {
    if (palavra.includes(letra)) {
      letrasCertas.push(letra);
    } else {
      erradas.push(letra);
      erros++;
    }
  } else {
    return;
  }

  if (venceu()) acabou = true;
  if (erros >= MAX_ERROS) acabou = true;

  desenhar();
}

const ALFABETO = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

function montarTeclado() {
  const teclado = document.getElementById("teclado");
  teclado.innerHTML = "";
  ALFABETO.forEach((letra) => {
    const botao = document.createElement("button");
    botao.textContent = letra;
    botao.className = "tecla";
    botao.addEventListener("click", () => jogar(letra));
    teclado.appendChild(botao);
  });
}

function atualizarTeclado() {
  document.querySelectorAll(".tecla").forEach((botao) => {
    const letra = botao.textContent;
    const usada = letrasCertas.includes(letra) || erradas.includes(letra);
    botao.disabled = usada || acabou;
    botao.classList.toggle("certa", letrasCertas.includes(letra));
    botao.classList.toggle("errada", erradas.includes(letra));
  });
}

function desenharBoneco() {
  document.querySelectorAll(".forca .parte").forEach((parte) => {
    const erroDaParte = Number(parte.dataset.erro);
    parte.classList.toggle("visivel", erroDaParte <= erros);
  });
}

function desenhar() {
  document.getElementById("palavra").textContent = mascarar();
  desenharBoneco();
  atualizarTeclado();

  const status = document.getElementById("status");
  if (acabou && venceu()) {
    status.textContent = "Você venceu!";
  } else if (acabou) {
    status.textContent = "Você perdeu! A palavra era " + palavra + ".";
  } else {
    status.textContent = "Erros: " + erros + " / " + MAX_ERROS;
  }
}

document.addEventListener("keydown", (e) => {
  const letra = e.key.toUpperCase();
  if (letra >= "A" && letra <= "Z" && letra.length === 1) {
    jogar(letra);
  }
});

novoJogo();
