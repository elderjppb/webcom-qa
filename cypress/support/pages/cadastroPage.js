class CadastroPage {
  visitar() {
    cy.visit('/login')
  }

  iniciarCadastro(nome, email) {
    cy.get('[data-qa="signup-name"]').type(nome)
    cy.get('[data-qa="signup-email"]').type(email)
    cy.get('[data-qa="signup-button"]').click()
  }

  formularioDaConta(nome, email) {
    cy.contains('h2', 'Enter Account Information').should('be.visible')
    cy.get('[data-qa="name"]').should('have.value', nome)
    cy.get('[data-qa="email"]').should('have.value', email).should('be.disabled')
  }

  preencherDadosDaConta(usuario) {
    cy.get('#id_gender1').check()
    cy.get('[data-qa="password"]').type(usuario.senha)
    cy.get('[data-qa="days"]').select(usuario.dia)
    cy.get('[data-qa="months"]').select(usuario.nomeMes)
    cy.get('[data-qa="years"]').select(usuario.ano)
    cy.get('[data-qa="first_name"]').type(usuario.primeiroNome)
    cy.get('[data-qa="last_name"]').type(usuario.sobrenome)
    cy.get('[data-qa="company"]').type(usuario.empresa)
    cy.get('[data-qa="address"]').type(usuario.endereco)
    cy.get('[data-qa="address2"]').type(usuario.endereco2)
    cy.get('[data-qa="country"]').select(usuario.pais)
    cy.get('[data-qa="state"]').type(usuario.estado)
    cy.get('[data-qa="city"]').type(usuario.cidade)
    cy.get('[data-qa="zipcode"]').type(usuario.cep)
    cy.get('[data-qa="mobile_number"]').type(usuario.celular)
  }

  criarConta() {
    cy.get('[data-qa="create-account"]').click()
  }
}

export default new CadastroPage()
