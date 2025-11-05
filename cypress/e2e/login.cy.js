Cypress.Commands.add('login', (username, password) => {
    cy.visit('https://www.saucedemo.com/');
    cy.get('[data-test="username"]').type(username);
    cy.get('[data-test="password"]').type(password);
    cy.get('[data-test="login-button"]').click();
});

describe('Funcionalidade: Login', () => {
  const url = 'https://www.saucedemo.com/';
  const validUser = 'standard_user';
  const lockedUser = 'locked_out_user';
  const password = 'secret_sauce';
  const invalidPassword = 'senha_errada';

  beforeEach(() => {
    cy.visit(url);
  });

  it('Login com credenciais válidas', () => {
    cy.login(validUser, password);
    cy.url().should('include', '/inventory.html');
  });

  it('Login com senha inválida', () => {
    cy.login(validUser, invalidPassword);
    cy.get('[data-test="error"]').should('contain', 'Epic sadface');
  });

  it('Login com usuário bloqueado', () => {
    cy.login(lockedUser, password);
    cy.get('[data-test="error"]').should('contain', 'locked out');
  });

  it('Login com campos vazios', () => {
    cy.get('[data-test="login-button"]').click();
    cy.get('[data-test="error"]').should('contain', 'Username is required');
  });
});
