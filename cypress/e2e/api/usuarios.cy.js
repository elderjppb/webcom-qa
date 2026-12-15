import { novoUsuario } from '../../support/dados'

describe('API - Usuários', () => {
  it('API05 - Criar, consultar, validar login e excluir uma conta', () => {
    const usuario = novoUsuario()

    cy.criarContaViaApi(usuario)

    cy.request('GET', `/api/getUserDetailByEmail?email=${usuario.email}`).then((response) => {
      expect(response.status).to.eq(200)
      expect(response.statusText).to.eq('OK')

      const resposta = JSON.parse(response.body)
      expect(resposta.responseCode).to.eq(200)
      expect(resposta.user.email).to.eq(usuario.email)
      expect(resposta.user.name).to.eq(usuario.nome)
    })

    cy.request({
      method: 'POST',
      url: '/api/verifyLogin',
      form: true,
      body: { email: usuario.email, password: usuario.senha },
    }).then((response) => {
      expect(response.status).to.eq(200)
      expect(response.statusText).to.eq('OK')

      const resposta = JSON.parse(response.body)
      expect(resposta.responseCode).to.eq(200)
      expect(resposta.message).to.eq('User exists!')
    })

    cy.request({
      method: 'DELETE',
      url: '/api/deleteAccount',
      form: true,
      body: { email: usuario.email, password: usuario.senha },
    }).then((response) => {
      expect(response.status).to.eq(200)
      expect(response.statusText).to.eq('OK')

      const resposta = JSON.parse(response.body)
      expect(resposta.responseCode).to.eq(200)
      expect(resposta.message).to.eq('Account deleted!')
    })
  })

  it('API06 - POST /api/verifyLogin com usuário inexistente', () => {
    cy.request({
      method: 'POST',
      url: '/api/verifyLogin',
      form: true,
      body: { email: 'nao.existe.webcom@teste.com', password: 'Senha@123' },
    }).then((response) => {
      expect(response.status).to.eq(200)
      expect(response.statusText).to.eq('OK')

      const resposta = JSON.parse(response.body)
      expect(resposta.responseCode).to.eq(404)
      expect(resposta.message).to.eq('User not found!')
    })
  })

  it('API07 - POST /api/verifyLogin sem o e-mail', () => {
    cy.request({
      method: 'POST',
      url: '/api/verifyLogin',
      form: true,
      body: { password: 'Senha@123' },
    }).then((response) => {
      expect(response.status).to.eq(200)
      expect(response.statusText).to.eq('OK')

      const resposta = JSON.parse(response.body)
      expect(resposta.responseCode).to.eq(400)
      expect(resposta.message).to.eq('Bad request, email or password parameter is missing in POST request.')
    })
  })
})
