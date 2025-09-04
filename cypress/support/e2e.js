// ***********************************************************
// This example support/e2e.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:

// import './commands';
// import '@badeball/cypress-cucumber-preprocessor/commands';

import './commands'; // nếu bạn có file commands.js riêng
// 👇 Gọi hàm để khởi tạo Cucumber commands
import { Before, Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import "cypress-real-events/support";

// import mochawesome để tạo báo cáo
import 'cypress-mochawesome-reporter/register';

afterEach(function () {
  if (this.currentTest.state === 'failed') {
    const testName = this.currentTest.title.replace(/[:\/]/g, ''); // tránh ký tự lỗi tên file
    cy.screenshot(`failed -- ${testName}`);
  }
});

// Cấu trúc thư mục kiểm thử
// cypress/
// ├── e2e/
// │   └── features/             ← chứa các file .feature (kịch bản kiểm thử)
// ├── support/
// │   └── step_definitions/     ← chứa các file step definition để thực các kịch bản kiểm thử
// ├── pageObjects/              ← chứa các class POM để tối ưu mã nguồn
// ├── reports/                  ← chứa báo cáo Mochawesome ở dạng HTML
// ├── screenshots/              ← chứa ảnh chụp màn hình khi test case thất bại
