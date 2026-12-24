
import { useParams, Link } from "react-router-dom";

function ServiceDetails() {

    const { serviceId } = useParams();

    const details = {

        "saving-account": {
            title: "Savings Account",
            subtitle: "Save Today. Secure Your Tomorrow.",
            description:
                "Nova Bank Savings Account is designed to help individuals manage their money, build savings and enjoy convenient banking services.",

            features: [
                "Easy account opening process",
                "Interest on eligible savings balance",
                "Free or optional mobile banking facilities as per account variant",
                "Internet banking and online transactions",
                "Debit card facility",
                "SMS and transaction alerts",
                "Access to ATM and branch banking"
            ],

            types: [
                "Regular Savings Account",
                "Salary Savings Account",
                "Student Savings Account",
                "Senior Citizen Savings Account",
                "Zero Balance Savings Account"
            ],

            eligibility: [
                "Individuals above 18 years can open an account independently",
                "Minors can open accounts through a parent or legal guardian",
                "Valid KYC documents are required"
            ],

            documents: [
                "PAN Card or Form 60, as applicable",
                "Aadhaar Card or other accepted identity proof",
                "Address proof",
                "Recent passport-size photograph"
            ],

            note: "Minimum balance requirements, interest rates and account charges depend on the selected account variant."
        },

        "fund-transfer": {
            title: "Fund Transfer Services",
            subtitle: "Fast, Easy and Secure Money Transfers.",
            description:
                "Nova Bank provides digital fund transfer facilities that allow customers to transfer money between bank accounts conveniently.",

            features: [
                "Secure online money transfers",
                "24/7 availability for supported digital services",
                "Instant payment confirmation where supported",
                "Transaction history and payment records",
                "Beneficiary management",
                "Secure authentication for transactions"
            ],

            types: [
                "NEFT – National Electronic Funds Transfer",
                "RTGS – Real Time Gross Settlement",
                "IMPS – Immediate Payment Service",
                "UPI – Unified Payments Interface"
            ],

            eligibility: [
                "An active bank account",
                "Access to internet or mobile banking for online transfers",
                "Registered mobile number for applicable authentication"
            ],

            documents: [
                "Active bank account details",
                "Beneficiary account number",
                "Beneficiary IFSC code, where required",
                "Registered mobile number"
            ],

            note: "Transfer limits, processing rules and applicable charges depend on the payment method and bank policy."
        },

        "debit-cards": {
            title: "Debit Card Services",
            subtitle: "Your Money. Your Card. Your Convenience.",
            description:
                "Nova Bank Debit Cards allow customers to access their linked bank accounts and make payments at ATMs, stores and supported online platforms.",

            features: [
                "Cash withdrawal at supported ATMs",
                "Online shopping and bill payments",
                "POS machine payments",
                "Contactless payment facility on eligible cards",
                "PIN-based transaction security",
                "Card blocking and reporting facilities",
                "Transaction notifications"
            ],

            types: [
                "Classic Debit Card",
                "Platinum Debit Card",
                "Premium Debit Card",
                "International Debit Card"
            ],

            eligibility: [
                "Must hold an eligible Nova Bank account",
                "Valid KYC details",
                "Card issuance is subject to bank policy"
            ],

            documents: [
                "Active bank account",
                "Valid identity proof",
                "Registered mobile number"
            ],

            note: "Annual fees, ATM withdrawal limits, international usage and card benefits vary according to card type."
        },

        "credit-cards": {
            title: "Credit Card Services",
            subtitle: "More Rewards. More Convenience.",
            description:
                "Nova Bank Credit Cards provide customers with a convenient way to make purchases and repay their outstanding balance according to the billing cycle.",

            features: [
                "Reward points on eligible purchases",
                "Cashback offers on selected transactions",
                "Flexible payment options",
                "Online and offline shopping",
                "Monthly billing statements",
                "EMI conversion on eligible purchases",
                "Secure online card transactions"
            ],

            types: [
                "Classic Credit Card",
                "Platinum Credit Card",
                "Travel Credit Card",
                "Shopping and Rewards Credit Card"
            ],

            eligibility: [
                "Applicant must meet the minimum age criteria",
                "Regular income or an eligible repayment source",
                "Acceptable credit history",
                "Credit assessment by the bank"
            ],

            documents: [
                "PAN Card",
                "Identity and address proof",
                "Recent salary slips or income proof",
                "Bank statements, if required",
                "Recent photograph"
            ],

            note: "Credit limit, joining fees, annual charges, interest rates and rewards depend on the selected card and bank approval."
        },

        "loans": {
            title: "Loan Services",
            subtitle: "Helping You Achieve Your Financial Goals.",
            description:
                "Nova Bank offers different loan solutions to help customers manage personal needs, purchase homes and support higher education.",

            features: [
                "Multiple loan categories",
                "Flexible repayment options",
                "Convenient application process",
                "Loan repayment through EMIs",
                "Application status tracking",
                "Dedicated customer support"
            ],

            types: [
                "Personal Loan – For personal financial requirements",
                "Home Loan – For purchasing or constructing a house",
                "Education Loan – For eligible higher education expenses",
                "Vehicle Loan – For purchasing eligible vehicles"
            ],

            eligibility: [
                "Applicant must meet the applicable age criteria",
                "Regular income or eligible financial support",
                "Suitable credit history, where applicable",
                "Repayment capacity assessment",
                "Additional conditions may apply depending on loan type"
            ],

            documents: [
                "PAN Card",
                "Aadhaar Card or accepted identity proof",
                "Address proof",
                "Salary slips or income proof",
                "Recent bank statements",
                "Property or education documents, depending on loan type"
            ],

            note: "Loan approval, interest rates, processing fees, tenure and EMI depend on the applicant's eligibility and bank policy."
        }
    };

    const service = details[serviceId];

    if (!service) {
        return (
            <div className="text-center mt-20 text-3xl">
                Service Not Found
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-6">

            <div className="max-w-5xl mx-auto">

                {/* Heading Section */}

                <div className="text-center mb-12">

                    <h1 className="text-4xl font-bold text-blue-950 mb-4">
                        {service.title}
                    </h1>

                    <h2 className="text-xl font-semibold text-blue-750 mb-4">
                        {service.subtitle}
                    </h2>

                    <p className="text-gray-600 max-w-3xl mx-auto leading-7">
                        {service.description}
                    </p>

                </div>

                {/* Features */}

                <div className="bg-white p-8 rounded-2xl shadow-md mb-7">

                    <h2 className="text-2xl font-bold text-blue-950 mb-6">
                        Key Features & Benefits
                    </h2>

                    <ul className="grid md:grid-cols-2 gap-4">

                        {service.features.map((item, index) => (
                            <li key={index} className="flex gap-3 text-gray-700">
                                <span className="text-green-600 font-bold">✓</span>
                                {item}
                            </li>
                        ))}

                    </ul>

                </div>

                {/* Types */}

                <div className="bg-white p-8 rounded-2xl shadow-md mb-7">

                    <h2 className="text-2xl font-bold text-blue-950 mb-6">
                        Available Services / Types
                    </h2>

                    <div className="grid sm:grid-cols-2 gap-4">

                        {service.types.map((item, index) => (
                            <div key={index}
                                className="bg-blue-50 p-4 rounded-lg border border-blue-100 text-blue-950 font-medium">
                                {item}
                            </div>
                        ))}

                    </div>

                </div>

                {/* Eligibility */}

                <div className="bg-white p-8 rounded-2xl shadow-md mb-7">

                    <h2 className="text-2xl font-bold text-blue-950 mb-6">
                        Eligibility Criteria
                    </h2>

                    <ul className="list-disc pl-6 space-y-3 text-gray-700">

                        {service.eligibility.map((item, index) => (
                            <li key={index}>{item}</li>
                        ))}

                    </ul>

                </div>

                {/* Documents */}

                <div className="bg-white p-8 rounded-2xl shadow-md mb-7">

                    <h2 className="text-2xl font-bold text-blue-950 mb-6">
                        Required Documents
                    </h2>

                    <ul className="list-disc pl-6 space-y-3 text-gray-700">

                        {service.documents.map((item, index) => (
                            <li key={index}>{item}</li>
                        ))}

                    </ul>

                </div>

                {/* Important Information */}

                <div className="bg-blue-50 border-l-4 border-blue-800 p-5 rounded-lg mb-8">

                    <h3 className="font-bold text-blue-950 mb-2">
                        Important Information
                    </h3>

                    <p className="text-gray-700 leading-7">
                        {service.note}
                    </p>

                </div>

                {/* Buttons */}

                <div className="flex flex-wrap justify-center gap-4">

                    <Link
                        to={`/apply/${serviceId}`}
                        className="no-underline bg-blue-900 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                    >
                        Apply Now →
                    </Link>

                    <Link
                        to="/services"
                        className="no-underline border border-blue-900 text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
                    >
                        ← Back to Services
                    </Link>

                </div>

            </div>

        </div>
    );
}

export default ServiceDetails;
