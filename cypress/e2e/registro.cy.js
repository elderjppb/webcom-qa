import cadastroPage from '../support/pages/cadastroPage'
import { novoUsuario } from '../support/dados'

describe('REQ01 - Registro de usuário', () => {
  it('CT01 - Cadastrar usuário com dados válidos', () => {
    const usuario = novoUsuario()

    cadastroPage.visitar()
    cadastroPage.iniciarCadastro(usuario.nome, usuario.email)
    cadastroPage.formularioDaConta(usuario.nome, usuario.email)
    cadastroPage.preencherDadosDaConta(usuario)
    cadastroPage.criarConta()

    cy.get('[data-qa="account-created"]').should('contain', 'Account Created!')
    cy.screenshot('CT01-conta-criada', { capture: 'runner' })
    cy.get('[data-qa="continue-button"]').click()
    cy.contains('Logged in as').should('contain', usuario.nome)
  })

  it('CT02 - Impedir cadastro com e-mail já cadastrado', () => {
    const usuario = novoUsuario()
    cy.criarContaViaApi(usuario)

    cadastroPage.visitar()
    cadastroPage.iniciarCadastro('Outro Usuario', usuario.email)

    cy.contains('p', 'Email Address already exist!').should('be.visible')
    cy.contains('Enter Account Information').should('not.exist')
    cy.get('[data-qa="create-account"]').should('not.exist')
    cy.screenshot('CT02-email-ja-cadastrado', { capture: 'runner' })
  })
})
