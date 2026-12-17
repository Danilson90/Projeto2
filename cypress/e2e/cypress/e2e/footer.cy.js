describe('Testes do Footer - Bizu Lanches', () => {
  beforeEach(() => {
    // Ajuste a URL conforme o servidor local (ex: Live Server na porta 5500)
    cy.visit(' https://projeto2-sandy-seven.vercel.app/');
    
    // Rola até o rodapé para garantir visibilidade em testes visuais
    cy.get('footer.footer-bizu').scrollIntoView();
  });

  it('Deve exibir o footer e a logo corretamente', () => {
    cy.get('footer.footer-bizu')
      .should('be.visible')
      .within(() => {
        cy.get('.footer-logo')
          .should('be.visible')
          .and('have.attr', 'href', '#inicio')
          .and('contain.text', 'BizuLanches');

        cy.get('.footer-logo i.bi-fire').should('be.visible');

        cy.get('.footer-descricao')
          .should('be.visible')
          .and('contain.text', 'Sabor de verdade, qualidade');
      });
  });

  it('Deve validar os links e atributos das redes sociais', () => {
    const redesSociais = [
      { label: 'Instagram', icon: '.bi-instagram' },
      { label: 'Facebook', icon: '.bi-facebook' },
      { label: 'WhatsApp', icon: '.bi-whatsapp' }
    ];

    cy.get('footer.footer-bizu .footer-social').within(() => {
      cy.get('a').should('have.length', 3);

      redesSociais.forEach((rede) => {
        cy.get(`a[aria-label="${rede.label}"]`)
          .should('be.visible')
          .and('have.attr', 'href')
          .and('not.be.empty');

        cy.get(`a[aria-label="${rede.label}"] i${rede.icon}`).should('exist');
      });
    });
  });

  it('Deve validar todos os "Links rápidos" e seus destinos (href)', () => {
    const linksEsperados = [
      { texto: 'Início', href: '#inicio' },
      { texto: 'Cardápio', href: '#cardapio' },
      { texto: 'Combos & Promoções', href: '#promocoes' },
      { texto: 'Localização', href: '#contato' }
    ];

    cy.get('footer.footer-bizu .footer-links').within(() => {
      cy.get('li a').should('have.length', linksEsperados.length);

      linksEsperados.forEach((link) => {
        cy.contains('a', link.texto)
          .should('be.visible')
          .and('have.attr', 'href', link.href);
      });
    });
  });

  it('Deve atualizar a URL com a âncora ao clicar em um link rápido', () => {
    cy.get('footer.footer-bizu .footer-links')
      .contains('a', 'Cardápio')
      .click();

    cy.hash().should('eq', '#cardapio');
  });

  it('Deve exibir as informações de contato corretas', () => {
    cy.get('footer.footer-bizu .footer-contato').within(() => {
      cy.contains('li', '(00) 00000-0000')
        .should('be.visible')
        .find('i.bi-telephone-fill')
        .should('exist');

      cy.contains('li', 'contato@bizulanches.com.br')
        .should('be.visible')
        .find('i.bi-envelope-fill')
        .should('exist');

      cy.contains('li', 'Seu endereço aqui')
        .should('be.visible')
        .find('i.bi-geo-alt-fill')
        .should('exist');
    });
  });

  it('Deve exibir o texto de copyright atualizado no rodapé inferior', () => {
    cy.get('footer.footer-bizu .footer-bottom')
      .should('be.visible')
      .and('contain.text', '© 2026 Bizu Lanches. Todos os direitos reservados.');
  });
});