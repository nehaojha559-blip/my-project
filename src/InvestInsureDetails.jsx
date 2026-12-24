
import { useNavigate, useParams } from "react-router-dom";

const details = {
  "mutual-funds": {
    title: "Mutual Funds",
    subtitle: "Invest in Your Future",

    overview:
      "Mutual Funds allow investors to invest their money in a professionally managed portfolio of stocks, bonds and other securities.",
    features: [
      "Different mutual fund categories",
      "SIP and lump sum investment options",
      "Professional fund management",
      "Diversification of investments",
      "Online investment tracking",
    ],
    benefits: [
      "Start investing with suitable amounts.",
      "Access different asset categories.",
      "Build long-term investment habits.",
      "Track your investment performance.",
    ],
    steps: [
      "Understand your financial goals.",
      "Choose a suitable mutual fund category.",
      "Complete the required KYC process.",
      "Select SIP or lump sum investment.",
      "Monitor your investment regularly.",
    ],
    note:
      "Mutual fund investments are subject to market risks. Read all scheme-related documents carefully.",
  },

  "demat-account": {
    title: "Demat Account",
    subtitle: "Manage Your Securities Digitally",
    
    overview:
      "A Demat Account allows investors to hold shares and other eligible securities in electronic form.",
    features: [
      "Electronic holding of securities",
      "Convenient portfolio access",
      "Online transaction facility",
      "Secure digital records",
      "Easy investment tracking",
    ],
    benefits: [
      "No need to maintain physical share certificates.",
      "Access your holdings digitally.",
      "Convenient securities management.",
      "Track your investment portfolio.",
    ],
    steps: [
      "Select a registered Depository Participant.",
      "Complete the account opening application.",
      "Submit required KYC documents.",
      "Complete identity verification.",
      "Access your Demat account after activation.",
    ],
    note:
      "Demat account services are subject to applicable charges and regulatory requirements.",
  },

  "government-bonds": {
    title: "Government Bonds",
    subtitle: "Explore Government Securities",
   
    overview:
      "Government Bonds are debt instruments issued by the government to raise funds. Investors may receive interest according to the bond terms.",
    features: [
      "Government-issued securities",
      "Defined maturity periods",
      "Interest payment terms",
      "Different bond options",
      "Investment information and tracking",
    ],
    benefits: [
      "Explore different government securities.",
      "Understand fixed-income investments.",
      "Plan according to investment duration.",
      "Diversify your investment portfolio.",
    ],
    steps: [
      "Understand available government securities.",
      "Review interest and maturity terms.",
      "Check eligibility and investment requirements.",
      "Complete the investment process.",
      "Track payments and maturity details.",
    ],
    note:
      "Bond prices and returns may vary. Review the terms, risks and liquidity conditions before investing.",
  },

  "investment-services": {
    title: "Investment Services",
    subtitle: "Make Informed Investment Decisions",
   
    overview:
      "Investment Services help customers explore different investment products and understand options according to their financial goals.",
    features: [
      "Investment product information",
      "Financial goal planning",
      "Portfolio tracking",
      "Investment guidance",
      "Online service access",
    ],
    benefits: [
      "Understand available investment products.",
      "Organize your financial goals.",
      "Review your investment progress.",
      "Make informed financial decisions.",
    ],
    steps: [
      "Identify your investment goals.",
      "Understand your investment preferences.",
      "Explore available investment products.",
      "Review product terms and risks.",
      "Monitor your investments regularly.",
    ],
    note:
      "Investment products have different features and risks. Returns are not guaranteed.",
  },

  "life-insurance": {
    title: "Life Insurance",
    subtitle: "Protect Your Family's Future",
   
    overview:
      "Life Insurance provides financial protection to the nominee or beneficiaries according to the policy terms in the event of the insured person's death.",
    features: [
      "Life cover options",
      "Different policy types",
      "Flexible premium options",
      "Nominee facility",
      "Policy information and support",
    ],
    benefits: [
      "Financial protection for your family.",
      "Support for long-term financial planning.",
      "Different coverage options.",
      "Peace of mind for your loved ones.",
    ],
    steps: [
      "Understand your family's financial needs.",
      "Explore available insurance plans.",
      "Compare coverage and premium details.",
      "Complete the application process.",
      "Review policy terms and keep documents safe.",
    ],
    note:
      "Coverage, exclusions and benefits depend on the selected policy. Read the policy document carefully.",
  },

  "health-insurance": {
    title: "Health Insurance",
    subtitle: "Support for Your Healthcare Needs",
    
    overview:
      "Health Insurance helps cover eligible medical expenses according to the selected policy's coverage, limits and conditions.",
    features: [
      "Hospitalization coverage options",
      "Family health plans",
      "Cashless treatment at network hospitals, subject to policy terms",
      "Pre and post hospitalization benefits, where covered",
      "Policy renewal facility",
    ],
    benefits: [
      "Financial support during eligible medical treatment.",
      "Different coverage options.",
      "Protection against certain healthcare expenses.",
      "Access to policy support services.",
    ],
    steps: [
      "Understand your healthcare requirements.",
      "Compare available health plans.",
      "Check coverage, exclusions and waiting periods.",
      "Complete the application and verification.",
      "Keep your policy details accessible.",
    ],
    note:
      "Coverage depends on policy terms, exclusions, waiting periods and insurer approval.",
  },

  "motor-insurance": {
    title: "Motor Insurance",
    subtitle: "Protection for Your Vehicle",
    
    overview:
      "Motor Insurance provides financial protection against specified vehicle-related risks as covered under the selected policy.",
    features: [
      "Third-party insurance options",
      "Comprehensive insurance options",
      "Own-damage cover, where applicable",
      "Policy renewal support",
      "Claim assistance information",
    ],
    benefits: [
      "Financial protection against covered risks.",
      "Options for different vehicles.",
      "Support during the claim process.",
      "Helps meet applicable legal requirements.",
    ],
    steps: [
      "Select your vehicle category.",
      "Compare available insurance policies.",
      "Review coverage and exclusions.",
      "Provide the required vehicle details.",
      "Complete payment and receive policy documents.",
    ],
    note:
      "Coverage and claim settlement depend on policy conditions and applicable regulations.",
  },

  "travel-insurance": {
    title: "Travel Insurance",
    subtitle: "Travel with Greater Confidence",
    
    overview:
      "Travel Insurance offers selected financial protection during domestic or international travel according to the policy terms.",
    features: [
      "Medical emergency coverage options",
      "Trip cancellation cover, where available",
      "Baggage loss or delay cover, where available",
      "Travel assistance services",
      "Different travel plan options",
    ],
    benefits: [
      "Support during eligible travel emergencies.",
      "Coverage options for different destinations.",
      "Assistance during unexpected travel situations.",
      "Travel protection according to policy terms.",
    ],
    steps: [
      "Select your travel destination.",
      "Choose your travel dates.",
      "Compare available travel insurance plans.",
      "Review coverage and exclusions.",
      "Complete the purchase and keep policy details.",
    ],
    note:
      "Benefits, exclusions and eligibility depend on the selected travel insurance policy.",
  },

  "retirement-planning": {
    title: "Retirement Planning",
    subtitle: "Plan Today for a Secure Tomorrow",
   
    overview:
      "Retirement Planning helps you prepare financially for life after retirement by creating a structured savings and investment strategy.",
    features: [
      "Retirement savings planning",
      "Long-term financial goal setting",
      "Pension planning information",
      "Retirement income planning",
      "Future expense estimation",
    ],
    benefits: [
      "Build a retirement savings habit.",
      "Prepare for future living expenses.",
      "Work towards financial independence.",
      "Plan for unexpected expenses.",
    ],
    steps: [
      "Identify your retirement goals.",
      "Estimate your future expenses.",
      "Decide your savings target.",
      "Explore suitable financial products.",
      "Review your retirement plan regularly.",
    ],
    note:
      "Start planning early. Investment returns are not guaranteed and depend on the products selected.",
  },

  "tax-planning": {
    title: "Tax Planning",
    subtitle: "Make Smarter Tax Decisions",
    
    overview:
      "Tax Planning helps you understand your tax responsibilities and explore eligible tax-saving opportunities under applicable tax laws.",
    features: [
      "Tax-saving investment information",
      "Understanding eligible deductions",
      "Tax-efficient financial planning",
      "Income and tax management",
      "Annual tax planning",
    ],
    benefits: [
      "Improve financial planning.",
      "Understand available tax benefits.",
      "Organize financial documents.",
      "Make informed tax-related decisions.",
    ],
    steps: [
      "Review your annual income.",
      "Understand applicable tax rules.",
      "Check eligible deductions and exemptions.",
      "Explore suitable tax-saving options.",
      "Review your tax plan every financial year.",
    ],
    note:
      "Tax benefits depend on applicable laws, tax regime and individual eligibility.",
  },

  "wealth-management": {
    title: "Wealth Management",
    subtitle: "Grow and Manage Your Wealth",
    
    overview:
      "Wealth Management focuses on organizing, growing and protecting financial assets through a structured financial strategy.",
    features: [
      "Financial goal planning",
      "Asset allocation guidance",
      "Portfolio management guidance",
      "Long-term wealth strategies",
      "Risk assessment",
    ],
    benefits: [
      "Create a structured financial plan.",
      "Manage financial goals effectively.",
      "Understand investment risks.",
      "Review financial progress.",
    ],
    steps: [
      "Understand your financial goals.",
      "Review your current financial position.",
      "Assess your investment preferences.",
      "Create a suitable wealth strategy.",
      "Monitor and review your portfolio.",
    ],
    note:
      "Market-linked investments involve risk. Returns are not guaranteed.",
  },

  "investment-planning": {
    title: "Investment Planning",
    subtitle: "Invest According to Your Goals",
  
    overview:
      "Investment Planning helps you select investment options according to your financial goals, investment period and risk tolerance.",
    features: [
      "Investment goal setting",
      "Mutual fund planning",
      "Risk assessment",
      "Long-term investment strategies",
      "Portfolio review guidance",
    ],
    benefits: [
      "Set clear investment goals.",
      "Understand different investment options.",
      "Make informed financial decisions.",
      "Plan for short-term and long-term needs.",
    ],
    steps: [
      "Identify your financial goals.",
      "Decide your investment time period.",
      "Understand your risk tolerance.",
      "Explore suitable investment options.",
      "Review your investments periodically.",
    ],
    note:
      "All investments involve some level of risk. Read relevant product documents before investing.",
  },
};

function InvestInsureDetails() {
  const { serviceId } = useParams();
  const navigate = useNavigate();

  const service = details[serviceId];

  if (!service) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-6">
        <h1 className="text-3xl font-bold text-red-600">
          Service Not Found
        </h1>

        <button
          onClick={() => navigate(-1)}
          className="mt-5 rounded-lg bg-blue-700 px-6 py-3 text-white"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10 md:px-10">

      <button
        onClick={() => navigate(-1)}
        className="mb-6 rounded-lg bg-blue-700 px-5 py-2 font-semibold text-white hover:bg-blue-800"
      >
        ← Back
      </button>

      <div className="mx-auto max-w-6xl overflow-hidden rounded-2xl bg-white shadow-lg">

        {/* INTRODUCTION */}
        <div className="grid md:grid-cols-2">

          <div className="flex flex-col justify-center p-8 md:p-10">

            <p className="font-semibold uppercase tracking-wider text-blue-700">
              NOVA BANK
            </p>

            <h1 className="mt-3 text-3xl font-bold text-blue-950 md:text-4xl">
              {service.title}
            </h1>

            <h2 className="mt-3 text-xl font-semibold text-gray-600">
              {service.subtitle}
            </h2>

            <p className="mt-5 leading-7 text-gray-600">
              {service.overview}
            </p>

          </div>

          <img
            src={service.image}
            alt={service.title}
            className="h-64 w-full object-cover md:h-full"
          />

        </div>

        {/* FEATURES */}
        <section className="border-t p-8 md:p-10">

          <h2 className="mb-5 text-2xl font-bold text-blue-950">
            Features & Services
          </h2>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

            {service.features.map((feature, index) => (
              <div
                key={index}
                className="rounded-xl border border-blue-100 bg-blue-50 p-4"
              >
                <span className="font-semibold text-blue-800">
                  ✓ {feature}
                </span>
              </div>
            ))}

          </div>
        </section>

        {/* BENEFITS */}
        <section className="bg-gray-50 p-8 md:p-10">

          <h2 className="mb-5 text-2xl font-bold text-blue-950">
            Benefits
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">

            {service.benefits.map((benefit, index) => (
              <div
                key={index}
                className="rounded-lg bg-white p-4 shadow-sm"
              >
                <p className="text-gray-700">
                  <span className="mr-2 font-bold text-green-600">✓</span>
                  {benefit}
                </p>
              </div>
            ))}

          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="p-8 md:p-10">

          <h2 className="mb-6 text-2xl font-bold text-blue-950">
            How It Works
          </h2>

          <div className="space-y-4">

            {service.steps.map((step, index) => (
              <div key={index} className="flex items-start gap-4">

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-700 font-bold text-white">
                  {index + 1}
                </div>

                <p className="pt-1 text-gray-700">{step}</p>

              </div>
            ))}

          </div>
        </section>

        {/* IMPORTANT INFORMATION */}
        <section className="border-t bg-blue-50 p-8 md:p-10">

          <h2 className="mb-3 text-xl font-bold text-blue-950">
            Important Information
          </h2>

          <p className="leading-7 text-gray-700">
            {service.note}
          </p>

        </section>

        {/* CONTACT BUTTON */}
        <div className="p-8 text-center">

          <button
            onClick={() => navigate("/contact")}
            className="rounded-lg bg-blue-700 px-8 py-3 font-semibold text-white shadow-md hover:bg-blue-800"
          >
            Contact Us
          </button>

        </div>

      </div>
    </div>
  );
}

export default InvestInsureDetails;
