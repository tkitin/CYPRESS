// const { defineConfig } = require("cypress");

// module.exports = defineConfig({
//   e2e: {
//     setupNodeEvents(on, config) {
//       // implement node event listeners here
//     },
// //   specPattern: "./cypress/tests/**.*",
// //   baseUrl: "https://magento.softwaretestingboard.com"
//      specPattern: "cypress/e2e/features/**/*.feature",
//      supportFile: "cypress/support/e2e.js",
//   },
// });

// const {defineConfig } = require("cypress");
// const createBundler = require("@bahmutov/cypress-esbuild-preprocessor");
// const createEsbuildPlugin = require("@badeball/cypress-cucumber-preprocessor/esbuild").default;
// const addCucumberPreprocessorPlugin = require("@badeball/cypress-cucumber-preprocessor").addCucumberPreprocessorPlugin;

// module.exports = defineConfig({
//   e2e: {
//     specPattern: "cypress/e2e/features/**/*.feature",
//     baseUrl: "https://magento.softwaretestingboard.com",
//     supportFile: "cypress/support/e2e.js",
//     async setupNodeEvents(on, config) {
//       await addCucumberPreprocessorPlugin(on, config);
//       on("file:preprocessor", createBundler({
//         plugins: [createEsbuildPlugin(config)],
//       }));
//       return config;
//     },
//   },
// });


// const { defineConfig } = require("cypress");
// const createBundler = require("@bahmutov/cypress-esbuild-preprocessor");
// const createEsbuildPlugin = require("@badeball/cypress-cucumber-preprocessor/esbuild").default;
// const addCucumberPreprocessorPlugin = require("@badeball/cypress-cucumber-preprocessor").addCucumberPreprocessorPlugin;
// const path = require("path");

// module.exports = defineConfig({
//   e2e: {
//     specPattern: "./cypress/e2e/features/**/*.feature",
//     baseUrl: "https://magento.softwaretestingboard.com",
//     supportFile: "./cypress/support/e2e.js",
//     async setupNodeEvents(on, config) {
//       // 👇 Thêm đối số thứ 3 chứa stepDefinitions
//       await addCucumberPreprocessorPlugin(on, config, {
//         stepDefinitions: "cypress/support/step_definitions"
//       });

//       on("file:preprocessor", createBundler({
//         plugins: [createEsbuildPlugin(config)],
//       }));
      
//       // require("cypress-mochawesome-reporter/plugin")(on); // kích hoạt báo cáo mochawesome

//       return config;
//     },
//   },

//   // thiết lập báo cáo mochawesome
//   reporter: "cypress-mochawesome-reporter", 
//   reporterOptions: {
//     reportDir: "cypress/reports/mochawesome",
//     overwrite: false,
//     html: true,
//     json: true,
//     charts: true,
//     embeddedScreenshots: true,
//     inlineAssets: true
//   }
// });

const { defineConfig } = require("cypress");
const createBundler = require("@bahmutov/cypress-esbuild-preprocessor");
const createEsbuildPlugin = require("@badeball/cypress-cucumber-preprocessor/esbuild").default;
const addCucumberPreprocessorPlugin = require("@badeball/cypress-cucumber-preprocessor").addCucumberPreprocessorPlugin;
const path = require("path");

module.exports = defineConfig({
  e2e: {
    specPattern: "./cypress/e2e/features/**/*.feature",
    // specPattern: "./cypress/tien.js",
    baseUrl: "https://magento.softwaretestingboard.com",
    supportFile: "./cypress/support/e2e.js",
    
    async setupNodeEvents(on, config) {
      // Khởi tạo Cucumber
      await addCucumberPreprocessorPlugin(on, config, {
        stepDefinitions: "cypress/support/step_definitions",
      });

      // Khởi tạo esbuild + plugin Cucumber
      on("file:preprocessor", createBundler({
        plugins: [createEsbuildPlugin(config)],
      }));

      // Kích hoạt plugin cho mochawesome
      require("cypress-mochawesome-reporter/plugin")(on);

      return config;
    },
  },

  // Cấu hình báo cáo mochawesome
  reporter: "cypress-mochawesome-reporter",
  reporterOptions: {
    reportDir: "cypress/reports/mochawesome", // nơi lưu báo cáo
    overwrite: false,
    html: true,               // xuất HTML
    json: true,               // xuất JSON
    charts: true,
    embeddedScreenshots: true,
    inlineAssets: true
  }
});



