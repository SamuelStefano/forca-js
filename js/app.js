const MAX_ERROS = 6;

let palavra = "";
let categoria = "";
let letrasCertas = [];
let erradas = [];
let erros = 0;
let acabou = false;

function novoJogo() {
  const sorteio = sortearPalavra();
  palavra = sorteio.palavra;
  categoria = sorteio.categoria;
  letrasCertas = [];
  erradas = [];
  erros = 0;
  acabou = false;
  computou = false;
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

let placar = carregarPlacar();
let computou = false;

function carregarPlacar() {
  const salvo = localStorage.getItem("forca-placar");
  if (salvo) return JSON.parse(salvo);
  return { vitorias: 0, derrotas: 0, sequencia: 0 };
}

function salvarPlacar() {
  localStorage.setItem("forca-placar", JSON.stringify(placar));
}

function registrarResultado() {
  if (computou) return;
  computou = true;
  if (venceu()) {
    placar.vitorias++;
    placar.sequencia++;
  } else {
    placar.derrotas++;
    placar.sequencia = 0;
  }
  salvarPlacar();
}

function desenharPlacar() {
  document.getElementById("vitorias").textContent = placar.vitorias;
  document.getElementById("derrotas").textContent = placar.derrotas;
  document.getElementById("sequencia").textContent = placar.sequencia;
}

function montarTeclado() {
  const teclado = document.getElementById("teclado");
  teclado.innerHTML = "";
  ALFABETO.forEach((letra) => {
    const botao = document.createElement("button");
    botao.textContent = letra;
    botao.className = "tecla";
    botao.setAttribute("aria-label", "Letra " + letra);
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
  document.getElementById("categoria").textContent = categoria;
  desenharBoneco();
  atualizarTeclado();

  if (acabou) registrarResultado();
  desenharPlacar();

  const status = document.getElementById("status");
  status.classList.remove("venceu", "perdeu");
  if (acabou && venceu()) {
    status.textContent = "Você venceu!";
    status.classList.add("venceu");
  } else if (acabou) {
    status.textContent = "Você perdeu! A palavra era " + palavra + ".";
    status.classList.add("perdeu");
  } else {
    status.textContent = "Vidas restantes: " + (MAX_ERROS - erros);
  }
}

document.getElementById("novo-jogo").addEventListener("click", novoJogo);

document.addEventListener("keydown", (e) => {
  const letra = e.key.toUpperCase();
  if (letra >= "A" && letra <= "Z" && letra.length === 1) {
    jogar(letra);
  }
});

novoJogo();
