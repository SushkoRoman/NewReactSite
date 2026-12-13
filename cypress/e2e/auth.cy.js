describe("E2E: Реєстрація, авторизація (JWT + bcrypt) та профіль у MySQL", () => {
  const uniqueEmail = `e2e_${Date.now()}@test.com`;
  const userName = "Тест Користувач";
  const password = "password123";

  it("реєструє нового користувача, зберігає JWT, виходить і входить повторно", () => {
    cy.intercept("POST", "**/api/auth/register").as("registerReq");
    cy.intercept("POST", "**/api/auth/login").as("loginReq");

    // 1. Реєстрація через UI
    cy.visit("/");
    cy.contains("a", "Увійти").click();
    cy.url().should("include", "/sign-in");

    cy.contains("button", "Зареєструватися").click();
    cy.get('input[placeholder="Роман Сушко"]').type(userName);
    cy.get('input[type="email"]').type(uniqueEmail);
    cy.get('input[type="password"]').type(password);
    cy.get('button[type="submit"]').click();

    // Перевіряємо реальну відповідь Express + MySQL
    cy.wait("@registerReq").then((interception) => {
      expect(interception.response.statusCode).to.eq(201);
      expect(interception.response.body).to.have.property("token");
      expect(interception.response.body.user.email).to.eq(uniqueEmail);
    });

    // Редірект у профіль та збереження токена в localStorage
    cy.url().should("include", "/profile");
    cy.contains(uniqueEmail).should("be.visible");
    cy.window().then((win) => {
      const token = win.localStorage.getItem("superFurnToken");
      expect(token).to.be.a("string").and.not.be.empty;

      // Перевіряємо захищений маршрут /api/auth/me із JWT-токеном
      cy.request({
        method: "GET",
        url: "http://localhost:3001/api/auth/me",
        headers: { Authorization: `Bearer ${token}` },
      }).then((res) => {
        expect(res.status).to.eq(200);
        expect(res.body.user.email).to.eq(uniqueEmail);
      });
    });

    // 2. Збереження налаштувань профілю
    cy.contains("button", "Зберегти зміни").click();
    cy.contains("Зміни збережено на цьому пристрої.").should("be.visible");

    // 3. Вихід з акаунта
    cy.contains("button", "Вийти з акаунта").click();
    cy.contains("a", "Увійти").should("be.visible");

    // 4. Повторний вхід із тими самими даними (перевірка bcrypt.compare у MySQL)
    cy.loginViaUi(uniqueEmail, password);
    cy.wait("@loginReq").then((interception) => {
      expect(interception.response.statusCode).to.eq(200);
      expect(interception.response.body).to.have.property("token");
    });

    cy.url().should("include", "/profile");
    cy.contains(uniqueEmail).should("be.visible");
  });

  it("показує помилку при неправильному паролі", () => {
    cy.intercept("POST", "**/api/auth/login").as("loginFail");

    cy.loginViaUi(uniqueEmail, "wrongpass999");
    cy.wait("@loginFail").its("response.statusCode").should("eq", 401);
    cy.contains("Невірний email або пароль").should("be.visible");
  });
});
