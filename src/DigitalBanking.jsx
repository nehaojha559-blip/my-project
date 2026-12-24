
import { useState } from "react";

const digitalItems = [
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
];

const digitalDetails = {
  "Internet Banking": {
    subtitle: "Bank anytime, anywhere with Internet Banking.",
    intro:
      "Internet Banking provides customers with secure online access to their bank accounts. Customers can perform various banking activities without visiting a branch.",
    features: [
      "View account balance and account details",
      "Download account statements",
      "Transfer funds through NEFT, RTGS and IMPS",
      "Add and manage beneficiaries",
      "View transaction history",
      "Manage online banking services",
    ],
    steps: [
      "Visit the official bank Internet Banking portal.",
      "Enter your registered User ID.",
      "Enter your login password.",
      "Complete the required security verification.",
      "Access your Internet Banking dashboard.",
    ],
    note:
      "Never share your Internet Banking password, OTP or confidential credentials with anyone.",
  },

  "Mobile Banking": {
    subtitle: "Banking services at your fingertips.",
    intro:
      "Mobile Banking allows customers to access banking facilities through a supported mobile application using their registered mobile number and eligible bank account.",
    features: [
      "Check account balance",
      "View mini statements and transaction history",
      "Transfer money digitally",
      "Pay utility bills",
      "Manage account services",
      "Receive banking notifications",
    ],
    steps: [
      "Download the official supported banking application.",
      "Register using your mobile number.",
      "Verify your registered mobile number.",
      "Link your eligible bank account.",
      "Complete the required registration process.",
    ],
    note:
      "Download banking applications only from trusted official app stores.",
  },

  "Online Fund Transfer": {
    subtitle: "Transfer money quickly and conveniently.",
    intro:
      "Electronic fund transfer facilities allow customers to transfer money between bank accounts through supported payment systems.",
    features: [
      "NEFT - National Electronic Funds Transfer",
      "RTGS - Real Time Gross Settlement",
      "IMPS - Immediate Payment Service",
      "UPI - Unified Payments Interface",
      "Beneficiary management",
      "Transaction status tracking",
    ],
    steps: [
      "Login to Internet Banking.",
      "Select the Fund Transfer option.",
      "Choose NEFT, RTGS or IMPS.",
      "Add beneficiary details if required.",
      "Enter the transfer amount.",
      "Verify details and confirm the transaction.",
    ],
    note:
      "Always verify the beneficiary account number and IFSC before confirming a transfer.",
  },

  "Bill Payments": {
    subtitle: "Pay your everyday bills easily through digital banking.",
    intro:
      "Bill Payment services allow customers to pay regular utility and service bills using supported online banking facilities.",
    features: [
      "Electricity bill payment",
      "Water bill payment",
      "Gas bill payment",
      "Mobile recharge",
      "DTH recharge",
      "Broadband bill payment",
      "Payment history",
    ],
    steps: [
      "Login to Internet Banking.",
      "Select Bill Payments.",
      "Choose your bill category.",
      "Enter consumer or account details.",
      "Verify the bill amount.",
      "Confirm the payment.",
    ],
    note:
      "Check the biller name and payment amount before making a payment.",
  },

  "Register for UPI": {
    subtitle: "Simple, fast and secure digital payments.",
    intro:
      "UPI is a digital payment system that allows customers to send and receive money through supported UPI applications linked to eligible bank accounts.",
    features: [
      "Create a unique UPI ID",
      "Link an eligible bank account",
      "Set up a UPI PIN",
      "Send and receive money",
      "Make payments using QR codes",
      "Check UPI transaction history",
      "Make online merchant payments",
    ],
    steps: [
      "Download a supported UPI application.",
      "Select your bank from the available list.",
      "Verify your registered mobile number.",
      "Select your eligible bank account.",
      "Complete the account verification process.",
      "Set your UPI PIN using the authorized process.",
    ],
    note:
      "Never share your UPI PIN or OTP. A UPI PIN is required to authorize payments, not to receive money.",
  },

  "Manage UPI": {
    subtitle: "Manage your UPI profile and payment preferences.",
    intro:
      "Manage UPI allows customers to view and manage their UPI IDs, linked bank accounts and digital payment settings through supported UPI applications.",
    features: [
      "View your UPI ID",
      "Manage linked bank accounts",
      "Change or reset UPI PIN",
      "View transaction history",
      "Manage UPI settings",
      "Review payment requests",
    ],
    steps: [
      "Open your supported UPI application.",
      "Visit the Profile or Settings section.",
      "Select the UPI service you want to manage.",
      "Review the available options.",
      "Complete verification if required.",
    ],
    note:
      "Use only official UPI applications and never disclose your UPI PIN.",
  },

  "UPI Transaction Limits": {
    subtitle: "Understand your digital payment limits.",
    intro:
      "UPI transaction limits determine the maximum amount customers can transfer through UPI. Applicable limits depend on payment category, bank policies and current payment guidelines.",
    features: [
      "Per transaction payment limits",
      "Daily transaction limits",
      "Bank-specific restrictions",
      "Special category limits",
      "Transaction frequency restrictions",
    ],
    steps: [
      "Open your supported UPI application.",
      "Select your linked bank account.",
      "Check the applicable transaction limits.",
      "Review your bank's current payment restrictions.",
      "Contact bank support if you need clarification.",
    ],
    note:
      "Transaction limits may change according to applicable banking guidelines.",
  },

  "UPI Safety": {
    subtitle: "Stay protected while making digital payments.",
    intro:
      "Safe digital payment practices help protect bank accounts from unauthorized transactions and online fraud.",
    features: [
      "Never share your UPI PIN",
      "Never disclose OTP to anyone",
      "Verify receiver details before payment",
      "Avoid unknown payment links",
      "Use trusted UPI applications",
      "Report suspicious transactions immediately",
    ],
    steps: [
      "Verify the receiver's UPI ID before payment.",
      "Check the amount carefully.",
      "Authorize only payments initiated by you.",
      "Never enter your PIN to receive money.",
      "Report unauthorized transactions promptly.",
    ],
    note:
      "If you notice a suspicious transaction, contact your bank immediately.",
  },

  "Download Statements": {
    subtitle: "Access your account statements anytime.",
    intro:
      "The Download Statements facility allows customers to view their account transactions and download statements for record keeping and financial management.",
    features: [
      "View account statements",
      "Select a required date range",
      "Download PDF statements",
      "Check deposits and withdrawals",
      "Review transaction history",
    ],
    steps: [
      "Login to Internet Banking.",
      "Select the Accounts section.",
      "Choose Account Statement.",
      "Select the required date range.",
      "Click Download Statement.",
      "Save the statement securely.",
    ],
    note:
      "Keep downloaded account statements confidential.",
  },

  "Update Contact Details": {
    subtitle: "Keep your registered contact information updated.",
    intro:
      "Customers can request updates to their registered mobile number and email address through supported bank-authorized channels.",
    features: [
      "Update registered mobile number",
      "Update email address",
      "Manage communication preferences",
      "Receive account alerts",
      "Keep contact information updated",
    ],
    steps: [
      "Open the Profile section.",
      "Select Update Contact Details.",
      "Enter your updated information.",
      "Complete the required verification.",
      "Submit your request.",
    ],
    note:
      "Contact detail changes may require additional verification by the bank.",
  },

  "Cheque Book Request": {
    subtitle: "Request a new cheque book conveniently.",
    intro:
      "Eligible bank customers can request a new cheque book through supported banking channels.",
    features: [
      "Apply for a new cheque book",
      "Select eligible bank account",
      "Submit cheque book request online",
      "View delivery information",
      "Track request status",
      "Check applicable service charges",
    ],
    steps: [
      "Login to Internet Banking.",
      "Open Service Requests.",
      "Select Cheque Book Request.",
      "Choose your eligible bank account.",
      "Select the required cheque book option.",
      "Verify details and submit your request.",
    ],
    note:
      "Cheque book issuance and delivery are subject to account eligibility and bank policies.",
  },

  "Track Service Request": {
    subtitle: "Stay updated on your banking service requests.",
    intro:
      "Track Service Request allows customers to check the progress of submitted banking service requests using the available reference number.",
    features: [
      "View submitted service requests",
      "Check request status",
      "Track cheque book requests",
      "View service updates",
      "Check request history",
    ],
    steps: [
      "Login to Internet Banking.",
      "Open Service Requests.",
      "Select Track Service Request.",
      "Enter your reference number if required.",
      "View the latest request status.",
    ],
    note:
      "Keep your service request reference number safe for future tracking.",
  },
};

export default function DigitalBanking() {
  const [active, setActive] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);

  const selectedDetails = selectedOption
    ? digitalDetails[selectedOption]
    : null;

  return (
    <div className="absolute left-1/2 top-full z-50 mt-2 w-[95vw] max-w-[950px] -translate-x-1/2 overflow-hidden rounded-xl border border-gray-200 bg-white text-left shadow-2xl">

      <div className="grid grid-cols-1 md:grid-cols-[260px_minmax(0,1fr)]">

        {/* LEFT SIDE CATEGORY */}
        <div className="min-w-0 bg-blue-50 p-4 md:p-5">

          <h3 className="mb-4 px-2 text-sm font-bold uppercase tracking-wide text-blue-950">
            Digital Banking
          </h3>

          {digitalItems.map((item, index) => (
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
        </div>

        {/* RIGHT SIDE CONTENT */}
        <div className="min-w-0 p-5 md:p-6">

          {selectedDetails ? (

            /* DETAILS VIEW */
            <div>

              <button
                type="button"
                onClick={() => setSelectedOption(null)}
                className="mb-5 text-sm font-semibold text-blue-700 hover:text-blue-900"
              >
                ← Back to {digitalItems[active].name}
              </button>

              <div className="mb-6 border-b border-blue-100 pb-5">

                <p className="mb-2 text-sm font-semibold text-blue-700">
                  NOVA BANK | DIGITAL BANKING
                </p>

                <h2 className="mb-3 text-2xl font-bold text-blue-950">
                  {selectedOption}
                </h2>

                <p className="text-sm leading-7 text-slate-500">
                  {selectedDetails.subtitle}
                </p>

              </div>

              {/* OVERVIEW */}
              <section className="mb-7">

                <h3 className="mb-3 text-xl font-bold text-blue-950">
                  Overview
                </h3>

                <p className="text-sm leading-7 text-slate-600">
                  {selectedDetails.intro}
                </p>

              </section>

              {/* FEATURES */}
              <section className="mb-7 rounded-xl bg-blue-50 p-5">

                <h3 className="mb-4 text-xl font-bold text-blue-950">
                  Features & Benefits
                </h3>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                  {selectedDetails.features.map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 rounded-lg bg-white p-3 text-sm text-slate-700 shadow-sm"
                    >
                      <span className="font-bold text-blue-700">
                        ✓
                      </span>

                      <span>{feature}</span>
                    </div>
                  ))}

                </div>

              </section>

              {/* HOW IT WORKS */}
              <section className="mb-7">

                <h3 className="mb-4 text-xl font-bold text-blue-950">
                  How It Works
                </h3>

                <div className="space-y-3">

                  {selectedDetails.steps.map((step, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 rounded-xl border border-blue-100 p-3"
                    >

                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-700 text-sm font-bold text-white">
                        {index + 1}
                      </div>

                      <p className="pt-1 text-sm leading-6 text-slate-600">
                        {step}
                      </p>

                    </div>
                  ))}

                </div>

              </section>

              {/* IMPORTANT INFORMATION */}
              <section className="rounded-xl border-l-4 border-amber-500 bg-amber-50 p-5">

                <h3 className="mb-3 text-lg font-bold text-amber-900">
                  Important Information
                </h3>

                <p className="text-sm leading-7 text-slate-700">
                  {selectedDetails.note}
                </p>

              </section>

            </div>

          ) : (

            /* OPTIONS VIEW */
            <>

              <p className="mb-2 text-sm font-semibold text-blue-700">
                NOVA BANK
              </p>

              <h2 className="mb-5 text-2xl font-bold text-blue-950">
                {digitalItems[active].name}
              </h2>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                {digitalItems[active].options.map((option) => (

                  <div
                    key={option}
                    className="flex min-h-28 flex-col justify-center rounded-xl border border-blue-100 bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-400 hover:bg-blue-50 hover:shadow-lg"
                  >

                    <h3 className="font-semibold text-slate-800">
                      {option}
                    </h3>

                    <button
                      type="button"
                      onClick={() => setSelectedOption(option)}
                      className="mt-3 w-fit text-sm font-semibold text-blue-700 hover:text-blue-950"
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
