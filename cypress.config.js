const { defineConfig } = require("cypress");
const environment = require(
  `./cypress.env.${process.env.APP_ENV === "test" ? "test" : "prod"}.json`,
);


module.exports = defineConfig({
  reporter: "cypress-multi-reporters",
  reporterOptions: {
    configFile: "reporters/custom.js",
  },
  e2e: {
    setupNodeEvents(on, config) {
      on("task", {
        log(message) {
          console.log(message);
          return null;
        },
      });
      config.defaultCommandTimeout = 5000;
      config.viewportWidth = 1280;
      config.viewportHeight = 720;
      return config;
    },
    baseUrl: environment.baseUrl,
  },
  env: environment,
});
