const GaragePage = require("../support/pages/GaragePage");
const ExpensesPage = require("../support/pages/ExpensesPage");

describe("Cypress Actions", () => {
  const garagePage = new GaragePage();
  const expensesPage = new ExpensesPage();

  beforeEach(() => {
    cy.env(["baseUrl", "username", "password"]).then(
      ({ baseUrl, username, password }) => {
        cy.visit(baseUrl, {
          auth: {
            username,
            password,
          },
        });
      },
    );
});
    
  context("UI login with a registered account", () => {
    it("create a car with expenses", () => {
      cy.env(["userEmail", "userPassword"]).then(
        ({ userEmail, userPassword }) => {
          cy.get("body").then(($body) => {
            if ($body.find("#signupName").length) {
              cy.get(".modal button.close").click();
            }
          });

          cy.get("button.header_signin").click();
          cy.get("#signinEmail").type(userEmail);
          cy.get("#signinPassword").type(userPassword, { sensitive: true });
          cy.contains("button", "Login").click();

          cy.location("pathname").should("include", "/panel/garage");

          garagePage.addCar("100");
          garagePage.openFuelExpenses();
          expensesPage.addExpense("150", "10", "50");

        },
      );
    });
  });
});
