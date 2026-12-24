const { defineConfig } = require("cypress");
require('dotenv').config();

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://auto-test-site.vercel.app/",
    specPattern: "cypress/e2e/**/*.cy.js",
    supportFile: "cypress/support/e2e.js",
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
  viewportHeight: 768,
  viewportWidth: 1024,
  defaultCommandTimeout: 5000,
  retries: {
    runMode: 1,
    openMode: 0
  },
  env: {
    password: process.env.PASSWORD
  }
});
