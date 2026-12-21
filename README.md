# 💱 Naanayam – Currency Converter

**Naanayam** is a simple, responsive currency converter web application built with React. It allows users to convert amounts between different currencies using the latest available exchange rates fetched from an external currency API.

The application provides an intuitive interface with reusable components, dynamic currency selection, and the ability to swap currencies effortlessly.

🌐 **Live Demo:** [Naanayam – Currency Converter](https://naanayam-currency-converter.vercel.app/)

---

## ✨ Features

- **Multiple Currency Support:** Choose from a wide range of internationally supported currencies.
- **Live Exchange Rates:** Fetch the latest available exchange rates through an external currency API.
- **Instant Currency Conversion:** Convert amounts between selected currencies with a single click.
- **Currency Swapping:** Quickly switch the source and destination currencies using the swap functionality.
- **Dynamic Currency Selection:** Currency options are populated dynamically from the API.
- **Reusable Components:** Uses a reusable `InputBox` component to maintain consistency and reduce code duplication.
- **Custom React Hook:** Encapsulates exchange-rate fetching logic in a custom hook.
- **Responsive Interface:** Built with Tailwind CSS to provide a responsive layout across different screen sizes.
- **Accessible Input Fields:** Uses React's `useId()` hook to generate unique identifiers for input fields.

---

## 🛠️ Built With

| Technology | Purpose |
|---|---|
| [React 19](https://react.dev/) | Building the user interface using reusable components |
| [JavaScript (ES6+)](https://developer.mozilla.org/en-US/docs/Web/JavaScript) | Application logic and API integration |
| [Tailwind CSS 4](https://tailwindcss.com/) | Styling and responsive layouts |
| [Vite 8](https://vite.dev/) | Development server and build tooling |
| [Exchange Rate API](https://github.com/fawazahmed0/exchange-api) | Fetching currency exchange rates |
| [ESLint](https://eslint.org/) | Code quality and linting |
| [Prettier](https://prettier.io/) | Consistent code formatting |

---

## 🚀 Getting Started

Follow these steps to run Naanayam locally.

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) – JavaScript runtime.
- npm – Package manager (included with Node.js).
- Git – Version control system.

### 1. Clone the Repository

```bash
git clone https://github.com/kavinanandr/naanayam-currency-converter.git
```

### 2. Navigate to the Project Directory

```bash
cd naanayam-currency-converter
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Vite will start the development server. Open the local URL displayed in your terminal to access the application.

### 5. Build for Production

To generate an optimized production build:

```bash
npm run build
```

### 6. Preview the Production Build

```bash
npm run preview
```

### 7. Run ESLint

Check the project for linting issues:

```bash
npm run lint
```

---

## 📂 Project Structure

```text
naanayam-currency-converter/
│
├── hooks/
│   └── useCurrencyConversionInfo.js
│
├── src/
│   ├── components/
│   │   └── InputBox.jsx
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── .prettierrc.json
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── README.md
├── vercel.json
└── vite.config.js
```

### Directory and File Description

| File / Directory | Description |
|---|---|
| `hooks/` | Contains custom React hooks. |
| `useCurrencyConversionInfo.js` | Fetches exchange-rate information for the selected source currency. |
| `src/components/` | Contains reusable UI components. |
| `InputBox.jsx` | Reusable component for entering amounts and selecting currencies. |
| `App.jsx` | Main application component that manages currency selection, conversion, and swapping. |
| `index.css` | Imports Tailwind CSS for application styling. |
| `main.jsx` | Application entry point that renders the React application. |
| `index.html` | HTML document used as the application entry point. |
| `package.json` | Contains project metadata, dependencies, and npm scripts. |
| `vite.config.js` | Vite configuration. |
| `eslint.config.js` | ESLint configuration. |
| `.prettierrc.json` | Prettier formatting configuration. |
| `vercel.json`	| Contains Vercel deployment and routing configuration. |

---

## ⚙️ How It Works

Naanayam follows a component-based architecture and uses React hooks to manage application state and exchange-rate data.

### 1. Currency Initialization

When the application loads, it fetches the available currency codes from the currency API and dynamically populates the currency selection options.

### 2. Exchange Rate Fetching

The custom hook `useCurrencyConversionInfo` retrieves exchange-rate information based on the selected source currency.

It uses React's `useEffect` hook to fetch updated exchange-rate information whenever the source currency changes.

### 3. Currency Conversion

When the user enters an amount, selects the desired currencies, and clicks the Convert button, the application calculates the converted amount using the fetched exchange rate.

**Conversion Formula:**

```text
Converted Amount = Input Amount × Exchange Rate
```

### 4. Currency Swapping

The swap functionality exchanges the source and destination currencies and updates the corresponding amounts.

---

## 🌐 API Integration

Naanayam uses the free currency exchange API maintained by [fawazahmed0](https://github.com/fawazahmed0/exchange-api).

**API Base URL:**

```text
https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/
```

**Example API Request:**

```text
https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json
```

The API provides exchange-rate information in JSON format, which is consumed by the application using JavaScript's Fetch API.

No API key is required for the endpoints used in this project.

---

## 🧠 React Concepts Practiced

This project helped explore and apply several important React concepts:

- **Functional Components:** Building the application using function-based components.
- **Props:** Passing data and event handlers between parent and child components.
- **useState:** Managing application state, including amounts and selected currencies.
- **useEffect:** Handling side effects and fetching exchange-rate information.
- **Custom Hooks:** Extracting reusable exchange-rate fetching logic.
- **useId:** Generating unique identifiers for accessible input fields.
- **Component Reusability:** Separating common UI functionality into reusable components.
- **Event Handling:** Managing user interactions such as currency selection, swapping, and conversion.

---

## 🔮 Future Improvements

Some potential enhancements for future versions include:

- Automatic conversion whenever the input amount or currency selection changes.
- Improved loading states and API error handling.
- Currency search functionality for easier selection.
- Conversion history.
- Historical exchange-rate information.
- Enhanced accessibility and keyboard navigation.
- More advanced conversion formatting and precision controls.

---

## 👨‍💻 Author

**Kavin Anand**

- **GitHub:** [@kavinanandr](https://github.com/kavinanandr)
- **Project Repository:** [Naanayam – Currency Converter](https://github.com/kavinanandr/naanayam-currency-converter)
- **Live Application:** [naanayam-currency-converter.vercel.app](https://naanayam-currency-converter.vercel.app/)

---

## ⭐ Support

If you find this project interesting or useful, consider giving the repository a star!

Contributions, suggestions, and feedback are always welcome.

---

**Built with ❤️ using React and Tailwind CSS.**
