
import { useState } from "react";
import { Link } from "react-router-dom";

import Account from "./Account.jsx";
import Loan from "./Loan.jsx";
import MegaMenu from "./MegaMenu.jsx";
import nova from "./assets/nova.png";
import DigitalBanking from "./DigitalBanking";
import DigitalBankingDetails from "./DigitalBankingDetails";
import InvestInsure from "./InvestInsure.jsx";
import InvestInsureDetails from "./InvestInsureDetails.jsx";
import Cards from "./Cards.jsx";
const otherMenus = [
  {
    title: "Cards",
    items: [
      {
        name: "Credit Cards",
        options: [
          "Platinum Credit Card",
          "Travel Credit Card",
          "Cashback Credit Card",
          "Rewards Credit Card",
        ],
      },
      {
        name: "Debit Cards",
        options: [
          "Classic Debit Card",
          "Platinum Debit Card",
          "Contactless Debit Card",
          "International Debit Card",
        ],
      },
      {
        name: "Card Services",
        options: [
          "Block Your Card",
          "Replace Your Card",
          "Manage Card Limits",
          "Card PIN Generation",
        ],
      },
    ],
  },
  {
    title: "Digital Banking",
    items: [
      {
        name: "Online Banking",
        options: [
          "Internet Banking",
          "Mobile Banking",
          "Online Fund Transfer",
          "Bill Payments",
        ],
      },
      {
        name: "UPI Services",
        options: [
          "Register for UPI",
          "Manage UPI",
          "UPI Transaction Limits",
          "UPI Safety",
        ],
      },
      {
        name: "Self Service",
        options: [
          "Download Statements",
          "Update Contact Details",
          "Cheque Book Request",
          "Track Service Request",
        ],
      },
    ],
  },
  {
    title: "Invest & Insure",
    items: [
      {
        name: "Investments",
        options: [
          "Mutual Funds",
          "Demat Account",
          "Government Bonds",
          "Investment Services",
        ],
      },
      {
        name: "Insurance",
        options: [
          "Life Insurance",
          "Health Insurance",
          "Motor Insurance",
          "Travel Insurance",
        ],
      },
      {
        name: "Financial Planning",
        options: [
          "Retirement Planning",
          "Tax Planning",
          "Wealth Management",
          "Investment Planning",
        ],
      },
    ],
  },
];

export default function Navbar() {
  const [searchText, setSearchText] = useState("");
const [showSearchResults, setShowSearchResults] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [showPopup, setShowPopup] = useState(false);

  const closeMenu = () => setActiveMenu(null);

  const toggleMenu = (name) => {
    setActiveMenu((previous) => (previous === name ? null : name));
  };

  
const dropdowns = [
  {
    name: "Accounts & Deposit",
    component: <Account />,
  },
  {
    name: "Loan",
    component: <Loan />,
  },
  ...otherMenus.map((menu) => ({
    name: menu.title,

    component:
      menu.title === "Cards" ? (
        <Cards />
      ) : menu.title === "Digital Banking" ? (
        <DigitalBanking />
      ) : menu.title === "Invest & Insure" ? (
        <InvestInsure />
      ) : (
        <MegaMenu
          title={menu.title}
          items={menu.items}
          onClose={closeMenu}
        />
      ),
  })),
];
const searchItems = [
  // Accounts & Deposit
  { name: "Savings Account", menu: "Accounts & Deposit" },
  { name: "Current Account", menu: "Accounts & Deposit" },
  { name: "Fixed Deposit", menu: "Accounts & Deposit" },
  { name: "Recurring Deposit", menu: "Accounts & Deposit" },

  // Loan
  { name: "Personal Loan", menu: "Loan" },
  { name: "Home Loan", menu: "Loan" },
  { name: "Car Loan", menu: "Loan" },
  { name: "Education Loan", menu: "Loan" },

  // Other menus ke saare options automatically
  ...otherMenus.flatMap((menu) =>
    menu.items.flatMap((category) =>
      [
        { name: category.name, menu: menu.title },
        ...category.options.map((option) => ({
          name: option,
          menu: menu.title,
        })),
      ]
    )
  ),
];

const filteredResults = searchItems.filter((item) =>
  item.name.toLowerCase().includes(searchText.trim().toLowerCase())
);
  return (
    <nav className="relative z-50 bg-white shadow-md fixed top-0 left-0 z-50 w-full">
      {/* Top Navbar */}
      <div className="bg-slate-600">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
          <Link to="/" className="text-2xl font-bold text-white no-underline">
           
          <section > 
                  <img
            src={nova}
            alt="Nova Bank"
            className="h-[70px] w-full object-cover"
          /></section>
          </Link>

          <div className="hidden items-center gap-6 md:flex">
            <Link to="/" className="text-white no-underline hover:text-amber-300">
              Home
            </Link>
            <Link to="/services" className="text-white no-underline hover:text-amber-300">
              Services
            </Link>
            <Link to="/about" className="text-white no-underline hover:text-amber-300">
              About
            </Link>
            <Link to="/contact" className="text-white no-underline hover:text-amber-300">
              Contact
            </Link>
            <Link to="/login" className="text-white no-underline hover:text-amber-300">
              Login
            </Link>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-lg bg-purple-600 px-4 py-2 text-white md:hidden"
            aria-label="Toggle navigation"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileOpen && (
          <div className="flex flex-col gap-3 px-6 pb-4 md:hidden">
            {[
              ["Home", "/"],
              ["Services", "/services"],
              ["About", "/about"],
              ["Contact", "/contact"],
              ["Login", "/login"],
            ].map(([label, path]) => (
              <Link
                key={label}
                to={path}
                onClick={() => setMobileOpen(false)}
                className="text-white no-underline"
              >
                {label}
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Banking Actions */}
      <div className="flex flex-wrap items-center justify-end gap-3 border-b bg-white px-4 py-3">
        <button
  onClick={() => setShowPopup(true)}
  className="rounded-full bg-gray-500 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-950"
>
  Internet Banking
</button>

        
<div className="relative w-64">

  <input
    type="search"
    placeholder="Search banking services..."
    value={searchText}
    onChange={(e) => {
      setSearchText(e.target.value);
      setShowSearchResults(true);
    }}
    onFocus={() => {
      if (searchText.trim() !== "") {
        setShowSearchResults(true);
      }
    }}
    onKeyDown={(e) => {
      if (e.key === "Enter" && filteredResults.length > 0) {
        const result = filteredResults[0];
        setActiveMenu(result.menu);
        setShowSearchResults(false);
      }

      if (e.key === "Escape") {
        setShowSearchResults(false);
      }
    }}
    className="w-full rounded-full border border-gray-300 px-4 py-2 text-sm text-black outline-none focus:border-blue-600"
  />

  {showSearchResults && searchText.trim() !== "" && (
    <div className="absolute left-0 top-full z-[100] mt-2 max-h-72 w-full overflow-y-auto rounded-lg border border-gray-200 bg-white shadow-xl">

      {filteredResults.length > 0 ? (
        filteredResults.map((item, index) => (
          <button
            key={index}
            type="button"
            onClick={() => {
              setActiveMenu(item.menu);
              setSearchText(item.name);
              setShowSearchResults(false);
            }}
            className="block w-full border-b px-4 py-3 text-left text-sm text-gray-700 hover:bg-blue-50"
          >
            <span className="font-medium">{item.name}</span>
            <span className="block text-xs text-gray-400">
              {item.menu}
            </span>
          </button>
        ))
      ) : (
        <p className="p-4 text-sm text-gray-500">
          No results found
        </p>
      )}

    </div>
  )}
</div>

        <div className="border-2 border-purple-200 bg-gray-600 p-3"><span style={{ color: "white"}}>If slowness is observed during Login Page loading, please refresh the page for better experience.
Nova never asks for confidential information such as PIN and OTP from customers. Any such call can be made only by a fraudster. Please do not share personal info.</span></div>
        <marquee className="border-2 border-purple-900 bg-gray-600 p-3"><span style={{ color: "darkred"}}>Nova Bank never asks for your Card/PIN/OTP/CVV details on phone, message or email. Please do not click on links received on your email or mobile asking your Bank/Card details  |  Dear Customer, We request you to please keep the bank informed if your residential status changes due to moving abroad or returning to India.Kindly re-designate your accounts in accordance with the FEMA (Deposit) Regulations, 2026</span></marquee>
      </div>

   
     

      {/* Main Menu */}
      <div className="bg-blue-950 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-2 px-4 py-2">
          {dropdowns.map((menu) => (
  <div
    key={menu.name}
    className="relative"
    onMouseEnter={() => setActiveMenu(menu.name)}
    onMouseLeave={() => setActiveMenu(null)}
  >
    <button
      type="button"
      onClick={() => toggleMenu(menu.name)}
      className="px-4 py-3 font-semibold text-slate-700 hover:text-blue-900"
    >
      {menu.name}
    </button>

    {activeMenu === menu.name && menu.component}
  </div>
))}
        </div>
      </div>
      
{/* External Website Confirmation Popup */}
{showPopup && (
  <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 px-4">

    <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-2xl">

      {/* Logo and Bank Name */}
      <div className="mb-7 flex items-center justify-center gap-3">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-950 text-3xl font-bold text-white">
          N
        </div>

        <div>
          <h2 className="text-2xl font-extrabold text-blue-950">
            Nova Bank
          </h2>
          <p className="text-xs text-gray-500">
            Your Trust, Our Priority
          </p>
        </div>
      </div>

      {/* Message */}
      <div className="text-center">
        <p className="text-lg text-gray-800">
          You will be redirected to another website domain.
        </p>

        <p className="mt-2 text-lg font-medium text-gray-800">
          Do you want to continue?
        </p>
      </div>

      {/* Buttons */}
      <div className="mt-7 flex justify-center gap-5">

        <button
          onClick={() => {
            window.location.href =
               "https://www.indusind.bank.in/";
          }}
          className="rounded-lg bg-blue-950 px-7 py-3 font-semibold text-white transition hover:bg-blue-950"
        >
          Proceed
        </button>

        <button
          onClick={() => setShowPopup(false)}
          className="rounded-lg bg-blue-950 px-7 py-3 font-semibold text-white transition hover:bg-blue-950"
        >
          Cancel
        </button>

      </div>
    </div>
  </div>
)}

    </nav>
    
  );
}
