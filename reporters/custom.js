module.exports = {
  reporterEnabled: "spec, mochawesome, mocha-junit-reporter",
  mochawesomeReporterOptions: {
    reportDir: "cypress/reports",
    overwrite: false,
    html: true,
    json: true,
  },
  mochaJunitReporterReporterOptions: {
    mochaFile: "results/my-test-output.[hash].xml",
    toConsole: true,
  },
};