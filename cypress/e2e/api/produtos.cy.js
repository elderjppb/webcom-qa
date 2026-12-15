describe('API - Produtos', () => {
  it('API01 - GET /api/productsList retorna a lista de produtos', () => {
    cy.request('GET', '/api/productsList').then((response) => {
      expect(response.status).to.eq(200)
      expect(response.statusText).to.eq('OK')

      const resposta = JSON.parse(response.body)
      expect(resposta.responseCode).to.eq(200)
      expect(resposta.products).to.not.be.empty
      expect(resposta.products[0]).to.have.property('name')
      expect(resposta.products[0]).to.have.property('price')
    })
  })

  it('API02 - POST /api/productsList não é suportado', () => {
    cy.request('POST', '/api/productsList').then((response) => {
      expect(response.status).to.eq(200)
      expect(response.statusText).to.eq('OK')

      const resposta = JSON.parse(response.body)
      expect(resposta.responseCode).to.eq(405)
      expect(resposta.message).to.eq('This request method is not supported.')
    })
  })

  it('API03 - POST /api/searchProduct retorna produtos do termo pesquisado', () => {
    cy.request({
      method: 'POST',
      url: '/api/searchProduct',
      form: true,
      body: { search_product: 'jean' },
    }).then((response) => {
      expect(response.status).to.eq(200)
      expect(response.statusText).to.eq('OK')

      const resposta = JSON.parse(response.body)
      expect(resposta.responseCode).to.eq(200)
      expect(resposta.products).to.not.be.empty
      resposta.products.forEach((produto) => {
        expect(produto.category.category).to.eq('Jeans')
      })
    })
  })

  it('API04 - POST /api/searchProduct sem o parâmetro search_product', () => {
    cy.request('POST', '/api/searchProduct').then((response) => {
      expect(response.status).to.eq(200)
      expect(response.statusText).to.eq('OK')

      const resposta = JSON.parse(response.body)
      expect(resposta.responseCode).to.eq(400)
      expect(resposta.message).to.eq('Bad request, search_product parameter is missing in POST request.')
    })
  })
})
