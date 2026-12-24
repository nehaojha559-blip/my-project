
import { useState } from "react";

const investItems = [
  {
    name: "Investments",
    options: [
      {
        id: "mutual-funds",
        name: "Mutual Funds",
        image: "/images/mutual-funds.jpg",
      },
      {
        id: "demat-account",
        name: "Demat Account",
        image: "/images/demat-account.jpg",
      },
      {
        id: "government-bonds",
        name: "Government Bonds",
        image: "/images/government-bonds.jpg",
      },
      {
        id: "investment-services",
        name: "Investment Services",
        image: "/images/investment-services.jpg",
      },
    ],
  },
  {
    name: "Insurance",
    options: [
      {
        id: "life-insurance",
        name: "Life Insurance",
        image: "/images/life-insurance.jpg",
      },
      {
        id: "health-insurance",
        name: "Health Insurance",
        image: "/images/health-insurance.jpg",
      },
      {
        id: "motor-insurance",
        name: "Motor Insurance",
        image: "/images/motor-insurance.jpg",
      },
      {
        id: "travel-insurance",
        name: "Travel Insurance",
        image: "/images/travel-insurance.jpg",
      },
    ],
  },
  {
    name: "Financial Planning",
    options: [
      {
        id: "retirement-planning",
        name: "Retirement Planning",
        image: "/images/retirement.jpg",
      },
      {
        id: "tax-planning",
        name: "Tax Planning",
        image: "/images/tax-planning.jpg",
      },
      {
        id: "wealth-management",
        name: "Wealth Management",
        image: "/images/wealth-management.jpg",
      },
      {
        id: "investment-planning",
        name: "Investment Planning",
        image: "/images/investment-planning.jpg",
      },
    ],
  },
];

const investDetails = {
  "mutual-funds": {
    overview:
      "Mutual Funds allow you to invest your money in a professionally managed portfolio of stocks, bonds and other securities.",
    features: [
      "Professional fund management",
      "Different investment options",
      "Flexible investment amounts",
      "SIP and lump sum investment options",
    ],
    process: [
      "Choose a suitable mutual fund.",
      "Complete the required KYC process.",
      "Select SIP or lump sum investment.",
      "Track your investment performance.",
    ],
  },

  "demat-account": {
    overview:
      "A Demat Account allows you to hold shares and other securities electronically.",
    features: [
      "Paperless holding of securities",
      "Easy online access",
      "Convenient portfolio tracking",
      "Secure electronic storage",
    ],
    process: [
      "Fill out the account opening form.",
      "Submit the required documents.",
      "Complete identity verification.",
      "Access your Demat Account.",
    ],
  },

  "government-bonds": {
    overview:
      "Government Bonds are debt instruments issued by the government to raise funds.",
    features: [
      "Government-backed instruments",
      "Defined interest terms",
      "Multiple maturity periods",
      "Available through eligible platforms",
    ],
    process: [
      "Explore available government bonds.",
      "Review interest and maturity details.",
      "Complete the investment process.",
      "Track your bond investment.",
    ],
  },

  "investment-services": {
    overview:
      "Investment Services help customers explore and manage different investment opportunities.",
    features: [
      "Investment options",
      "Portfolio monitoring",
      "Investment information",
      "Financial guidance",
    ],
    process: [
      "Understand your financial goals.",
      "Explore suitable investment options.",
      "Review associated risks.",
      "Monitor your investments.",
    ],
  },

  "life-insurance": {
    overview:
      "Life Insurance provides financial protection to your family in accordance with the policy terms.",
    features: [
      "Financial protection for family",
      "Different policy options",
      "Flexible premium choices",
      "Long-term protection planning",
    ],
    process: [
      "Choose a suitable policy.",
      "Fill out the application form.",
      "Submit required documents.",
      "Review and activate the policy.",
    ],
  },

  "health-insurance": {
    overview:
      "Health Insurance helps cover eligible medical expenses according to the policy conditions.",
    features: [
      "Hospitalisation coverage",
      "Cashless treatment at network hospitals",
      "Individual and family plans",
      "Different coverage options",
    ],
    process: [
      "Select a health insurance plan.",
      "Compare coverage and exclusions.",
      "Submit the application and documents.",
      "Review policy details.",
    ],
  },

  "motor-insurance": {
    overview:
      "Motor Insurance provides financial protection against covered risks involving your vehicle.",
    features: [
      "Third-party insurance options",
      "Comprehensive coverage options",
      "Accident-related protection",
      "Online policy renewal options",
    ],
    process: [
      "Enter your vehicle details.",
      "Select an insurance plan.",
      "Review premium and coverage.",
      "Complete the policy purchase.",
    ],
  },

  "travel-insurance": {
    overview:
      "Travel Insurance offers protection against specified travel-related risks during your journey.",
    features: [
      "Medical emergency coverage",
      "Trip cancellation protection",
      "Baggage-related coverage",
      "International travel options",
    ],
    process: [
      "Select your travel destination.",
      "Choose travel dates.",
      "Compare available plans.",
      "Complete the application.",
    ],
  },

  "retirement-planning": {
    overview:
      "Retirement Planning helps you prepare financially for life after your working years.",
    features: [
      "Long-term financial planning",
      "Retirement goal estimation",
      "Savings and investment options",
      "Regular progress review",
    ],
    process: [
      "Estimate your retirement needs.",
      "Set a retirement savings goal.",
      "Explore suitable financial products.",
      "Review your plan regularly.",
    ],
  },

  "tax-planning": {
    overview:
      "Tax Planning helps individuals organise their finances and understand applicable tax-saving options.",
    features: [
      "Tax-saving investment information",
      "Understanding eligible deductions",
      "Financial record organisation",
      "Tax planning guidance",
    ],
    process: [
      "Review your income and tax situation.",
      "Understand applicable tax rules.",
      "Explore eligible options.",
      "Plan and maintain your records.",
    ],
  },

  "wealth-management": {
    overview:
      "Wealth Management focuses on organising and monitoring investments to support long-term financial goals.",
    features: [
      "Portfolio monitoring",
      "Financial goal planning",
      "Asset allocation guidance",
      "Regular portfolio reviews",
    ],
    process: [
      "Understand your financial goals.",
      "Review your existing assets.",
      "Create a financial plan.",
      "Monitor and review progress.",
    ],
  },

  "investment-planning": {
    overview:
      "Investment Planning helps you create a strategy based on your financial goals, time horizon and risk tolerance.",
    features: [
      "Goal-based investment planning",
      "Risk assessment",
      "Investment strategy",
      "Portfolio review",
    ],
    process: [
      "Define your financial goals.",
      "Understand your risk tolerance.",
      "Explore suitable investment options.",
      "Review your investment plan.",
    ],
  },
};

function InvestInsure() {
  const [active, setActive] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);

  const selectedDetails = selectedOption
    ? investDetails[selectedOption.id]
    : null;

  return (
    <div className="absolute left-1/2 top-full z-50 mt-2 w-[95vw] max-w-[1000px] -translate-x-1/2 overflow-hidden rounded-xl border border-gray-200 bg-white text-left shadow-2xl">

      <div className="grid min-h-[420px] grid-cols-1 md:grid-cols-4">

        {/* LEFT CATEGORY MENU */}
        <div className="bg-slate-100 p-4 md:col-span-1">
          <h2 className="mb-4 text-lg font-bold text-slate-800">
            Invest & Insure
          </h2>

          {investItems.map((item, index) => (
            <button
              key={item.name}
              type="button"
              onClick={() => {
                setActive(index);
                setSelectedOption(null);
              }}
              className={`mb-2 w-full rounded-lg px-4 py-3 text-left text-sm font-semibold transition ${
                active === index
                  ? "bg-blue-900 text-white"
                  : "bg-white text-slate-700 hover:bg-blue-100"
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>

        {/* RIGHT CONTENT */}
        <div className="p-5 md:col-span-3">

          {selectedOption ? (
            /* DETAILS VIEW */
            <div>
              <button
                type="button"
                onClick={() => setSelectedOption(null)}
                className="mb-4 rounded-md bg-slate-200 px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-300"
              >
                ← Back to {investItems[active].name}
              </button>

              <h2 className="mb-3 text-2xl font-bold text-blue-900">
                {selectedOption.name}
              </h2>

              <p className="mb-5 leading-7 text-gray-600">
                {selectedDetails.overview}
              </p>

              <h3 className="mb-2 text-lg font-bold text-slate-800">
                Features & Services
              </h3>

              <ul className="mb-5 list-disc space-y-2 pl-5 text-gray-600">
                {selectedDetails.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>

              <h3 className="mb-2 text-lg font-bold text-slate-800">
                How It Works
              </h3>

              <ol className="list-decimal space-y-2 pl-5 text-gray-600">
                {selectedDetails.process.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ol>

              <p className="mt-5 rounded-lg bg-yellow-50 p-3 text-sm text-blue-900">
                Important: Product eligibility, charges, benefits and terms
                depend on the selected product and its official policy
                documents.
              </p>
            </div>
          ) : (
            /* OPTIONS VIEW */
            <div>
              <h2 className="mb-1 text-2xl font-bold text-blue-900">
                {investItems[active].name}
              </h2>

              <p className="mb-5 text-sm text-gray-500">
                Explore our financial products and services.
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {investItems[active].options.map((option) => (
                  <div
                    key={option.id}
                    className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md"
                  >
                    <img
                      src={option.image}
                      alt={option.name}
                      className="h-32 w-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />

                    <div className="p-4">
                      <h3 className="mb-3 font-bold text-slate-800">
                        {option.name}
                      </h3>

                      <button
                        type="button"
                        onClick={() => setSelectedOption(option)}
                        className="rounded-md bg-blue-900 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
                      >
                        Explore Details →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default InvestInsure;
