describe('Carrinho de Compras - Bizu Lanches', () => {
  beforeEach(() => {
    // Limpa o localStorage antes de cada teste para garantir o carrinho vazio
    cy.clearLocalStorage();
    
    // Acesse a URL onde seu projeto está rodando (ex: Live Server do VS Code)
    cy.visit(' https://projeto2-sandy-seven.vercel.app/');
  });

  it('deve adicionar um lanche ao carrinho e atualizar o contador e o total', () => {
    // 1. Verifica se o carrinho começa zerado
    cy.get('#cart-count').should('have.text', '0');

    // 2. Aguarda os cards do cardápio carregarem da API e clica em "Adicionar" no primeiro item
    cy.get('#lista-cardapio .card', { timeout: 10000 }).should('have.length.greaterThan', 0);
    cy.get('#lista-cardapio .card').first().contains('button', 'Adicionar').click();

    // 3. Verifica se o badge do carrinho mudou para 1
    cy.get('#cart-count').should('have.text', '1');

    // 4. Abre a sacola (offcanvas) clicando no botão do carrinho no cabeçalho
    cy.get('[data-bs-target="#carrinhoOffcanvas"]').click();

    // 5. Verifica se o offcanvas abriu, tem 1 item listado, valor diferente de zero e botão Pix habilitado
    cy.get('#carrinhoOffcanvas').should('be.visible');
    cy.get('#carrinho-itens > div').should('have.length', 1);
    cy.get('#carrinho-total').should('not.have.text', 'R$ 0,00');
    cy.get('#btn-finalizar-pix').should('not.be.disabled');
  });

  it('deve aumentar e remover a quantidade de um item na sacola', () => {
    // Adiciona o primeiro item
    cy.get('#lista-cardapio .card', { timeout: 10000 }).first().contains('button', 'Adicionar').click();
    
    // Abre a sacola
    cy.get('[data-bs-target="#carrinhoOffcanvas"]').click();

    // Clica no botão "+" dentro do carrinho
    cy.get('#carrinho-itens').contains('button', '+').click();
    cy.get('#cart-count').should('have.text', '2');

    // Clica no botão "-" duas vezes para esvaziar o carrinho
    cy.get('#carrinho-itens').contains('button', '-').click();
    cy.get('#carrinho-itens').contains('button', '-').click();

    // Verifica se voltou ao estado vazio
    cy.get('#cart-count').should('have.text', '0');
    cy.get('#carrinho-itens').should('contain.text', 'Sua sacola está vazia.');
    cy.get('#btn-finalizar-pix').should('be.disabled');
  });
});