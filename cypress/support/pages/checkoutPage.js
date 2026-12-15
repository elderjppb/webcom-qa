class CheckoutPage {
  enderecoDeEntrega() {
    return cy.get('#address_delivery')
  }

  finalizarPedido(comentario) {
    cy.get('textarea[name="message"]').type(comentario)
    cy.contains('a', 'Place Order').click()
  }

  pagar(pagamento) {
    cy.get('[data-qa="name-on-card"]').type(pagamento.nomeNoCartao)
    cy.get('[data-qa="card-number"]').type(pagamento.numeroCartao)
    cy.get('[data-qa="cvc"]').type(pagamento.cvc)
    cy.get('[data-qa="expiry-month"]').type(pagamento.mesValidade)
    cy.get('[data-qa="expiry-year"]').type(pagamento.anoValidade)
    cy.get('[data-qa="pay-button"]').click()
  }
}

export default new CheckoutPage()
