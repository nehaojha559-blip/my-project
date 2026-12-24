
import { useState } from "react";

const loanItems = [
  {
    name: "Personal Loan",
    options: [
      "Instant Personal Loan",
      "Pre Approved Personal Loan",
      "Personal Loan Eligibility",
      "Personal Loan Interest Rates",
    ],
  },
  {
    name: "Home Loan",
    options: [
      "Home Purchase Loan",
      "Home Construction Loan",
      "Home Renovation Loan",
      "Home Loan Balance Transfer",
    ],
  },
  {
    name: "Car Loan",
    options: [
      "New Car Loan",
      "Used Car Loan",
      "Car Loan Interest Rates",
      "Car Loan Eligibility",
    ],
  },
  {
    name: "Education Loan",
    options: [
      "Domestic Education Loan",
      "Study Abroad Loan",
      "Education Loan Eligibility",
      "Education Loan Repayment",
    ],
  },
  {
    name: "Business Loan",
    options: [
      "Small Business Loan",
      "Startup Business Loan",
      "Working Capital Loan",
      "Business Loan Eligibility",
    ],
  },
  {
    name: "Gold Loan",
    options: [
      "Apply for Gold Loan",
      "Gold Loan Interest Rates",
      "Gold Loan Eligibility",
      "Gold Loan Repayment",
    ],
  },
];

const loanDetails = {
  "Instant Personal Loan": {
    desc: "An unsecured personal loan for eligible customers who need funds for personal expenses such as medical needs, travel, education or emergencies.",
    features: [
      "No collateral generally required",
      "Online application facility",
      "Quick credit assessment",
      "Loan amount based on income and credit profile",
      "Fixed EMI repayment options",
      "Direct disbursement to bank account after approval",
    ],
    eligibility: [
      "Salaried or self-employed applicant",
      "Regular and verifiable income",
      "Acceptable credit history",
      "Age and employment criteria as per bank policy",
    ],
    documents: [
      "PAN card",
      "Aadhaar or other valid identity proof",
      "Address proof",
      "Recent salary slips or income proof",
      "Recent bank statements",
    ],
  },

  "Pre Approved Personal Loan": {
    desc: "A personal loan offer made to selected existing bank customers based on their account relationship and internal credit assessment.",
    features: [
      "Offer visible through eligible banking channels",
      "Reduced documentation in some cases",
      "Digital application process",
      "Loan amount and tenure based on pre-approved offer",
      "EMI repayment facility",
      "Final approval subject to bank verification",
    ],
    eligibility: [
      "Selected existing bank customers",
      "Satisfactory account conduct",
      "Credit profile meeting bank criteria",
      "Final eligibility as per bank assessment",
    ],
    documents: [
      "PAN card",
      "Identity and address proof",
      "Income proof if requested",
      "Bank account details",
    ],
  },

  "Personal Loan Eligibility": {
    desc: "Check whether your income, employment, age and credit profile meet the bank's personal loan requirements.",
    features: [
      "Income assessment",
      "Employment verification",
      "Credit score review",
      "Existing EMI and debt assessment",
      "Loan amount estimation",
      "Eligibility check before application",
    ],
    eligibility: [
      "Minimum age as specified by the bank",
      "Stable income source",
      "Required employment or business history",
      "Acceptable repayment capacity",
    ],
    documents: [
      "PAN card",
      "Identity and address proof",
      "Salary slips or income documents",
      "Bank statements",
      "Employment or business details",
    ],
  },

  "Personal Loan Interest Rates": {
    desc: "Understand the interest rate, processing fee and repayment cost applicable to a personal loan.",
    features: [
      "Interest rate based on applicant risk profile",
      "Fixed or floating terms as offered",
      "Processing fee and applicable taxes",
      "EMI and total repayment calculation",
      "Loan tenure comparison",
      "Foreclosure and prepayment terms",
    ],
    eligibility: [
      "Rate depends on credit profile",
      "Income and repayment capacity are considered",
      "Loan amount and tenure affect EMI",
    ],
    documents: [
      "PAN card",
      "Income proof",
      "Bank statements",
      "Existing loan details if applicable",
    ],
  },

  "Home Purchase Loan": {
    desc: "A housing loan to finance the purchase of a new or resale residential property.",
    features: [
      "Loan for eligible residential property",
      "Repayment through monthly EMIs",
      "Multiple tenure options",
      "Part-payment options subject to loan terms",
      "Property valuation and legal verification",
      "Disbursement as per purchase agreement",
    ],
    eligibility: [
      "Salaried or self-employed applicant",
      "Stable income and repayment capacity",
      "Acceptable credit history",
      "Property meeting bank requirements",
    ],
    documents: [
      "PAN and identity proof",
      "Address proof",
      "Salary slips or income tax returns",
      "Bank statements",
      "Property agreement and title documents",
    ],
  },

  "Home Construction Loan": {
    desc: "A housing loan for constructing a residential house on a plot owned by the applicant, subject to bank conditions.",
    features: [
      "Finance for approved house construction",
      "Disbursement in construction stages",
      "Approved building plan verification",
      "Property and land document checks",
      "EMI repayment as per loan terms",
      "Construction progress monitoring where required",
    ],
    eligibility: [
      "Applicant must meet income criteria",
      "Valid ownership or eligible rights over plot",
      "Approved construction plan",
      "Satisfactory credit profile",
    ],
    documents: [
      "PAN and identity proof",
      "Income proof and bank statements",
      "Land ownership documents",
      "Approved building plan",
      "Construction cost estimate",
    ],
  },

  "Home Renovation Loan": {
    desc: "Finance for eligible home improvement work such as repairs, painting, flooring, plumbing and structural upgrades.",
    features: [
      "Finance for approved renovation expenses",
      "EMI-based repayment",
      "Tenure as per bank policy",
      "Property ownership verification",
      "Work estimate and quotation assessment",
      "Part-payment options subject to terms",
    ],
    eligibility: [
      "Eligible property owner or applicant",
      "Sufficient repayment capacity",
      "Acceptable credit history",
      "Renovation work meeting bank conditions",
    ],
    documents: [
      "Identity and address proof",
      "Income proof",
      "Property ownership documents",
      "Renovation estimate or contractor quotation",
      "Bank statements",
    ],
  },

  "Home Loan Balance Transfer": {
    desc: "Transfer an eligible existing home loan from another lender to a new bank, subject to approval and financial assessment.",
    features: [
      "Transfer of outstanding home loan balance",
      "New interest rate and tenure assessment",
      "Existing repayment history review",
      "Property document verification",
      "EMI comparison",
      "Additional loan facility may be offered separately, subject to approval",
    ],
    eligibility: [
      "Existing home loan with another lender",
      "Satisfactory repayment track record",
      "Acceptable property documents",
      "Income and credit assessment",
    ],
    documents: [
      "Existing loan sanction letter",
      "Latest loan statement",
      "Repayment track record",
      "Property documents",
      "Income proof and bank statements",
    ],
  },

  "New Car Loan": {
    desc: "Finance the purchase of a new passenger vehicle through a loan with repayment in monthly instalments.",
    features: [
      "Finance for eligible new cars",
      "Loan tenure options",
      "Fixed EMI repayment schedule",
      "Dealer payment or disbursement as per bank process",
      "Vehicle insurance and registration requirements",
      "Vehicle hypothecation as applicable",
    ],
    eligibility: [
      "Salaried or self-employed applicant",
      "Stable income",
      "Acceptable credit profile",
      "Vehicle and dealer meeting bank requirements",
    ],
    documents: [
      "PAN and identity proof",
      "Address proof",
      "Income proof",
      "Bank statements",
      "Vehicle quotation or proforma invoice",
    ],
  },

  "Used Car Loan": {
    desc: "Finance the purchase of an eligible pre-owned car after vehicle valuation and applicant assessment.",
    features: [
      "Finance for eligible used vehicles",
      "Vehicle valuation and inspection",
      "Loan tenure based on vehicle age",
      "EMI-based repayment",
      "Ownership transfer requirements",
      "Hypothecation as applicable",
    ],
    eligibility: [
      "Applicant meeting income criteria",
      "Acceptable credit history",
      "Vehicle meeting age and valuation conditions",
      "Valid vehicle ownership records",
    ],
    documents: [
      "Identity and address proof",
      "Income proof",
      "Bank statements",
      "Vehicle registration certificate",
      "Seller and vehicle documents",
    ],
  },

  "Car Loan Interest Rates": {
    desc: "Review the interest rate, processing charges and total repayment cost for a new or used car loan.",
    features: [
      "Rate based on vehicle and applicant profile",
      "New and used car loan rate differences",
      "EMI calculation",
      "Loan tenure comparison",
      "Processing fee information",
      "Prepayment and foreclosure terms",
    ],
    eligibility: [
      "Applicant must meet loan eligibility",
      "Income and credit profile are considered",
      "Vehicle type and age may affect terms",
    ],
    documents: [
      "PAN and identity proof",
      "Income documents",
      "Bank statements",
      "Vehicle quotation or registration details",
    ],
  },

  "Car Loan Eligibility": {
    desc: "Check your eligibility for vehicle finance based on income, employment, credit profile and vehicle details.",
    features: [
      "Income and employment assessment",
      "Credit history review",
      "Existing EMI assessment",
      "Vehicle value assessment",
      "Estimated loan amount",
      "Repayment capacity check",
    ],
    eligibility: [
      "Salaried or self-employed applicant",
      "Stable income source",
      "Acceptable credit history",
      "Vehicle meeting lender conditions",
    ],
    documents: [
      "PAN card",
      "Identity and address proof",
      "Income proof",
      "Bank statements",
      "Vehicle quotation",
    ],
  },

  "Domestic Education Loan": {
    desc: "Financial assistance for eligible higher education courses at recognized institutions in India.",
    features: [
      "Tuition fee financing",
      "Eligible hostel and academic expenses",
      "Course-related expense coverage as per policy",
      "Moratorium period as per scheme",
      "Repayment after applicable study period",
      "Co-applicant or collateral requirements as applicable",
    ],
    eligibility: [
      "Admission to an eligible recognized institution",
      "Course meeting bank conditions",
      "Student and co-applicant meeting credit criteria",
    ],
    documents: [
      "Admission letter",
      "Fee structure",
      "Student identity proof",
      "Co-applicant KYC",
      "Income proof of co-applicant",
      "Academic records",
    ],
  },

  "Study Abroad Loan": {
    desc: "Financial assistance for eligible students pursuing higher education at approved institutions outside India.",
    features: [
      "Tuition fee financing",
      "Eligible travel and living expenses",
      "Course-related expenses as permitted",
      "Moratorium as per scheme",
      "Currency and disbursement conditions",
      "Collateral requirements depending on loan amount and policy",
    ],
    eligibility: [
      "Admission to an eligible foreign institution",
      "Eligible course and country",
      "Student and co-applicant credit assessment",
    ],
    documents: [
      "University admission letter",
      "Fee and expense details",
      "Passport and visa documents where available",
      "Academic records",
      "Co-applicant income proof",
      "KYC documents",
    ],
  },

  "Education Loan Eligibility": {
    desc: "Check the student's course, institution, academic record and co-applicant details against education loan requirements.",
    features: [
      "Course and institution assessment",
      "Academic record review",
      "Co-applicant income assessment",
      "Loan amount estimation",
      "Collateral requirement assessment",
      "Repayment and moratorium information",
    ],
    eligibility: [
      "Admission to an eligible course",
      "Recognized institution",
      "Satisfactory academic record",
      "Co-applicant meeting bank requirements",
    ],
    documents: [
      "Admission proof",
      "Academic mark sheets",
      "Course fee structure",
      "Student and co-applicant KYC",
      "Co-applicant income documents",
    ],
  },

  "Education Loan Repayment": {
    desc: "Understand EMI repayment, moratorium, interest servicing and repayment options for an education loan.",
    features: [
      "Moratorium period as per sanction terms",
      "Interest servicing during study period where applicable",
      "EMI schedule after repayment commencement",
      "Online loan account tracking",
      "Part-payment options subject to terms",
      "Repayment through approved bank channels",
    ],
    eligibility: [
      "Existing education loan borrower",
      "Repayment as per sanction letter",
      "Repayment schedule depends on loan terms",
    ],
    documents: [
      "Loan account number",
      "Sanction letter",
      "Latest loan statement",
      "Repayment schedule",
    ],
  },

  "Small Business Loan": {
    desc: "Finance for eligible small businesses to support expansion, equipment purchases and business operations.",
    features: [
      "Business expansion finance",
      "Equipment and machinery funding",
      "Working capital support through suitable products",
      "EMI-based repayment where applicable",
      "Secured or unsecured options as offered",
      "Credit assessment based on business performance",
    ],
    eligibility: [
      "Eligible business or enterprise",
      "Business vintage as per lender policy",
      "Satisfactory financial and credit profile",
      "Repayment capacity",
    ],
    documents: [
      "Business registration proof",
      "PAN and KYC documents",
      "Bank statements",
      "GST returns where applicable",
      "Income tax returns and financial statements",
    ],
  },

  "Startup Business Loan": {
    desc: "Business finance for eligible startups to support operations, equipment, expansion and other approved business needs.",
    features: [
      "Finance for approved business purposes",
      "Business plan assessment",
      "Cash flow and revenue review",
      "Secured or unsecured options as offered",
      "Repayment schedule based on sanction",
      "Government-backed schemes where eligible",
    ],
    eligibility: [
      "Eligible registered business",
      "Viable business model",
      "Promoter and business credit assessment",
      "Financial documents as required",
    ],
    documents: [
      "Business incorporation or registration proof",
      "PAN and KYC documents",
      "Business plan and projections",
      "Bank statements",
      "Financial statements and GST records where applicable",
    ],
  },

  "Working Capital Loan": {
    desc: "Finance to manage short-term business operating needs such as inventory, receivables and regular expenses.",
    features: [
      "Cash credit or overdraft options where offered",
      "Working capital assessment",
      "Drawing power based on eligible assets",
      "Interest on utilized amount for certain facilities",
      "Stock and receivable statement requirements",
      "Periodic review by the bank",
    ],
    eligibility: [
      "Operating business",
      "Demonstrated working capital requirement",
      "Satisfactory financial records",
      "Credit assessment and security as applicable",
    ],
    documents: [
      "Business KYC and registration",
      "Financial statements",
      "GST returns where applicable",
      "Stock and debtor statements",
      "Bank statements and tax returns",
    ],
  },

  "Business Loan Eligibility": {
    desc: "Check business turnover, profitability, credit history and financial records to understand business loan eligibility.",
    features: [
      "Business vintage assessment",
      "Turnover and profitability review",
      "Credit history evaluation",
      "Existing loan obligation check",
      "Repayment capacity assessment",
      "Security requirement review",
    ],
    eligibility: [
      "Eligible business constitution",
      "Required business operating history",
      "Satisfactory credit profile",
      "Documented business income",
    ],
    documents: [
      "Business registration documents",
      "PAN and KYC",
      "Bank statements",
      "GST returns where applicable",
      "Income tax returns",
      "Financial statements",
    ],
  },

  "Apply for Gold Loan": {
    desc: "A secured loan against eligible gold jewellery pledged with the bank after purity and valuation checks.",
    features: [
      "Loan against eligible gold jewellery",
      "Gold purity and weight assessment",
      "Loan amount based on eligible gold value and applicable LTV limits",
      "Different repayment options as offered",
      "Secure custody of pledged gold",
      "Release of gold after full repayment and dues clearance",
    ],
    eligibility: [
      "Applicant meeting bank KYC requirements",
      "Ownership or authority to pledge eligible gold",
      "Gold meeting purity and valuation criteria",
    ],
    documents: [
      "PAN or Form 60 as applicable",
      "Identity proof",
      "Address proof",
      "Photograph",
      "Other documents requested by the bank",
    ],
  },

  "Gold Loan Interest Rates": {
    desc: "Understand the interest rate, valuation process and charges applicable to a loan secured against gold.",
    features: [
      "Interest rate based on loan scheme",
      "Loan amount linked to gold valuation",
      "Applicable loan-to-value limits",
      "Processing and valuation charges",
      "Repayment and overdue terms",
      "Interest calculation as per sanction conditions",
    ],
    eligibility: [
      "Eligible applicant pledging accepted gold",
      "Loan amount within applicable LTV limits",
      "KYC and valuation verification",
    ],
    documents: [
      "Identity and address proof",
      "PAN or Form 60 as applicable",
      "Photograph",
      "Gold jewellery for valuation",
    ],
  },

  "Gold Loan Eligibility": {
    desc: "Check eligibility for a gold loan based on applicant KYC, gold purity, net weight and bank valuation.",
    features: [
      "Gold purity assessment",
      "Net weight verification",
      "Eligible loan amount calculation",
      "LTV limit assessment",
      "KYC verification",
      "Repayment capacity and scheme conditions",
    ],
    eligibility: [
      "Applicant meeting KYC requirements",
      "Eligible gold jewellery",
      "Gold valuation meeting bank criteria",
      "Loan within applicable regulatory limits",
    ],
    documents: [
      "PAN or Form 60 as applicable",
      "Identity proof",
      "Address proof",
      "Photograph",
      "Gold jewellery for valuation",
    ],
  },

  "Gold Loan Repayment": {
    desc: "Review repayment options and closure requirements for a loan secured against pledged gold.",
    features: [
      "EMI or other permitted repayment structures",
      "Interest payment options as per scheme",
      "Online or branch repayment channels",
      "Loan outstanding tracking",
      "Closure after payment of all dues",
      "Release of pledged gold after loan closure",
    ],
    eligibility: [
      "Existing gold loan borrower",
      "Repayment according to the sanction terms",
      "Gold release after full settlement of dues",
    ],
    documents: [
      "Gold loan account details",
      "Identity proof",
      "Repayment receipt or account statement",
      "Loan closure documents as requested",
    ],
  },
};

export default function Loan() {
  const [active, setActive] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);

  const selectedDetails = selectedOption
    ? loanDetails[selectedOption]
    : null;

  return (
    <div className="absolute left-1/2 top-full z-50 mt-2 w-[95vw] max-w-[950px] -translate-x-1/2 overflow-hidden rounded-xl border border-gray-200 bg-white text-left shadow-2xl">

      <div className="grid grid-cols-1 md:grid-cols-[260px_minmax(0,1fr)]">

        {/* Left Categories */}
        <div className="min-w-0 bg-blue-50 p-4 md:p-5">
          <h3 className="mb-4 px-2 text-sm font-bold uppercase tracking-wide text-blue-950">
            Loans &amp; Services
          </h3>

          {loanItems.map((item, index) => (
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

        {/* Right Content */}
        <div className="min-w-0 p-5 md:p-6">

          {selectedDetails ? (
            <div>
              <button
                type="button"
                onClick={() => setSelectedOption(null)}
                className="mb-5 text-sm font-semibold text-blue-700 hover:text-blue-900"
              >
                ← Back to {loanItems[active].name}
              </button>

              <h2 className="mb-3 text-2xl font-bold text-blue-950">
                {selectedOption}
              </h2>

              <p className="mb-6 text-sm leading-7 text-slate-600">
                {selectedDetails.desc}
              </p>

              <h3 className="mb-3 text-lg font-bold text-blue-950">
                Key Features &amp; Benefits
              </h3>

              <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {selectedDetails.features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-2 rounded-lg border border-blue-100 bg-blue-50 p-3 text-sm text-slate-700"
                  >
                    <span className="font-bold text-blue-700">✓</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <h3 className="mb-3 text-lg font-bold text-blue-950">
                Eligibility
              </h3>

              <ul className="mb-6 list-disc space-y-2 pl-5 text-sm text-slate-600">
                {selectedDetails.eligibility.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>

              <h3 className="mb-3 text-lg font-bold text-blue-950">
                Required Documents
              </h3>

              <ul className="list-disc space-y-2 pl-5 text-sm text-slate-600">
                {selectedDetails.documents.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>

              <p className="mt-6 rounded-lg bg-slate-50 p-3 text-xs leading-5 text-slate-500">
                All loans are subject to bank verification, credit assessment,
                applicable charges and final approval. Actual terms may vary
                by loan scheme and applicant profile.
              </p>
            </div>
          ) : (
            <>
              <h2 className="mb-5 text-2xl font-bold text-blue-950">
                {loanItems[active].name}
              </h2>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {loanItems[active].options.map((option) => (
                  <div
                    key={option}
                    className="flex min-h-24 flex-col justify-center rounded-xl border border-blue-100 bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-400 hover:bg-blue-50 hover:shadow-lg"
                  >
                    <h3 className="font-semibold text-slate-800">
                      {option}
                    </h3>

                    <button
                      type="button"
                      onClick={() => setSelectedOption(option)}
                      className="mt-3 w-fit text-sm font-semibold text-blue-700 hover:text-blue-900"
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
