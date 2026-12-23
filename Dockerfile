FROM cypress/included:13.6.0

WORKDIR /e2e

ENTRYPOINT ["cypress", "run"]
CMD ["--browser", "chrome", "--spec", "cypress/e2e/cyqueries.cy.js"]
