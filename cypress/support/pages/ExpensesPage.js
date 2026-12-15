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
}

module.exports = ExpensesPage;
