# 🛒 Cypress E-Commerce Test Automation Portfolio

An end-to-end (E2E) UI and API test automation framework built with **Cypress** and **JavaScript**, designed using the **Page Object Model (POM)** pattern to validate core e-commerce workflows on [Automation Exercise](https://automationexercise.com).

---

## 🚀 Key Framework Features
* **Page Object Model (POM):** Separates page locators and user actions (`cypress/pages/`) from test assertions (`cypress/e2e/`) for clean maintainability.
* **Data-Driven Testing:** Externalizes test credentials and inputs using Cypress fixtures (`cypress/fixtures/`).
* **Reusable Custom Commands:** Encapsulates repetitive authentication workflows (`cy.login()`) inside `cypress/support/commands.js`.
* **Resource-Optimized Configuration:** Configured to disable unnecessary video recording and limit memory overhead during headless execution.

---

## 🛠️ Tech Stack
* **Automation Framework:** Cypress (v16)
* **Language:** JavaScript (ES6+)
* **Test Runner & Assertions:** Mocha & Chai
* **Version Control:** Git & GitHub

---

## 📁 Project Structure
```text
cypress-ecommerce-portfolio/
├── cypress/
│   ├── e2e/                  # Test specifications grouped by feature
│   │   └── login.cy.js       # Positive & negative authentication tests
│   ├── fixtures/             # External JSON test data
│   │   └── users.json
│   ├── pages/                # Page Object Model classes
│   │   └── LoginPage.js
│   └── support/              # Custom commands and global setup
│       ├── commands.js
│       └── e2e.js
├── .gitignore
├── cypress.config.js
├── package.json
└── README.md
```

---

## 🧪 Current & Planned Test Coverage
- [x] **User Authentication:** Valid login verification & invalid credential error handling
- [ ] **Product Search & Catalog:** Search filtering and product detail validation
- [ ] **Shopping Cart & Checkout:** Add/remove items, cart total calculation, and order placement
- [ ] **API Validation (`cy.request`):** Backend REST endpoint status and payload verification
- [ ] **Network Interception (`cy.intercept`):** Stubbing and spying on XHR/Fetch requests

---

## ⚙️ How to Run Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com
   cd cypress-ecommerce-portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run tests headlessly (CLI):**
   ```bash
   npm test
   ```

4. **Open Cypress Interactive Test Runner:**
   ```bash
   npm run cy:open
   ```
