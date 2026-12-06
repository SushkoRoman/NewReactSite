describe("1. Юніт-тести: функції та дані магазину", () => {

  it("форматує ціну правильно", () => {
    const price = 5600;
    const formatted = price.toLocaleString("uk-UA") + " ₴";
    expect(formatted).to.include("₴");
  });

});

describe("2. E2E-тести: сайт SuperFurn у браузері", () => {

  beforeEach(() => {
    cy.visit("/");
  });

  it("відкриває головну сторінку і бачить заголовок", () => {
    cy.contains("Твій дім").should("be.visible");
  });

  it("фільтрує товари за категорією Столи", () => {
    cy.contains("button", "Столи").click();

    cy.contains("button", "Столи").should("exist");

    cy.get("article").should("have.length.greaterThan", 0);
  });

  it("додає товар у кошик і бачить ✓", () => {
    cy.get("article").first().within(() => {
      cy.get("button").click();
    });
    cy.get("article").first().contains("✓").should("exist");
  });

  it("відкриває кошик і бачить кнопку оформлення", () => {

    cy.get("article").first().within(() => {
      cy.get("button").click();
    });
    cy.get("button[aria-label*='кошик']").click({ force: true });
    cy.contains("Оформити замовлення").should("be.visible");
  });

});