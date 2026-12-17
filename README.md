# 🍔 Bizu Lanches

Projeto de desenvolvimento web — Lanchonete virtual

📌 Sobre o projeto

O Bizu Lanches é um projeto de desenvolvimento web criado com o objetivo de simular o site de uma lanchonete, oferecendo funcionalidades básicas como login, cardápios, localização e etc.

O projeto apresenta um cardápio interativo, sistema de busca, filtros por categoria, carrinho de compras e simulação de pagamento via Pix.

🚀 Funcionalidades
Página inicial: apresentação da lanchonete com carrossel de imagens.
Cardápio: exibição de lanches com imagens, descrições e preços.
Busca de produtos: pesquisa de lanches pelo nome.
Filtro por categoria: organização dos produtos por categorias.
Carrinho de compras: adicionar, remover e alterar a quantidade de produtos.
Pagamento via Pix: geração de QR Code e código Pix Copia e Cola para demonstração.
Login e cadastro: formulário para criação de conta e autenticação demonstrativa.
Localização: página destinada às informações de localização da lanchonete.
🛠️ Tecnologias utilizadas
HTML5 — estruturação das páginas.
CSS3 — estilização e personalização visual.
JavaScript — funcionalidades e interatividade.
Bootstrap 5 — responsividade e componentes visuais.
Bootstrap Icons — ícones utilizados no site.
Google Fonts — tipografia.
TheMealDB API — obtenção de imagens e informações de refeições.
QR Server API — geração visual de QR Codes.
📂 Estrutura do projeto
text
Bizu-Lanches/
│
├── index.html
├── localizacao.html
├── style.css
├── script.js
│
└── img/
    ├── hamburguer1.jpg
    ├── hamburguer2.jpg
    └── hamburguer3.jpg

⚙️ Como executar o projeto
Baixe ou clone o repositório.
Abra a pasta do projeto no Visual Studio Code.
Verifique se todos os arquivos e imagens estão nas pastas corretas.
Abra o arquivo index.html utilizando a extensão Live Server ou um navegador.

Importante: é necessária uma conexão com a internet para carregar as bibliotecas externas e consultar as APIs utilizadas.

🎯 Objetivo acadêmico

Este projeto foi desenvolvido como parte do aprendizado no curso de programação, com o objetivo de colocar em prática conhecimentos de HTML, CSS e JavaScript.

Durante o desenvolvimento, foram trabalhados conceitos como manipulação do DOM, funções JavaScript, eventos, armazenamento local com LocalStorage, consumo de APIs e desenvolvimento de interfaces responsivas.

👨‍💻 Participantes do projeto:

Nome: Danilsson e Akin

Curso: Programação
🍔 Bizu Lanches

Sistema web responsivo para lanchonete, desenvolvido com foco em experiência do usuário (UX), permitindo visualizar o cardápio dinâmico, filtrar pratos, gerenciar uma sacola de compras, realizar login/cadastro e gerar pagamentos via Pix (QR Code e Copia e Cola).

📋 Índice

Sobre o Projeto

Funcionalidades

Tecnologias Utilizadas

APIs Integradas

Estrutura de Arquivos

Como Executar o Projeto

Configuração do Pix

Autor

🎯 Sobre o Projeto

O Bizu Lanches é uma plataforma de pedidos online criada para facilitar a interação entre clientes e a lanchonete. O site conta com uma página principal rica em recursos interativos e uma página dedicada à localização física do estabelecimento em Porto Alegre/RS.

✨ Funcionalidades

Vitrine & Carrossel: Banner rotativo em destaque apresentando os principais lanches da casa.

Cardápio Dinâmico: Carregamento automático de pratos com busca em tempo real por nome e filtro por categorias.

Sacola de Compras (Offcanvas):

Adicionar e remover itens.

Controle de quantidade (+ / -).

Cálculo automático do valor total.

Persistência de dados utilizando localStorage (os itens não somem ao recarregar a página).

Pagamento via Pix:

Geração dinâmica de payload no padrão BACEN (EMV) com cálculo de CRC16.

Exibição de QR Code gerado automaticamente.

Função Pix Copia e Cola com botão de cópia rápida.

Sistema de Autenticação (Modal):

Cadastro de novos clientes (Nome, Telefone, E-mail e Senha).

Login com validação e exibição do nome do usuário na barra de navegação.

Armazenamento local via localStorage.

Página de Localização (localizacao.html):

Endereço completo, horário de funcionamento, telefone e mapa interativo integrado do Google Maps com rota direta.

🛠 Tecnologias Utilizadas

HTML5: Estruturação semântica das páginas.

CSS3: Estilização personalizada, animações, responsividade e efeitos de hover.

Bootstrap 5.3: Sistema de grid, componentes (Navbar, Carousel, Modal, Offcanvas, Cards) e utilitários responsivos.

Bootstrap Icons: Ícones vetoriais utilizados em toda a interface.

Google Fonts: Tipografia Poppins.

JavaScript (ES6+): Manipulação do DOM, consumo de APIs assíncronas (fetch), lógica de carrinho, gerenciamento de sessão e algoritmo gerador de Pix.

Cypress (testes end-to-end)

🔌 APIs Integradas

TheMealDB API: Utilizada para popular dinamicamente o cardápio, categorias, imagens e descrições dos pratos.

GoQR / QR Server API: Utilizada para converter o código EMV do Pix em uma imagem de QR Code escaneável.

Google Maps Embed: Utilizado na página de localização para exibir o mapa interativo da lanchonete.

📁 Estrutura de Arquivos

bizu-lanches/
├── img/
│   ├── hamburguer1.jpg      # Imagem 1 do carrossel
│   ├── hamburguer2.jpg      # Imagem 2 do carrossel
│   └── hamburguer3.jpg      # Imagem 3 do carrossel
├── index.html               # Página principal (Home, Cardápio, Carrinho, Pix e Login)
├── localizacao.html         # Página de endereço, horários e mapa
├── style.css                # Folha de estilos personalizada
├── script.js                # Lógica da aplicação, APIs, carrinho, Pix e autenticação
└── README.md                # Documentação do projeto


🚀 Como Executar o Projeto

Por ser um projeto front-end estático, não há necessidade de instalar dependências complexas:

Clone este repositório (ou baixe os arquivos):

git clone https://github.com/seu-usuario/bizu-lanches.git


Acesse a pasta do projeto:

cd bizu-lanches


Abra no navegador:

Dê um duplo clique no arquivo index.html, ou

Utilize uma extensão como o Live Server no VS Code para rodar em um servidor local.

Nota: Certifique-se de manter uma conexão com a internet para que o Bootstrap (via CDN), as fontes, o mapa e a API do cardápio carreguem corretamente.

💳 Configuração do Pix

Para receber pagamentos reais na sua conta, edite a constante PIX_CONFIG no início do arquivo script.js:

const PIX_CONFIG = {
  chave: 'sua-chave-pix-aqui', // CPF, CNPJ, E-mail, Telefone (+5551...) ou Chave Aleatória
  nome: 'BIZU LANCHES',        // Máximo 25 caracteres (sem acentos)
  cidade: 'PORTO ALEGRE'       // Máximo 15 caracteres (sem acentos)
};


###################################################################################################################################################
###################################################################################################################################################
TESTES TESTES TESTES 



🛠️ Tecnologias Utilizadas

HTML5 & CSS3 (estilização customizada com Google Fonts Poppins)

Bootstrap 5.3 & Bootstrap Icons (layout responsivo, offcanvas do carrinho e modal de pagamento)

JavaScript (ES6+) (consumo de API com fetch, manipulação do DOM e localStorage)

API QR Server (geração visual do QR Code Pix)

Cypress (testes end-to-end)

📁 Estrutura de Arquivos

Projeto2/
├── index.html          # Página principal (Cardápio, Carrinho Offcanvas e Modal Pix)
├── localizacao.html    # Página com endereço, horários e mapa da lanchonete
├── style.css           # Estilos personalizados e responsividade
├── script.js           # Lógica do cardápio, carrinho, localStorage e gerador Pix
├── README.md           # Documentação do projeto
└── cypress/
    └── e2e/
        └── carrinho.cy.js  # Testes automatizados do carrinho de compras


🚀 Como Executar o Projeto

Clone ou baixe este repositório em sua máquina.

Abra a pasta do projeto no VS Code (ou editor de sua preferência).

Inicie um servidor local:

Utilizando a extensão Live Server do VS Code, clique com o botão direito em index.html e selecione Open with Live Server.

Acesse no navegador (geralmente em http://127.0.0.1:5500/index.html).https://projeto2-sandy-seven.vercel.app/

Nota: Para personalizar a chave Pix de destino, edite o objeto PIX_CONFIG no início do arquivo script.js.

🧪 Como Rodar os Testes (Cypress)

Certifique-se de ter o Node.js instalado e o servidor local do projeto rodando.

Instale as dependências de desenvolvimento:

npm init -y
npm install cypress --save-dev


Abra a interface interativa do Cypress:

npx cypress open


Selecione E2E Testing, escolha o navegador e clique no arquivo carrinho.cy.js.

Ou execute os testes diretamente via terminal (modo headless):

npx cypress run --spec "cypress/e2e/carrinho.cy.js"


