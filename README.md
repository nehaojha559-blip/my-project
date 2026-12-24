# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
# Nova Bank – Banking Website

## Project Overview

Nova Bank is a responsive banking website developed using React.js. It provides a simple and user-friendly interface where users can explore banking services, view account information, and use demo banking features.

The project includes a home page, services section, login and registration forms, and a dashboard with demo banking operations.

## Technologies Used

- React.js – Frontend library
- JavaScript – Programming language
- React Router DOM – Navigation and routing
- Tailwind CSS – Styling
- Vite – Development and build tool
- HTML – Page structure
- CSS – Styling
- LocalStorage – Storing demo login and dashboard data

## Features

### 1. Home Page
- Welcome section
- Banking introduction
- Navigation bar
- Responsive design

### 2. Navigation Bar
- Home
- Services
- About
- Contact
- Login
- Dropdown menus
- Search banking services
- Mobile navigation menu

### 3. Banking Services
- Saving Account
- Fund Transfer
- Debit Cards
- Credit Cards
- Loans
- Service details pages

### 4. Login and Registration
- Login form
- Registration form
- Personal information fields
- Address details
- Account details
- KYC information fields
- Document upload fields

### 5. Dashboard
- Total Balance
- Total Deposits
- Total Withdrawals
- Deposit Money
- Withdraw Money
- Transfer Money (Demo)
- Recent Transactions
- Transaction History
- My Accounts
- Cards Section
- Settings
- Logout

### 6. Other Pages
- About Us
- Contact Us
- Digital Banking
- Invest & Insure
- Account
- Mega Menu

## Project Structure

```text
nova-bank/
│
├── public/
│
├── src/
│   │
│   ├── assets/
│   │
│   ├── App.jsx
│   ├── Navbar.jsx
│   ├── Services.jsx
│   ├── Login.jsx
│   ├── Dashboard.jsx
│   │
│   ├── About.jsx
│   ├── Contact.jsx
│   ├── Account.jsx
│   ├── Apply.jsx
│   │
│   ├── Loan.jsx
│   ├── Cards.jsx
│   ├── MegaMenu.jsx
│   │
│   ├── DigitalBanking.jsx
│   ├── DigitalBankingDetails.jsx
│   ├── InvestInsure.jsx
│   ├── InvestInsureDetails.jsx
│   │
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

*Note: This is an illustrative structure. Your actual folders and filenames may differ.*

## Installation and Setup

Follow these steps to run the project on your computer.

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2: Open Project Folder

```bash
cd nova-bank
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Start Development Server

```bash
npm run dev
```

Open the URL displayed in the terminal, usually:

```text
http://localhost:5173/
```

## Available Commands

| Command | Description |
|---|---|
| `npm install` | Install project dependencies |
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Check code using ESLint |

## Important Notes

- This project is created for learning and demonstration purposes.
- Login currently uses a basic demo check and does not verify real user credentials.
- Registration information is not saved to a backend database.
- Dashboard balance and transaction details are stored in browser LocalStorage.
- Money transfers are demo operations only. No real bank transfer takes place.
- No real bank account or debit/credit card is created.
- KYC information is not verified by any banking authority.
- The Internet Banking button redirects to an external website.

**This project is not a real banking application and should not be used for actual financial transactions or sensitive personal information.**

## Future Improvements

- Backend integration using Python and Django
- Database integration using MySQL
- Secure user authentication
- Real API integration
- Protected dashboard routes
- Improved security and validation

## Developer

**Neha Ojha**

Frontend Development Project

## License

This project is created for educational and personal learning purposes.
