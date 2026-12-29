// Step definitions do login da EBAC-SHOP
import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor'

Given('que estou na página de login da EBAC-SHOP', () => {
  cy.visit('minha-conta')
})

When('informo o e-mail {string} e a senha {string}', (email, senha) => {
  cy.get('#username').type(email)
  cy.get('#password').type(senha)
})

When('clico no botão de login', () => {
  cy.get('.woocommerce-form > .button').click()
})

When('clico no botão de login sem preencher os campos', () => {
  cy.get('.woocommerce-form > .button').click()
})

Then('devo ver a mensagem de boas-vindas na minha conta', () => {
  cy.get('.woocommerce-MyAccount-content > :nth-child(2)')
    .should('contain', 'Olá, marco.suelio')
})

Then('devo ver a mensagem de erro de e-mail desconhecido', () => {
  cy.get('.woocommerce-error > li')
    .should('contain', 'Endereço de e-mail desconhecido.')
})

Then('devo ver a mensagem de erro de senha incorreta', () => {
  cy.get('.woocommerce-error > li')
    .should('contain', 'está incorreta')
})

Then('devo ver a mensagem pedindo para informar o e-mail', () => {
  cy.get('.woocommerce-error > li')
    .should('contain', 'Erro: Nome de usuário é obrigatório.')
})
