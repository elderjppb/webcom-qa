class ProdutosPage {
  visitar() {
    cy.visit('/products')
  }

  pesquisar(termo) {
    cy.get('#search_product').type(termo)
    cy.get('#submit_search').click()
  }

  resultados() {
    return cy.get('.features_items .productinfo')
  }

  abrirDetalhes(idProduto) {
    cy.get(`a[href="/product_details/${idProduto}"]`).click()
  }
}

export default new ProdutosPage()
