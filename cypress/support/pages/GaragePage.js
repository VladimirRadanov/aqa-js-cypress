class GaragePage {
  addCar(mileage) {
    cy.contains("button", "Add car").click();
    cy.get("input#addCarMileage").type(mileage);
    cy.get("ngb-modal-window")
      .contains("button.btn.btn-primary", "Add")
      .click();
  }

  openFuelExpenses() {
    cy.contains("Fuel expenses").click();
  }
}

module.exports = GaragePage;
