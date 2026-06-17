const PALAVRAS = [
  "LEAO", "GIRAFA", "ELEFANTE", "CAVALO",
  "ABACAXI", "MORANGO", "MELANCIA", "LARANJA",
  "BRASIL", "ARGENTINA", "PORTUGAL", "JAPAO",
];

function sortearPalavra() {
  const i = Math.floor(Math.random() * PALAVRAS.length);
  return PALAVRAS[i];
}
