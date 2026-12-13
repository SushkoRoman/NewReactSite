describe("E2E: Кошик, валідація форми та оформлення замовлення в MySQL", () => {
  beforeEach(() => {
    cy.intercept("GET", "**/api/products").as("getProducts");
    cy.visit("/");
    cy.wait("@getProducts");
  });

  it("додає та видаляє товар із кошика", () => {
    cy.get("article").first().find("button").click();
    cy.get("article").first().should("contain.text", "✓");
    cy.get("button[aria-label*='кошик']").should("contain.text", "1");

    cy.contains("button", "Видалити").click();
    cy.contains("Кошик порожній").should("be.visible");
  });

  it("оформлює замовлення та перевіряє його наявність у MySQL", () => {
    cy.intercept("POST", "**/api/orders").as("createOrder");

    // 1. Додаємо товар і переходимо до форми оформлення
    cy.get("article").first().find("button").click();
    cy.contains("button", "Оформити замовлення").click();

    // 2. Перевіряємо, що невалідна (порожня) форма не відправляється
    cy.contains("button", "Підтвердити замовлення").click();
    cy.get('input[name="name"]:invalid').should("exist");

    // 3. Заповнюємо валідні дані
    cy.get('input[name="name"]').type("Олена Коваль");
    cy.get('input[name="phone"]').type("+380671234567");
    cy.get('input[name="address"]').type("м. Львів, Відділення НП №5");

    cy.contains("button", "Підтвердити замовлення").click();

    // 4. Перевіряємо реальну відповідь POST /api/orders та запис у MySQL
    cy.wait("@createOrder").then((interception) => {
      expect(interception.response.statusCode).to.eq(201);
      const { orderNumber, status } = interception.response.body;
      expect(orderNumber).to.match(/^SF-\d{4}$/);
      expect(status).to.eq("В обробці");

      // Перевіряємо у браузері екран успіху
      cy.contains("Дякуємо за замовлення").should("be.visible");
      cy.contains("button", "Продовжити покупки").click();
      cy.get("button[aria-label*='кошик']").should("contain.text", "0");

      // Перевіряємо через GET /api/orders, що замовлення реально збережене в MySQL
      cy.request("GET", "http://localhost:3001/api/orders").then((res) => {
        expect(res.status).to.eq(200);
        const savedOrder = res.body.find(
          (order) => order.order_number === orderNumber,
        );
        expect(savedOrder).to.exist;
        expect(savedOrder.customer_name).to.eq("Олена Коваль");
        expect(savedOrder.customer_phone).to.eq("+380671234567");
      });
    });
  });
});
