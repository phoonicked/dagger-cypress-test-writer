describe('Button color test', () => {
  it('should have a green button', () => {
    cy.visit('http://localhost:3000');
    cy.get('#testButton')
      .should('have.css', 'background-color', 'rgb(0, 128, 0)'); // Green in RGB
  });
});