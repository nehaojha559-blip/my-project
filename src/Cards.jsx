
import { useState } from "react";

const cardCategories = [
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
];

const cardDetails = {
  "Platinum Credit Card": {
    overview:
      "A premium credit card designed for customers looking for convenient payments and additional card benefits.",
    features: [
      "Premium shopping benefits",
      "Convenient cashless payments",
      "Eligible reward benefits",
      "Online transaction facility",
    ],
    process: [
      "Check the eligibility criteria.",
      "Fill out the credit card application.",
      "Submit the required documents.",
      "Complete verification and await approval.",
    ],
  },

  "Travel Credit Card": {
    overview:
      "A travel-focused credit card designed to support eligible travel-related spending and benefits.",
    features: [
      "Travel-related reward benefits",
      "Convenient international payments, where enabled",
      "Eligible travel offers",
      "Online transaction facility",
    ],
    process: [
      "Review card eligibility.",
      "Compare travel benefits and charges.",
      "Submit the application.",
      "Complete verification.",
    ],
  },

  "Cashback Credit Card": {
    overview:
      "A credit card that may offer cashback on eligible purchases according to its terms and conditions.",
    features: [
      "Cashback on eligible transactions",
      "Online and offline payments",
      "Monthly spending tracking",
      "Convenient card management",
    ],
    process: [
      "Check cashback categories.",
      "Review applicable limits and charges.",
      "Apply for the card.",
      "Use the card for eligible purchases.",
    ],
  },

  "Rewards Credit Card": {
    overview:
      "A credit card that may provide reward points on eligible transactions.",
    features: [
      "Reward points on eligible purchases",
      "Reward redemption options",
      "Online shopping convenience",
      "Transaction tracking",
    ],
    process: [
      "Explore available reward benefits.",
      "Check eligibility and fees.",
      "Submit your application.",
      "Use and manage your card.",
    ],
  },

  "Classic Debit Card": {
    overview:
      "A basic debit card that allows customers to access their linked bank account for everyday transactions.",
    features: [
      "ATM cash withdrawal",
      "Shopping and payments",
      "Balance enquiry",
      "Online transaction facility, where enabled",
    ],
    process: [
      "Open an eligible bank account.",
      "Request a debit card.",
      "Complete the required verification.",
      "Set your card PIN.",
    ],
  },

  "Platinum Debit Card": {
    overview:
      "A premium debit card that may provide additional transaction and lifestyle benefits.",
    features: [
      "ATM withdrawal facility",
      "Shopping and online payments",
      "Eligible premium benefits",
      "Card transaction management",
    ],
    process: [
      "Check account eligibility.",
      "Review card features and charges.",
      "Request the card.",
      "Activate and set your PIN.",
    ],
  },

  "Contactless Debit Card": {
    overview:
      "A contactless debit card allows supported payments by tapping the card on a compatible payment terminal.",
    features: [
      "Tap-to-pay facility",
      "Quick payment experience",
      "Secure payment technology",
      "ATM and regular card transactions",
    ],
    process: [
      "Request an eligible contactless card.",
      "Activate your card.",
      "Use it at supported terminals.",
      "Monitor your transactions.",
    ],
  },

  "International Debit Card": {
    overview:
      "An international debit card can be used for eligible transactions outside India, subject to card settings and applicable rules.",
    features: [
      "International payment facility",
      "Eligible overseas ATM withdrawals",
      "Online international transactions",
      "Card usage controls",
    ],
    process: [
      "Check international usage eligibility.",
      "Enable international transactions if required.",
      "Review applicable fees and limits.",
      "Use your card at supported locations.",
    ],
  },

  "Block Your Card": {
    overview:
      "Block your debit or credit card if it is lost, stolen or you notice suspicious activity.",
    features: [
      "Card blocking request",
      "Protection against further card usage",
      "Support through available banking channels",
      "Request tracking, where available",
    ],
    process: [
      "Log in to the official banking channel.",
      "Select the card you want to block.",
      "Choose the block card option.",
      "Confirm the request and save the reference number.",
    ],
  },

  "Replace Your Card": {
    overview:
      "Request a replacement card if your existing card is damaged, lost or no longer working.",
    features: [
      "Replacement card request",
      "Lost or damaged card support",
      "Delivery status tracking, where available",
      "Card activation support",
    ],
    process: [
      "Log in to the official banking channel.",
      "Select the replacement card option.",
      "Verify your details.",
      "Submit your request.",
    ],
  },

  "Manage Card Limits": {
    overview:
      "Manage eligible card transaction limits according to the options available for your card.",
    features: [
      "ATM withdrawal limit management",
      "Online transaction controls",
      "Domestic and international usage settings",
      "Transaction security controls",
    ],
    process: [
      "Log in to your banking account.",
      "Select Card Services.",
      "Choose Manage Card Limits.",
      "Update and confirm the available limits.",
    ],
  },

  "Card PIN Generation": {
    overview:
      "Generate or reset your card PIN using the bank's supported banking channels.",
    features: [
      "PIN generation facility",
      "PIN reset option",
      "Secure verification",
      "Convenient card management",
    ],
    process: [
      "Select your debit or credit card.",
      "Choose Generate or Reset PIN.",
      "Complete the required verification.",
      "Set and confirm your new PIN.",
    ],
  },
};

function Cards() {
  const [active, setActive] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);

  const details = selectedOption
    ? cardDetails[selectedOption]
    : null;

  return (
    <div className="absolute left-1/2 top-full z-50 mt-2 w-[95vw] max-w-[1000px] -translate-x-1/2 overflow-hidden rounded-xl border border-gray-200 bg-white text-left shadow-2xl">

      <div className="grid min-h-[420px] grid-cols-1 md:grid-cols-4">

        {/* LEFT CATEGORY SECTION */}
        <div className="bg-slate-100 p-4 md:col-span-1">
          <h2 className="mb-4 text-lg font-bold text-slate-800">
            Cards
          </h2>

          {cardCategories.map((category, index) => (
            <button
              key={category.name}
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
              {category.name}
            </button>
          ))}
        </div>

        {/* RIGHT CONTENT SECTION */}
        <div className="p-5 md:col-span-3">

          {selectedOption ? (
            /* DETAILS SECTION */
            <div>
              <button
                type="button"
                onClick={() => setSelectedOption(null)}
                className="mb-4 rounded-md bg-slate-200 px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-300"
              >
                ← Back to {cardCategories[active].name}
              </button>

              <h2 className="mb-3 text-2xl font-bold text-blue-900">
                {selectedOption}
              </h2>

              <p className="mb-5 leading-7 text-gray-600">
                {details.overview}
              </p>

              <h3 className="mb-2 text-lg font-bold text-slate-800">
                Features & Benefits
              </h3>

              <ul className="mb-5 list-disc space-y-2 pl-5 text-gray-600">
                {details.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>

              <h3 className="mb-2 text-lg font-bold text-slate-800">
                How It Works
              </h3>

              <ol className="list-decimal space-y-2 pl-5 text-gray-600">
                {details.process.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ol>

              <p className="mt-5 rounded-lg bg-yellow-50 p-3 text-sm text-blue-900">
                Note: Actual card benefits, eligibility, charges and limits
                depend on the bank's applicable terms and conditions.
              </p>
            </div>
          ) : (
            /* OPTIONS SECTION */
            <div>
              <h2 className="mb-1 text-2xl font-bold text-blue-900">
                {cardCategories[active].name}
              </h2>

              <p className="mb-5 text-sm text-gray-500">
                Explore our card products and services.
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {cardCategories[active].options.map((option) => (
                  <div
                    key={option}
                    className="flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md"
                  >
                    <div>
                      

                      <h3 className="mb-4 font-bold text-slate-800">
                        {option}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedOption(option)}
                      className="w-fit rounded-md bg-blue-900 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
                    >
                      Explore Details →
                    </button>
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

export default Cards;
