import produtosPage from '../support/pages/produtosPage'
import produtoPage from '../support/pages/produtoPage'

describe('REQ02 - Pesquisa e visualização de produtos', () => {
  it('CT05 - Pesquisar produtos pelo termo "top" (nome e preço)', () => {
    produtosPage.visitar()
    produtosPage.pesquisar('top')

    cy.contains('h2.title', 'Searched Products').should('be.visible')
    produtosPage.resultados().should('have.length', 14)

    cy.contains('.productinfo', 'Blue Top').should('contain', 'Rs. 500')
    cy.contains('.productinfo', 'Winter Top').should('contain', 'Rs. 600')
    cy.contains('.productinfo', 'Summer White Top').should('contain', 'Rs. 400')
    cy.contains('.productinfo', 'Madame Top For Women').should('contain', 'Rs. 1000')
    cy.contains('.productinfo', 'Fancy Green Top').should('contain', 'Rs. 700')
    cy.contains('.productinfo', 'Sleeves Printed Top - White').should('contain', 'Rs. 499')
    cy.contains('.productinfo', 'Half Sleeves Top Schiffli Detailing - Pink').should('contain', 'Rs. 359')
    cy.contains('.productinfo', 'Frozen Tops For Kids').should('contain', 'Rs. 278')
    cy.contains('.productinfo', 'Full Sleeves Top Cherry - Pink').should('contain', 'Rs. 679')
    cy.contains('.productinfo', 'Printed Off Shoulder Top - White').should('contain', 'Rs. 315')
    cy.contains('.productinfo', 'Sleeves Top and Short').should('contain', 'Rs. 478')
    cy.contains('.productinfo', 'Little Girls Mr. Panda Shirt').should('contain', 'Rs. 1200')
    cy.contains('.productinfo', 'Colour Blocked Shirt').should('contain', 'Rs. 849')
    cy.contains('.productinfo', 'Lace Top For Women').should('contain', 'Rs. 1400')

    cy.contains('.productinfo', 'Men Tshirt').should('not.exist')
    cy.contains('.productinfo', 'Stylish Dress').should('not.exist')
    cy.screenshot('CT05-pesquisa-top', { capture: 'runner' })
  })

  it('CT06 - Visualizar os detalhes do produto "Blue Top"', () => {
    produtosPage.visitar()
    produtosPage.abrirDetalhes(1)

    cy.url().should('include', '/product_details/1')
    produtoPage.nome().should('have.text', 'Blue Top')
    produtoPage.preco().should('have.text', 'Rs. 500')
    cy.get('.product-information')
      .should('contain', 'Category: Women > Tops')
      .should('contain', 'Availability: In Stock')
      .should('contain', 'Condition: New')
      .should('contain', 'Brand: Polo')
    cy.get('#quantity').should('have.value', '1')
    cy.get('button.cart').should('be.visible')
    cy.screenshot('CT06-detalhes-blue-top', { capture: 'runner' })
  })
})
