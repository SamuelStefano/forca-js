# Jogo da Forca — JavaScript

Jogo da Forca feito com HTML, CSS e JavaScript puro (vanilla), **sem banco de dados** e sem frameworks. Toda a lógica e o estado do jogo vivem no navegador.

Versão irmã em PHP: [forca-php](https://github.com/SamuelStefano/forca-php) — mesmo jogo, abordagem server-side, para comparação.

## Como rodar

Não precisa de build nem servidor. Basta abrir o `index.html` no navegador.

Ou subir um servidor estático simples:

```bash
npx serve .
# ou
python3 -m http.server 8081
```

E acessar `http://localhost:8081`.

## Funcionalidades

- Sorteio de palavras por categoria (Animais, Frutas, Países, Tecnologia)
- Dica da categoria
- Boneco da forca em SVG que progride a cada erro
- Teclado físico e teclado virtual na tela
- Letras já usadas ficam desabilitadas e coloridas (verde acerto / vermelho erro)
- Placar de vitórias, derrotas e sequência salvo no navegador (localStorage)
- Layout responsivo e acessível

## Entregas de valor (versionamento semântico)

Cada versão é um incremento funcional que já poderia ir para produção.

| Versão | Entrega |
|--------|---------|
| v0.1.0 | Jogo mínimo jogável pelo teclado |
| v0.2.0 | Boneco da forca em SVG progressivo |
| v0.3.0 | Teclado virtual clicável com letras usadas |
| v0.4.0 | Categorias, dica, vidas e botão "Nova palavra" |
| v0.5.0 | Placar persistente com localStorage |
| v1.0.0 | Polish de produção: responsivo, acessibilidade e animações |

### Por que versionamento semântico de produção

O versionamento segue o padrão **SemVer** (`MAJOR.MINOR.PATCH`):

- **MAJOR** (`1.x.x`): muda algo que quebra compatibilidade.
- **MINOR** (`x.1.x`): adiciona uma funcionalidade nova.
- **PATCH** (`x.x.1`): corrige um bug.

A parte "de produção" é o ponto principal: cada versão é uma **entrega de valor**,
ou seja, um estado do jogo que já poderia ir ao ar e ser usado pelo jogador. Não são
commits de rascunho ("wip", "ajustei o css"), e sim incrementos completos — a pergunta
em cada release é "isso entrega valor pro usuário?". Por isso a v0.1.0 já é um jogo
jogável, e cada versão seguinte soma uma funcionalidade utilizável, até a v1.0.0
pronta para produção.

## Arquitetura: por que client-side

Aqui o jogo roda inteiro no navegador. O JavaScript sorteia a palavra, guarda o estado em variáveis na memória e atualiza o HTML direto pelo DOM, sem nenhuma ida ao servidor. O placar é salvo no `localStorage`, que é um armazenamento do próprio navegador.

Isso deixa o jogo instantâneo (cada tecla responde na hora) e fácil de hospedar — é só um conjunto de arquivos estáticos. A contrapartida é que tudo fica visível e editável pelo usuário: a palavra sorteada está na memória do navegador e dá para "trapacear" pelo console. Esse é justamente o contraste com a versão PHP, onde o estado fica protegido no servidor.

## Licença

MIT — Samuel Stefano
