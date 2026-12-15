class CarrinhoPage {
  prosseguirParaCheckout() {
    cy.contains('.check_out', 'Proceed To Checkout').click()
  }
}

export default new CarrinhoPage()
