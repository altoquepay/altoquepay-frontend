# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.0.2] - 2026-12-01

### Fixed
- **Credit**: *Nueva venta* shows the customer's cutoff and payment days only for a purchase paid on a set date. Weekly installments fall due counting from the purchase date, so those days never changed them.

## [1.0.1] - 2026-11-30

Requires backend API `2.1.0`, which counts the grace interest in a purchase's interest. With `2.0.0`, amount plus interest would fall short of the total of a purchase with grace weeks.

### Changed
- **Credit**: *Monto financiado* in the new sale summary and the purchase detail is what was bought, also with grace weeks. The grace interest shows in *Interés estimado*, as the API now counts it, so amount plus interest is the total.
- **Support**: the help page says that weekly installments are even and go up after a grace week.

## [1.0.0] - 2026-11-30

Requires backend API `2.0.0`: it rejects TEAs of 0, more than 20 weeks and prices below S/ 0.10, which earlier versions of this app still allowed.

### Added
- **Credit**: a weekly purchase can include weeks of total grace, picked one by one anywhere in the plan except the last week, within the customer's maximum weeks. A grace week has no payment and its interest is added to the balance. When the installments already fill the maximum weeks, the form lowers them to keep the term.
- **Credit**: the simulated and stored payment plans number grace weeks and installments together from 1, show each grace week in its place and add a *Periodo gracia* column (*Total* or *Sin gracia*). The purchase summary shows the grace weeks instead of grace days.
- **Catalog, Credit and Customers**: the product, purchase, installment and customer lists filter with chips that show their counts, have a search box that can be cleared and focused with the `/` key, and explain an empty result.
- **Shared**: an error alert on a list offers *Reintentar* to load it again.
- **Reporting and Billing**: the dashboard shows a banner with the overdue payments and their amount and a *Cobrar ahora* button, links overdue installments and statements to their filtered lists, and the dashboard, the payments page and the customer portal say when everything is up to date.
- **Layout**: every page has its own browser tab title (for example *Nueva venta · AlToquePay*), breadcrumbs above the content, and a skip link, shown on keyboard focus, that jumps to the content.
- **Layout**: the browser tab and home screen icon is the AlToque Pay llama, with a matching theme color on phones.
- **Testing**: `tests/responsive.mjs` checks with Playwright that the public and store pages do not overflow from 320 to 1440 px; the README explains how to run it.
- **Core**: Spanish messages for `LATE_TEA_NOT_ABOVE_TEA` and `INVALID_GRACE_WEEKS`, which explains the grace rules.
- **Core**: Spanish messages for the backend `2.0.0` errors `PRICE_TOO_LOW` (with the field and the minimum the API sends), `TEA_NOT_ABOVE_ZERO` (including a customer account saved with TEA 0 before 2.0.0, which asks to edit the account's TEA first) and `INSTALLMENTS_CANNOT_BE_EQUAL` (which suggests fewer installments), and `INVALID_MAX_WEEKS` now says 1 to 20; `MAX_WEEKS_EXCEEDED` shows the maximum weeks the API sends.
- **Credit**: when backend `2.0.0` rejects a purchase because the customer's account still has a TEA of 0, *Nueva compra* links to the account's *Editar datos* tab to edit its TEA.

### Changed
- **Stores, Customers and Regulation**: the store profile and the customer forms require the late rate to be higher than the TEA, as the API now does, instead of checking it against the BCRP late cap. The BCRP caps page and the store profile no longer show a late cap.
- **Layout**: every page fits phones, tablets and laptops. Grids, lists and form rows shrink with the screen, wide tables scroll inside their card, on phones figures go two per row and the main action of a form stays at the bottom of the screen.
- **Architecture**: each bounded context is split into `domain`, `infrastructure` and `presentation` layers and declares its own routes; `core/` moved into the `iam` and `shared` contexts. The README describes the layers.
- **Stores**: the store profile requires a TEA above 0 and a maximum of 1 to 20 weeks, as backend `2.0.0` does.
- **Customers**: opening and editing an account require a TEA above 0 and a maximum of 1 to 20 weeks, as backend `2.0.0` does.
- **Catalog**: product prices must be at least S/ 0.10 when a product is created or edited, as backend `2.0.0` does; older products with a lower price still sell.

### Fixed
- **Layout**: the sign-in card and the payments, statement, product and purchase pages no longer overflow on small screens, the store name no longer runs under the top bar icons and amounts no longer break over two lines.
- **Shared**: a toast is shown only once while it is on screen, so several `401` answers no longer stack *Tu sesión venció*.
- **Design system**: text in the muted gray and the status tones, and links, reach WCAG AA contrast; animations stop for users who ask for reduced motion, phone fields use 16 px text and every table header declares its column scope.
- **Design system**: a grid of cards keeps its space from the card below it, so the summary in *Nueva venta* and the security card in the store profile no longer touch the cards above them.

## [0.5.0] - 2026-11-27

### Added
- **CI/CD**: GitHub Actions run the unit tests and the production build on every pull request and push to `develop` and `main`.
- **Deployment**: pushing a version tag (`vX.Y.Z`) on `main` tests, builds and deploys the app to Firebase Hosting at `https://altoquepay-frontend.web.app`, authenticated with Workload Identity Federation instead of a stored key.

## [0.4.1] - 2026-11-26

### Fixed
- **Customers**: the payment day only accepts 1 to 28, as the API does, and its error names the payment day instead of the cut-off day.
- **Customers**: the credit limit and the rates only accept numbers with a decimal point (2 decimals for amounts, 7 for rates), so values such as `1500,50` or `75%` no longer reach the API.
- **Core**: API validation errors are shown in Spanish with the name of the field, instead of the API's English message.
- **Credit**: the quantity of a new purchase shows the quantity that will be registered after typing a value below 1 or above 10 000.
- **IAM and Stores**: sign up and forgot password require an email with a dot in its domain, as the API does.
- **Billing and Credit**: the payment and purchase lists warn when the end date is before the start date instead of showing an empty list.
- **Billing**: *Registrar pago* only quotes whole ids greater than zero.

## [0.4.0] - 2026-11-26

### Added
- **Catalog**: *Volver a vender* on the page of an inactive product reactivates it with `PATCH /products/{id}/reactivate` (backend `0.8.0`).
- **Customers**: *Reactivar* on the page of an inactive customer account lets it buy on credit again, with its current terms, through `PATCH /customers/{id}/reactivate` (backend `0.8.0`).
- **Support**: public *Ayuda y soporte* page (`/help`) with frequent questions and the support email, linked from sign in, access-code activation and the user menu.

### Fixed
- **Customers and Stores**: the phone is required and only accepts the 9 digits of a mobile number, or +51 followed by them. Letters or symbols show *Solo se aceptan números* and the form cannot be saved.

## [0.3.0] - 2026-11-20

### Added
- **Design system**: tokens, typography (Plus Jakarta Sans) and SCSS partials (`src/styles/`) taken from the UI mockups, the `Icon` component with the app's line icons and the AlToque Pay logo in `public/images/logo.png`.
- **Billing**: payments and late-payment screen (`/store/payments`) with today's figures, the obligations to collect (weekly installments and closed statements), a detail panel with today's quote and the payment registration, and a WhatsApp reminder link. The payment list moved to `/store/payments/history`.
- **IAM**: *Recordarme* on sign in keeps the session in `localStorage`; without it the session lives in `sessionStorage`. Password fields can show or hide the password.

### Changed
- **Layout**: dark sidebar with the logo and the mockup menu, and a top bar with the store, the overdue bell and the user menu.
- **IAM and Stores**: sign in and sign up follow the split-card mockups. Sign up asks for first and last names, business name, RUC, email, password, confirmation and terms.
- **Reporting**: dashboard redesigned as *Panel principal* with tinted figures, upcoming due dates, quick actions and alerts.
- **Customers**: customer list with figures and the credit conditions of the selected customer editable on the same screen.
- **Credit**: new credit purchase screen with purchase information, payment conditions and a live summary that simulates on every change; purchase detail redesigned as *Estado de cuenta / Plan de pagos*.
- **Stores**: store profile redesigned as *Perfil del negocio* with business information, preferences and security.
- **Shared**: numbered pager, status pills (*Pagado*, *Próxima*, *Pendiente*, *Vencido*) and error alerts with icons.

## [0.2.0] - 2026-11-19

### Added
- **Core**: API error handling with a Spanish message for every backend `code`, the `authInterceptor` (Bearer token, sign-out on `401`, `PASSWORD_CHANGE_REQUIRED` and `STORE_INACTIVE`) and the `authGuard`, `sessionGuard`, `guestGuard` and `roleGuard` route guards.
- **IAM**: sign in with email or DNI as a form, forgot and reset password, required and voluntary password change, and customer access-code activation.
- **Stores**: public store registration, store profile with default credit conditions validated against the BCRP cap, and store administration for the system administrator.
- **Customers**: customer list, DNI lookup, account opening with the one-time access code, account detail and edit, deactivation, new access codes and trusted store.
- **Catalog**: product list, create, edit, deactivate and image upload.
- **Credit**: credit sale with simulation before registering, purchase list and detail, weekly schedule, voiding and installment list.
- **Billing**: cycle list, account statement with PDF download, payment quote and registration, and payment list.
- **Reporting**: store dashboard, period report and the customer portal.
- **Regulation**: BCRP rate caps list and registration.
- **Layout**: shell with a side menu for each role, shared pager, badges, toasts and format pipes (`soles`, `pct`, `label`, `fecha`, `mes`).
- **Environments**: development and production API URLs, and a `team-server` configuration to run locally against the team server.

## [0.1.0] - 2026-10-20

### Added
- **Angular Project Scaffold**: Generated the Angular 22 application with standalone components, SCSS styles and Angular Router, including the default build, test and editor configuration (`angular.json`, `tsconfig*`, `.editorconfig`, `.prettierrc`).
- **Project Documentation**: Added `README.md` describing the AlToquePay product, planned features, business rules, legal framework, tech stack, development workflow and team.
- **Licensing**: Added `LICENSE.md` under the MIT License.
- **Changelog**: Added this changelog following the Keep a Changelog format.
