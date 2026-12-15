class ProdutoPage {
  visitar(idProduto) {
    cy.visit(`/product_details/${idProduto}`)
  }

  nome() {
    return cy.get('.product-information h2')
  }

  preco() {
    return cy.get('.product-information span span')
  }

  adicionarAoCarrinho(quantidade) {
    cy.get('#quantity').clear().type(quantidade)
    cy.get('button.cart').click()
    cy.get('#cartModal').should('be.visible')
  }

  irParaCarrinho() {
    cy.get('#cartModal a[href="/view_cart"]').click()
  }
}

export default new ProdutoPage()
