describe("E2E: Навігація та каталог товарів із MySQL", () => {
  it("завантажує товари з Express + MySQL API (GET /api/products)", () => {
    cy.intercept("GET", "**/api/products").as("getProducts");
    cy.visit("/");

    cy.wait("@getProducts").then((interception) => {
      expect(interception.response.statusCode).to.eq(200);
      expect(interception.response.body).to.be.an("array").and.have.length(6);
    });

    cy.contains("Твій дім").should("be.visible");
    cy.get("article").should("have.length", 6);
  });

  it("фільтрує товари за категоріями та повертає всі меблі", () => {
    cy.intercept("GET", "**/api/products").as("getProducts");
    cy.visit("/catalog");
    cy.wait("@getProducts");

    cy.contains("button", "Столи").click();
    cy.get("article").should("have.length", 1);
    cy.contains("Стіл Oak Wood").should("be.visible");

    cy.contains("button", "Вітальня").click();
    cy.get("article").should("have.length", 2);

    cy.contains("button", "Усі меблі").click();
    cy.get("article").should("have.length", 6);
  });

  it("переходить між сторінками: Ідеї для дому, Контакти та 404", () => {
    cy.visit("/");

    cy.contains("nav a", "Ідеї для дому").click();
    cy.url().should("include", "/inspiration");
    cy.contains("Натхнення для твого простору").should("be.visible");

    cy.contains("nav a", "Контакти").click();
    cy.url().should("include", "#contacts");
    cy.get("#contacts").should("be.visible");

    cy.visit("/non-existent-route");
    cy.contains("404").should("be.visible");
    cy.contains("Сторінку не знайдено").should("be.visible");
    cy.contains("Повернутися на головну").click();
    cy.url().should("eq", `${Cypress.config("baseUrl")}/`);
  });
});
