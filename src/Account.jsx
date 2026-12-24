
import { useState } from "react";

const menuItems = [
  {
    name: "Saving Account",
    options: [
      "Premium Savings Account",
      "Digital Savings Account",
      "Student Savings Account",
      "Senior Citizen Account",
      "Salary Savings Account",
    ],
  },
  {
    name: "Current Account",
    options: [
      "Regular Current Account",
      "Business Current Account",
      "Startup Current Account",
      "Merchant Account",
      "Corporate Account",
      "Digital Current Account",
    ],
  },
  {
    name: "Term Deposit",
    options: [
      "Fixed Deposit",
      "Recurring Deposit",
      "Tax Saver Deposit",
      "Senior Citizen Deposit",
      "Flexi Deposit",
      "Special Deposit Scheme",
    ],
  },
  {
    name: "Salary Account",
    options: [
      "Premium Salary Account",
      "Corporate Salary Account",
      "Defence Salary Account",
      "Government Employee Account",
      "Smart Salary Account",
      "Zero Balance Account",
    ],
  },
  {
    name: "Locker Service",
    options: [
      "Locker Facilities",
      "Locker Charges",
      "Apply for Locker",
    ],
  },
  {
    name: "Positive Pay System",
    options: [
      "Register Cheque",
      "Verify Cheque Details",
      "Positive Pay Guidelines",
    ],
  },
];

// Details for all account options

const accountDetails = {
  "Premium Savings Account": {
    desc: "A premium savings account with enhanced banking services for eligible customers.",
    features: [
      "Personalized relationship banking",
      "Premium debit card variants, subject to eligibility",
      "Higher transaction and service limits, as applicable",
      "NEFT, RTGS, IMPS and UPI transfers",
      "Internet and mobile banking",
      "Cheque book and e-statement facility",
      "Nomination and standing instructions"
    ],
    eligibility: "Minimum balance, income or relationship criteria may apply depending on the bank."
  },

  "Digital Savings Account": {
    desc: "Open and operate your savings account through digital banking channels, subject to KYC verification.",
    features: [
      "Online account opening for eligible customers",
      "Video KYC, where supported",
      "UPI and digital payments",
      "NEFT, RTGS and IMPS transfers",
      "Mobile and internet banking",
      "Digital account statement",
      "Debit card facility as per account variant"
    ],
    eligibility: "Individual customers meeting the bank's KYC and account-opening requirements."
  },

  "Student Savings Account": {
    desc: "A savings account designed for students to manage their money and learn regular saving habits.",
    features: [
      "Savings and deposit facility",
      "Debit card subject to age and account rules",
      "UPI and digital banking, where eligible",
      "SMS transaction alerts",
      "Passbook and account statement",
      "Nomination facility",
      "Guardian operation for eligible minors"
    ],
    eligibility: "Students meeting the bank's age, identity and KYC requirements."
  },

  "Senior Citizen Account": {
    desc: "A savings account with banking services designed to make everyday banking convenient for senior citizens.",
    features: [
      "Savings account interest",
      "Debit card and ATM access",
      "Mobile and internet banking",
      "NEFT, RTGS and IMPS transfers",
      "Cheque book and passbook",
      "Nomination facility",
      "Senior citizen service benefits, where offered"
    ],
    eligibility: "Senior citizens meeting the bank's specified age and KYC requirements."
  },

  "Salary Savings Account": {
    desc: "An account through which employees can receive monthly salary credits and access everyday banking services.",
    features: [
      "Monthly salary credit",
      "Debit card facility",
      "UPI and online payments",
      "NEFT, RTGS and IMPS transfers",
      "Mobile and internet banking",
      "Cheque book and e-statements",
      "Applicable salary-account concessions"
    ],
    eligibility: "Employees of organizations having an eligible salary arrangement with the bank."
  },

  "Regular Current Account": {
    desc: "A current account for businesses and professionals to manage regular payments and collections.",
    features: [
      "Frequent business transactions",
      "Cheque book facility",
      "NEFT, RTGS and IMPS transfers",
      "Cash deposit and withdrawal facilities",
      "Internet and mobile banking",
      "Account statements and transaction reports",
      "Overdraft facility subject to approval"
    ],
    eligibility: "Individuals, proprietors and eligible business entities."
  },

  "Business Current Account": {
    desc: "Banking facilities for businesses to manage collections, payments and day-to-day cash flow.",
    features: [
      "Business payment and collection services",
      "Bulk NEFT and RTGS payments",
      "Vendor and supplier payments",
      "Cheque and cash management",
      "POS and QR collection facilities, where offered",
      "Digital banking and transaction reports",
      "Overdraft or working capital linkage subject to approval"
    ],
    eligibility: "Businesses with valid registration and KYC documents."
  },

  "Startup Current Account": {
    desc: "A business banking account for eligible startups to manage operational transactions.",
    features: [
      "Business collections and payments",
      "NEFT, RTGS and IMPS transfers",
      "Bulk vendor payments",
      "Digital account statements",
      "Payment gateway or QR integration, where offered",
      "Cash management services",
      "Business banking support"
    ],
    eligibility: "Eligible startups with required business and KYC documents."
  },

  "Merchant Account": {
    desc: "Banking and collection services for merchants accepting payments from customers.",
    features: [
      "UPI QR code payment acceptance",
      "POS card payment acceptance",
      "Online payment gateway, where available",
      "Transaction settlement to bank account",
      "Collection and reconciliation reports",
      "Merchant transaction monitoring",
      "Business account integration"
    ],
    eligibility: "Merchants meeting the bank's onboarding and business verification requirements."
  },

  "Corporate Account": {
    desc: "Corporate banking services for companies managing multiple payments and business collections.",
    features: [
      "Corporate internet banking",
      "Bulk salary and vendor payments",
      "Maker-checker payment authorization",
      "Cash management services",
      "NEFT, RTGS and IMPS transfers",
      "Virtual account and collection solutions, where offered",
      "Overdraft and credit facilities subject to approval"
    ],
    eligibility: "Registered companies and eligible corporate entities."
  },

  "Digital Current Account": {
    desc: "Manage business banking transactions through the bank's digital channels.",
    features: [
      "Online account servicing",
      "Digital fund transfers",
      "Bulk payment facilities, where enabled",
      "Online transaction statements",
      "Beneficiary management",
      "Payment and collection tracking",
      "Digital service requests"
    ],
    eligibility: "Eligible businesses meeting account opening and KYC requirements."
  },

  "Fixed Deposit": {
    desc: "Deposit a lump sum for a selected tenure and earn interest at the applicable rate.",
    features: [
      "Multiple deposit tenure options",
      "Cumulative and non-cumulative options, where offered",
      "Interest payout at selected intervals",
      "Maturity instruction and renewal options",
      "Nomination facility",
      "Premature withdrawal subject to bank terms",
      "Loan or overdraft against FD, subject to eligibility"
    ],
    eligibility: "Individuals and other eligible depositors."
  },

  "Recurring Deposit": {
    desc: "Save a fixed amount regularly for a selected tenure and receive the maturity amount with applicable interest.",
    features: [
      "Fixed periodic deposit instalments",
      "Multiple tenure options",
      "Standing instruction for instalments",
      "Interest as per applicable rates",
      "Maturity amount calculation",
      "Nomination facility",
      "Premature closure subject to bank terms"
    ],
    eligibility: "Eligible individuals and other permitted depositors."
  },

  "Tax Saver Deposit": {
    desc: "A tax-saving fixed deposit with a specified lock-in period and tax benefits subject to applicable tax laws.",
    features: [
      "Five-year lock-in period under the eligible tax-saving deposit scheme",
      "Tax deduction subject to Section 80C eligibility and applicable tax regime",
      "Interest as per applicable deposit rates",
      "Nomination facility",
      "Single or joint holding subject to scheme rules",
      "Premature withdrawal restrictions"
    ],
    eligibility: "Eligible taxpayers subject to applicable tax laws and scheme conditions."
  },

  "Senior Citizen Deposit": {
    desc: "A fixed deposit option for eligible senior citizens with applicable additional interest benefits.",
    features: [
      "Applicable senior citizen interest rate",
      "Multiple deposit tenure options",
      "Interest payout options",
      "Maturity and renewal instructions",
      "Nomination facility",
      "Loan against deposit subject to bank terms"
    ],
    eligibility: "Senior citizens meeting the bank's specified age criteria."
  },

  "Flexi Deposit": {
    desc: "A deposit arrangement that links eligible savings or current account balances with term deposits.",
    features: [
      "Linked savings or current account",
      "Automatic transfer of eligible surplus balance",
      "Interest on linked term deposit",
      "Premature break facility subject to terms",
      "Liquidity through linked account arrangement",
      "Deposit tracking through banking channels"
    ],
    eligibility: "Customers with an eligible linked account and access to the bank's flexi deposit scheme."
  },

  "Special Deposit Scheme": {
    desc: "A bank-specific deposit product with defined tenure, interest and maturity conditions.",
    features: [
      "Scheme-specific deposit tenure",
      "Applicable interest payout option",
      "Maturity instruction",
      "Nomination facility",
      "Premature closure rules as per scheme",
      "Renewal facility where offered"
    ],
    eligibility: "As per the particular deposit scheme's terms."
  },

  "Premium Salary Account": {
    desc: "A salary account with additional banking and service benefits for eligible employees.",
    features: [
      "Monthly salary credit",
      "Premium debit card, where applicable",
      "Preferential service benefits, where offered",
      "NEFT, RTGS, IMPS and UPI",
      "Mobile and internet banking",
      "Cheque book and e-statements",
      "Applicable insurance or fee concessions subject to terms"
    ],
    eligibility: "Employees meeting the bank's salary and premium account conditions."
  },

  "Corporate Salary Account": {
    desc: "Salary banking services for organizations and their employees.",
    features: [
      "Corporate salary processing",
      "Bulk salary credit facility",
      "Employee account management",
      "Debit card and digital banking",
      "Online fund transfers",
      "Account statements and alerts",
      "Employer banking integration"
    ],
    eligibility: "Employees of eligible corporate organizations."
  },

  "Defence Salary Account": {
    desc: "Salary banking facilities for eligible defence personnel.",
    features: [
      "Salary credit facility",
      "Debit card and ATM services",
      "UPI and digital banking",
      "NEFT, RTGS and IMPS",
      "Cheque book and statements",
      "Applicable defence-specific concessions",
      "Insurance benefits, where offered and subject to terms"
    ],
    eligibility: "Eligible defence personnel as per the bank's scheme."
  },

  "Government Employee Account": {
    desc: "Salary account services for eligible government employees.",
    features: [
      "Government salary credit",
      "Debit card facility",
      "Mobile and internet banking",
      "UPI and online fund transfers",
      "Cheque book and e-statements",
      "SMS transaction alerts",
      "Applicable account concessions"
    ],
    eligibility: "Government employees meeting the bank's scheme requirements."
  },

  "Smart Salary Account": {
    desc: "A salary account with everyday banking and digital transaction facilities.",
    features: [
      "Monthly salary credit",
      "Debit card and ATM access",
      "UPI and online payments",
      "Mobile banking",
      "NEFT, RTGS and IMPS",
      "Cheque book facility",
      "Digital account statements"
    ],
    eligibility: "Employees of eligible organizations."
  },

  "Zero Balance Account": {
    desc: "An eligible savings account that does not require a minimum monthly balance to be maintained.",
    features: [
      "No minimum balance requirement under the applicable scheme",
      "Basic savings and deposit facility",
      "Debit card subject to scheme conditions",
      "UPI and digital payments where available",
      "NEFT and other permitted transfers",
      "Passbook and account statement",
      "Nomination facility"
    ],
    eligibility: "As per the specific zero-balance account scheme and KYC requirements."
  },

  "Locker Facilities": {
    desc: "A safe deposit locker service for storing valuables and important documents at participating bank branches.",
    features: [
      "Different locker sizes subject to availability",
      "Dual-key or authorized access procedure",
      "Locker agreement",
      "Nomination facility",
      "Joint locker operation options as permitted",
      "Annual locker rental",
      "Access as per branch working hours and bank rules"
    ],
    eligibility: "Eligible customers subject to branch availability and bank terms."
  },

  "Locker Charges": {
    desc: "View applicable locker rental, security deposit and other charges for safe deposit locker services.",
    features: [
      "Annual locker rent by locker size",
      "Location-based rental differences",
      "Applicable taxes and charges",
      "Security deposit, if applicable",
      "Late payment and break-open charges as per policy",
      "Locker agreement terms"
    ],
    eligibility: "Charges depend on locker size, branch location and bank policy."
  },

  "Apply for Locker": {
    desc: "Request a safe deposit locker at a participating branch, subject to availability and verification.",
    features: [
      "Submit locker application",
      "Select preferred locker size",
      "Complete KYC verification",
      "Execute locker agreement",
      "Provide nomination details",
      "Pay applicable rent and deposit",
      "Receive locker allocation subject to availability"
    ],
    eligibility: "Eligible customers subject to branch availability and bank requirements."
  },

  "Register Cheque": {
    desc: "Submit cheque details through Positive Pay to help the bank verify cheque information during clearing.",
    features: [
      "Enter cheque number",
      "Enter cheque date",
      "Enter payee or beneficiary name",
      "Enter cheque amount",
      "Submit details through supported banking channels",
      "Receive confirmation of submitted details"
    ],
    eligibility: "Eligible cheque-issuing account holders. Applicable limits and submission rules depend on the bank."
  },

  "Verify Cheque Details": {
    desc: "Review the cheque information submitted through Positive Pay and check its submission status.",
    features: [
      "Review cheque number and date",
      "Check beneficiary name",
      "Verify cheque amount",
      "View submission status",
      "Check details before cheque presentation",
      "Follow the bank's correction and resubmission process"
    ],
    eligibility: "Customers using the bank's Positive Pay facility."
  },

  "Positive Pay Guidelines": {
    desc: "Understand the Positive Pay process, which helps reduce cheque fraud by matching submitted cheque details with the cheque presented for clearing.",
    features: [
      "Submit cheque date",
      "Submit beneficiary name",
      "Submit cheque amount",
      "Use supported digital or branch channels",
      "Follow bank-specific value thresholds",
      "Ensure details are submitted within the prescribed timeline"
    ],
    eligibility: "Applicable to cheque issuers using Positive Pay. Bank-specific thresholds and rules apply."
  }
};

export default function Account() {
  const [active, setActive] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);

  const selectedDetails = selectedOption
    ? accountDetails[selectedOption]
    : null;

  return (
    <div className="absolute left-1/2 top-full z-50 mt-2 w-[95vw] max-w-[900px] -translate-x-1/2 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-2xl">

      <div className="grid grid-cols-1 md:grid-cols-[260px_minmax(0,1fr)]">

        {/* Left Categories */}
        <div className="min-w-0 bg-blue-50 p-4 md:p-5">
          <h3 className="mb-4 px-2 text-sm font-bold uppercase tracking-wide text-blue-950">
            Account &amp; Services
          </h3>

          {menuItems.map((item, index) => (
            <button
              key={item.name}
              type="button"
              onMouseEnter={() => {
                setActive(index);
                setSelectedOption(null);
              }}
              onClick={() => {
                setActive(index);
                setSelectedOption(null);
              }}
              className={`mb-2 flex w-full items-center justify-between gap-2 rounded-lg px-3 py-3 text-left text-sm font-semibold transition ${
                active === index
                  ? "bg-blue-950 text-white"
                  : "text-slate-800 hover:bg-blue-100"
              }`}
            >
              <span>{item.name}</span>
              <span>&gt;</span>
            </button>
          ))}

          {/*
          <a
            href="/apply"
            className="mt-3 inline-flex rounded-full bg-blue-700 px-5 py-3 text-sm font-semibold text-white no-underline hover:bg-blue-800"
          >
            Apply Now
          </a>*/}
        </div>

        {/* Right Content */}
        <div className="min-w-0 p-5 md:p-6">

          {selectedDetails ? (
            <div>
              <button
                type="button"
                onClick={() => setSelectedOption(null)}
                className="mb-5 text-sm font-semibold text-blue-700 hover:text-blue-900"
              >
                ← Back to {menuItems[active].name}
              </button>

              <h2 className="mb-3 text-2xl font-bold text-blue-950">
                {selectedOption}
              </h2>

              <p className="mb-6 leading-7 text-slate-600">
                {selectedDetails.desc}
              </p>

              <h3 className="mb-3 text-lg font-bold text-blue-950">
                Key Features & Benefits
              </h3>

              <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {selectedDetails.features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-2 rounded-lg border border-blue-100 bg-blue-50 p-3 text-sm text-slate-700"
                  >
                    <span className="font-bold text-blue-700">✓</span>
                    {feature}
                  </div>
                ))}
              </div>

              <h3 className="mb-2 text-lg font-bold text-blue-950">
                Eligibility
              </h3>

              <p className="mb-6 text-sm leading-6 text-slate-600">
                {selectedDetails.eligibility}
              </p>

              {/* <button
                type="button"
                onClick={() => {
                  window.location.href = "/apply";
                }}
                className="rounded-full bg-blue-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
              >
                Apply Now → */}
              {/* </button> */}
            </div>
          ) : (
            <>
              <h2 className="mb-6 text-2xl font-bold text-blue-950">
                {menuItems[active].name}
              </h2>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {menuItems[active].options.map((option) => (
                  <div
                    key={option}
                    className="flex min-h-24 flex-col justify-center rounded-xl border border-blue-100 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:border-blue-400 hover:bg-blue-50 hover:shadow-lg"
                  >
                    <h3 className="font-semibold text-slate-800">
                      {option}
                    </h3>

                    <button
                      type="button"
                      onClick={() => setSelectedOption(option)}
                      className="mt-3 w-fit text-sm font-semibold text-blue-950 hover:text-blue-900"
                    >
                      Explore Details →
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
