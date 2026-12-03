# Anitta — Página de Fã

Página web interativa dedicada à cantora brasileira **Anitta**, construída com **HTML5, CSS3 e JavaScript**, apresentando uma biografia introdutória, foto, lista de sucessos e botões interativos.

## O que a página contém

- **Biografia:** apresentação resumida sobre a artista, início de carreira em 2010, estilo (pop e funk) e performances.
- **Imagem e lista de sucessos:** exibe `imagem/anitta-image.jpg` e destaca faixas como *Bang*, *Meiga e Abusada*, *Mostrar das Poderosas*, *Paradinha* e *Vai Malandra*.
- **Seções interativas (`#sim`, `#nao` e `#video-btn`):** botões de resposta (*"Você gosta da Anitta?"*) e botão para assistir a um sucesso no YouTube, integrados ao script em `script/index.js`.

## Estrutura do repositório

- [`html`](https://github.com/pablo-felipe-reis/site-anitta/commit/2ec2d2ab9479afc1af90baf9f4e3548a8729abb8): estrutura HTML e estilos do layout da página de fãs.
- `index.html`: arquivo HTML principal na raiz do repositório.
- `CSS/styles.css`: folha de estilos externa vinculada à página.
- `script/index.js`: script JavaScript carregado com `defer` para interações dos botões.
- `imagem/anitta-image.jpg`: imagem exibida na galeria/cartão da artista.
- `.gitignore` e `.vscode`: configurações do Git e do ambiente de desenvolvimento.

## Como visualizar

1. Abra o arquivo HTML (`html` ou `index.html`) diretamente em um navegador ou rode um servidor local na pasta do projeto (ex.: `npx serve` ou `python -m http.server`).
2. Certifique-se de que as pastas `CSS`, `script` e `imagem` estejam no mesmo diretório para carregar estilos, scripts e a imagem corretamente.
