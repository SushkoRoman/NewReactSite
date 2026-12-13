Cypress.Commands.add("registerViaUi", (name, email, password) => {
  cy.visit("/sign-in");
  cy.contains("button", "Зареєструватися").click();
  cy.get('input[placeholder="Роман Сушко"]').type(name);
  cy.get('input[type="email"]').type(email);
  cy.get('input[type="password"]').type(password);
  cy.get('button[type="submit"]').click();
});

Cypress.Commands.add("loginViaUi", (email, password) => {
  cy.visit("/sign-in");
  cy.get('input[type="email"]').type(email);
  cy.get('input[type="password"]').type(password);
  cy.get('button[type="submit"]').click();
});
