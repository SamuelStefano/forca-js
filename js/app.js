const MAX_ERROS = 6;

let palavra = "";
let letrasCertas = [];
let erros = 0;
let acabou = false;

function novoJogo() {
  palavra = sortearPalavra();
  letrasCertas = [];
  erros = 0;
  acabou = false;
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
  if (acabou || letrasCertas.includes(letra)) return;

  if (palavra.includes(letra)) {
    letrasCertas.push(letra);
  } else {
    erros++;
  }

  if (venceu()) acabou = true;
  if (erros >= MAX_ERROS) acabou = true;

  desenhar();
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
