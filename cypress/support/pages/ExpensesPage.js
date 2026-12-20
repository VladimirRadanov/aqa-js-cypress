require('@cypress/xpath');

class ExpensesPage {
  addExpense(mileage, liters, totalCost) {
    cy.contains("Add an expense").click();
    cy.get("input#addExpenseMileage").type(mileage);
    cy.get("#addExpenseLiters").type(liters);
    cy.get("#addExpenseTotalCost").type(totalCost);
    cy.get("ngb-modal-window")
      .contains("button.btn.btn-primary", "Add")
      .click();
  }

  checkExpense(mileage, liters, totalCost) {
    cy.xpath('//app-fuel-expenses//table/tbody/tr/td[2]').should('contain', mileage);
    cy.xpath('//app-fuel-expenses//table/tbody/tr/td[3]').should('contain', liters);
    cy.xpath('//app-fuel-expenses//table/tbody/tr/td[4]').should('contain', totalCost);
  }

}

module.exports = ExpensesPage;
