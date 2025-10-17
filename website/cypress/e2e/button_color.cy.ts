describe('Button color', () => {
  it('is green', () => {
    cy.visit('/');
    cy.get('#testButton')
      .should('have.css', 'background-color', 'rgb(0, 128, 0)'); // green
  });
});