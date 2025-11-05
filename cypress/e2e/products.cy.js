Cypress.Commands.add('login', (username, password) => {
    cy.visit('https://www.saucedemo.com/');
    cy.get('[data-test="username"]').type(username);
    cy.get('[data-test="password"]').type(password);
    cy.get('[data-test="login-button"]').click();
});

describe('Funcionalidade: Produtos', () => {
    const user = 'standard_user';
    const pass = 'secret_sauce';

    beforeEach(() => {
        cy.login(user, pass);
    });

    it('Valida exibição da lista de produtos', () => {
        cy.get('.inventory_item').should('have.length.greaterThan', 0);
    });

    it('Ordenação A → Z', () => {
        cy.get('[data-test="product-sort-container"]').select('az');
        cy.get('.inventory_item_name')
            .then(($items) => $items.map((i, el) => el.innerText).get())
            .then((names) => {
                const sorted = [...names].sort();
                expect(names).to.deep.equal(sorted);
            });
    });

    it('Ordenação Z → A', () => {
        cy.get('[data-test="product-sort-container"]').select('za');
        cy.get('.inventory_item_name')
            .then(($items) => $items.map((i, el) => el.innerText).get())
            .then((names) => {
                const sorted = [...names].sort().reverse();
                expect(names).to.deep.equal(sorted);
            });
    });
});
