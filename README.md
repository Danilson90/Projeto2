🍔 Bizu Lanches

Aplicação web responsiva de cardápio digital e pedidos online desenvolvida para a lanchonete Bizu Lanches. O sistema permite navegar pelo cardápio dinâmico, filtrar pratos, gerenciar itens na sacola de compras e gerar pagamentos via Pix (QR Code e Copia e Cola).

✨ Funcionalidades

Cardápio Dinâmico: Carregamento automático de pratos e categorias consumindo a API pública TheMealDB.

Busca e Filtros: Pesquisa em tempo real por nome do prato e filtro por categoria.

Sacola de Compras (Carrinho):

Adição de itens com cálculo automático de subtotal e total.

Controle de quantidade (+ / -) e remoção automática ao zerar o item.

Persistência de dados no navegador utilizando localStorage.

Contador dinâmico de itens no cabeçalho.

Pagamento via Pix:

Geração de payload Pix no padrão BACEN (com cálculo de CRC16).

Exibição dinâmica de QR Code e opção Pix Copia e Cola com botão de cópia rápida.

Página de Localização: Informações de endereço, horário de funcionamento, contato e mapa interativo incorporado.

Testes Automatizados (E2E): Suíte de testes com Cypress validando o fluxo do carrinho de compras.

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

Acesse no navegador (geralmente em http://127.0.0.1:5500/index.html).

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


📄 Licença