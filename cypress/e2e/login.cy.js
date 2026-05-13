describe('Login', () => {
  it('Login com dados válidos deve permitir entrada no sistema', () => {
    cy.visit('http://localhost:4000')
    cy.get('#username').click().type('julio.lima')
    cy.get('#login-section > :nth-child(3)').click().type('123456')
    cy.get('#login-section > .btn').click()

    //assert
    cy.contains('h4','Realizar Transferência').should('be.visible')

  })
  it('Login com dados invalidos devem apresentar erro',()=>{
    cy.visit('http://localhost:4000')
    cy.get('#username').click().type('julio.lima')
    cy.get('#login-section > :nth-child(3)').click().type('654321')
    cy.contains('button','Entrar').click()

    cy.get('.toast').should('be.visible')
    cy.get('.toast').should('have.text','Erro no login. Tente novamente.')
  })

})