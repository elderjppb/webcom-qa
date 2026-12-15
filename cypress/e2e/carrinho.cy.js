import produtoPage from '../support/pages/produtoPage'

describe('REQ03 - Adição de itens ao carrinho', () => {
  it('CT09 - Adicionar 1 unidade a partir da página de detalhes', () => {
    produtoPage.visitar(1)
    produtoPage.adicionarAoCarrinho('1')
    cy.get('#cartModal').should('contain', 'Your product has been added to cart.')
    produtoPage.irParaCarrinho()

    cy.get('#product-1 .cart_description').should('contain', 'Blue Top')
    cy.get('#product-1 .cart_price p').should('have.text', 'Rs. 500')
    cy.get('#product-1 .cart_quantity button').should('have.text', '1')
    cy.get('#product-1 .cart_total_price').should('have.text', 'Rs. 500')
    cy.screenshot('CT09-carrinho-1-unidade', { capture: 'runner' })
  })

  it('CT10 - Adicionar 4 unidades e conferir o total do item', () => {
    produtoPage.visitar(2)
    produtoPage.adicionarAoCarrinho('4')
    cy.get('#cartModal').should('contain', 'Your product has been added to cart.')
    produtoPage.irParaCarrinho()

    cy.get('#product-2 .cart_description').should('contain', 'Men Tshirt')
    cy.get('#product-2 .cart_price p').should('have.text', 'Rs. 400')
    cy.get('#product-2 .cart_quantity button').should('have.text', '4')
    cy.get('#product-2 .cart_total_price').should('have.text', 'Rs. 1600')
    cy.screenshot('CT10-carrinho-4-unidades', { capture: 'runner' })
  })
})
