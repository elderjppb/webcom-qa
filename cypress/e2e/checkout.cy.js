import produtoPage from '../support/pages/produtoPage'
import carrinhoPage from '../support/pages/carrinhoPage'
import checkoutPage from '../support/pages/checkoutPage'
import { novoUsuario } from '../support/dados'

describe('REQ04 - Finalização da compra', () => {
  it('CT13 - Finalizar compra com endereço e pagamento válidos', () => {
    const usuario = novoUsuario()
    const pagamento = {
      nomeNoCartao: 'Elder Tavares',
      numeroCartao: '4111111111111111',
      cvc: '123',
      mesValidade: '12',
      anoValidade: '2030',
    }

    cy.criarContaViaApi(usuario)
    cy.login(usuario.email, usuario.senha)

    produtoPage.visitar(1)
    produtoPage.adicionarAoCarrinho('1')
    produtoPage.irParaCarrinho()
    carrinhoPage.prosseguirParaCheckout()

    checkoutPage.enderecoDeEntrega()
      .should('contain', `${usuario.primeiroNome} ${usuario.sobrenome}`)
      .should('contain', usuario.endereco)
      .should('contain', usuario.cidade)
    cy.contains('#cart_info', 'Blue Top').should('be.visible')
    cy.contains('#cart_info tr', 'Total Amount').should('contain', 'Rs. 500')

    checkoutPage.finalizarPedido('Entregar em horário comercial.')
    checkoutPage.pagar(pagamento)

    cy.get('[data-qa="order-placed"]').should('contain', 'Order Placed!')
    cy.contains('Congratulations! Your order has been confirmed!').should('be.visible')
    cy.screenshot('CT13-pedido-confirmado', { capture: 'runner' })
  })

  it('CT14 - Exigir login ao prosseguir para o checkout', () => {
    produtoPage.visitar(1)
    produtoPage.adicionarAoCarrinho('1')
    produtoPage.irParaCarrinho()
    carrinhoPage.prosseguirParaCheckout()

    cy.get('#checkoutModal')
      .should('be.visible')
      .should('contain', 'Register / Login account to proceed on checkout.')
    cy.url().should('include', '/view_cart')
    cy.screenshot('CT14-janela-de-login', { capture: 'runner' })

    cy.get('#checkoutModal a[href="/login"]').click()
    cy.url().should('include', '/login')
    cy.contains('h2', 'Login to your account').should('be.visible')
    cy.contains('h2', 'New User Signup!').should('be.visible')
    cy.screenshot('CT14-pagina-de-login', { capture: 'runner' })
  })
})
