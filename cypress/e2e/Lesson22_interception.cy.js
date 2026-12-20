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
    it("Interception - create a car with expenses", () => {
      const initialMileage = 100;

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

          cy.intercept(
            "POST",
            "https://qauto.forstudy.space/api/cars",
          ).as("createCar");

          garagePage.addCar(initialMileage);

          let carId;
          let expenseData;
          cy.wait("@createCar").then(({ response }) => {
            expect(response.statusCode).to.equal(201);
            cy.task("log", response.body);
            carId = response.body.data.id;
            cy.task("log", carId);
            
          });

          cy.then(() => {
          cy.task("log", carId);
          });

          cy.then(() => {
            cy.request("GET", "/api/cars").then(({ status, body }) => {
              expect(status).to.equal(200);
              expect(body.data).to.be.an("array");

              const createdCar = body.data.find((car) => car.id === carId);
              expect(createdCar, `car with ID ${carId}`).to.exist;
              expect(createdCar).to.include({
                id: carId,
                initialMileage: initialMileage,
              });
            });
          });

          // garagePage.openFuelExpenses();
          // expensesPage.addExpense("150", "10", "50");

          cy.then(() => {
            expenseData = {
              carId,
              reportedAt: new Date().toISOString().slice(0, 10),
              mileage: 150,
              liters: 10,
              totalCost: 50,
            };
          });

          cy.then(() => cy.request("POST", "/api/expenses", expenseData))
            .then(() => cy.task("log", `Expense created for car ID: ${carId}`))
            .then(() => cy.env(["username", "password"]))
            .then(({ username, password }) => {
              cy.visit(`/panel/expenses?carId=${carId}`, {
                auth: {
                  username,
                  password,
                },
              });
            })
            .then(() => {
              expensesPage.checkExpense(
                expenseData.mileage,
                expenseData.liters,
                expenseData.totalCost,
              );
            });

          cy.then(() => {
            cy.request("DELETE", `/api/cars/${carId}`).then(({ status }) => {
              expect(status).to.equal(200);
            });
          });

        },
      );
    });
  });
});
