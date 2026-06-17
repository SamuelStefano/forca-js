const CATEGORIAS = {
  "Animais": ["LEAO", "GIRAFA", "ELEFANTE", "CAVALO", "TUBARAO", "PERIQUITO"],
  "Frutas": ["ABACAXI", "MORANGO", "MELANCIA", "LARANJA", "GOIABA", "MARACUJA"],
  "Países": ["BRASIL", "ARGENTINA", "PORTUGAL", "JAPAO", "CANADA", "EGITO"],
  "Tecnologia": ["TECLADO", "MONITOR", "INTERNET", "ALGORITMO", "SERVIDOR", "COMPILADOR"],
};

function sortearPalavra() {
  const nomes = Object.keys(CATEGORIAS);
  const categoria = nomes[Math.floor(Math.random() * nomes.length)];
  const lista = CATEGORIAS[categoria];
  const palavra = lista[Math.floor(Math.random() * lista.length)];
  return { palavra, categoria };
}
