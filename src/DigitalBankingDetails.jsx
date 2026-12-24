
import { useParams, useNavigate } from "react-router-dom";

function DigitalBankingDetails() {

    const { serviceId } = useParams();
    const navigate = useNavigate();

    const bankingDetails = {

        "internet-banking": {
            title: "Internet Banking",
            subtitle: "Bank anytime, anywhere with Nova Bank Internet Banking.",
            intro: "Internet Banking provides customers with secure online access to their bank accounts. Customers can perform various banking activities without visiting a branch.",
            features: [
                "View account balance and account details",
                "Download account statements",
                "Transfer funds through NEFT, RTGS and IMPS",
                "Add and manage beneficiaries",
                "View transaction history",
                "Manage online banking services"
            ],
            steps: [
                "Visit the official Nova Bank Internet Banking portal.",
                "Enter your registered User ID.",
                "Enter your login password.",
                "Complete the required security verification.",
                "Access your Internet Banking dashboard."
            ],
            note: "Never share your Internet Banking password, OTP or other confidential credentials with anyone."
        },

        "mobile-banking": {
            title: "Mobile Banking",
            subtitle: "Banking services at your fingertips.",
            intro: "Mobile Banking allows customers to access banking facilities through a supported mobile application using their registered mobile number and eligible bank account.",
            features: [
                "Check account balance",
                "View mini statements and transaction history",
                "Transfer money digitally",
                "Pay utility bills",
                "Manage account services",
                "Receive banking notifications"
            ],
            steps: [
                "Download the official supported banking application.",
                "Register using your mobile number.",
                "Verify your registered mobile number.",
                "Link your eligible bank account.",
                "Complete the required registration process."
            ],
            note: "Download banking applications only from trusted official app stores."
        },

        "online-fund-transfer": {
            title: "Online Fund Transfer",
            subtitle: "Transfer money quickly and conveniently.",
            intro: "Nova Bank provides electronic fund transfer facilities that allow customers to transfer money between bank accounts through supported payment systems.",
            features: [
                "NEFT - National Electronic Funds Transfer",
                "RTGS - Real Time Gross Settlement",
                "IMPS - Immediate Payment Service",
                "UPI - Unified Payments Interface",
                "Beneficiary management",
                "Transaction status tracking"
            ],
            steps: [
                "Login to Internet Banking.",
                "Select the Fund Transfer option.",
                "Choose NEFT, RTGS or IMPS.",
                "Add beneficiary details if required.",
                "Enter the transfer amount.",
                "Verify the details and confirm the transaction."
            ],
            note: "Always verify the beneficiary account number and IFSC before confirming a transfer."
        },

        "bill-payments": {
            title: "Bill Payments",
            subtitle: "Pay your everyday bills easily through digital banking.",
            intro: "Bill Payment services allow customers to pay regular utility and service bills using supported online banking facilities.",
            features: [
                "Electricity bill payment",
                "Water bill payment",
                "Gas bill payment",
                "Mobile recharge",
                "DTH recharge",
                "Broadband bill payment",
                "Payment history"
            ],
            steps: [
                "Login to Internet Banking.",
                "Select Bill Payments.",
                "Choose your bill category.",
                "Enter the consumer or account details.",
                "Verify the bill amount.",
                "Confirm the payment."
            ],
            note: "Check the biller name and payment amount before making a payment."
        },

        "register-for-upi": {
            title: "Register for UPI",
            subtitle: "Simple, fast and secure digital payments.",
            intro: "Unified Payments Interface (UPI) is a digital payment system that allows customers to send and receive money instantly through supported UPI applications linked to eligible bank accounts.",
            features: [
                "Create a unique UPI ID",
                "Link an eligible bank account",
                "Set up a UPI PIN",
                "Send and receive money instantly",
                "Make payments using QR codes",
                "Check UPI transaction history",
                "Make online merchant payments"
            ],
            steps: [
                "Download a supported UPI application.",
                "Select your bank from the available list.",
                "Verify your registered mobile number.",
                "Select your eligible bank account.",
                "Complete the account verification process.",
                "Set your UPI PIN using the authorized process.",
                "Your UPI service is ready to use."
            ],
            note: "Never share your UPI PIN or OTP. A UPI PIN is required to authorize payments, not to receive money."
        },

        "manage-upi": {
            title: "Manage UPI",
            subtitle: "Manage your UPI profile and payment preferences.",
            intro: "Manage UPI allows customers to view and manage their UPI IDs, linked bank accounts and digital payment settings through supported UPI applications.",
            features: [
                "View your UPI ID",
                "Manage linked bank accounts",
                "Change or reset UPI PIN",
                "View transaction history",
                "Manage UPI settings",
                "Review payment requests"
            ],
            steps: [
                "Open your supported UPI application.",
                "Visit the Profile or Settings section.",
                "Select the UPI service you want to manage.",
                "Review the available options.",
                "Complete verification if required."
            ],
            note: "Use only official UPI applications and never disclose your UPI PIN."
        },

        "upi-transaction-limits": {
            title: "UPI Transaction Limits",
            subtitle: "Understand your digital payment limits.",
            intro: "UPI transaction limits determine the maximum amount customers can transfer through UPI. Applicable limits depend on payment category, bank policies and current payment guidelines.",
            features: [
                "Per transaction payment limits",
                "Daily transaction limits",
                "Bank-specific restrictions",
                "Special category limits",
                "Transaction frequency restrictions"
            ],
            steps: [
                "Open your supported UPI application.",
                "Select your linked bank account.",
                "Check the applicable transaction limits.",
                "Review your bank's current payment restrictions.",
                "Contact bank support if you need clarification."
            ],
            note: "Transaction limits may change according to applicable banking guidelines."
        },

        "upi-safety": {
            title: "UPI Safety",
            subtitle: "Stay protected while making digital payments.",
            intro: "Nova Bank encourages customers to follow safe digital payment practices to protect their accounts from unauthorized transactions and online fraud.",
            features: [
                "Never share your UPI PIN",
                "Never disclose OTP to anyone",
                "Verify receiver details before payment",
                "Avoid unknown payment links",
                "Use trusted UPI applications",
                "Report suspicious transactions immediately"
            ],
            steps: [
                "Verify the receiver's UPI ID before payment.",
                "Check the amount carefully.",
                "Authorize only payments initiated by you.",
                "Never enter your PIN to receive money.",
                "Report unauthorized transactions promptly."
            ],
            note: "If you notice a suspicious transaction, contact your bank immediately."
        },

        "download-statements": {
            title: "Download Statements",
            subtitle: "Access your account statements anytime.",
            intro: "The Download Statements facility allows customers to view their account transactions and download statements for record keeping and financial management.",
            features: [
                "View account statements",
                "Select a required date range",
                "Download PDF statements",
                "Check deposits and withdrawals",
                "Review transaction history"
            ],
            steps: [
                "Login to Internet Banking.",
                "Select the Accounts section.",
                "Choose Account Statement.",
                "Select the required date range.",
                "Click Download Statement.",
                "Save the statement securely."
            ],
            note: "Keep downloaded account statements confidential."
        },

        "update-contact-details": {
            title: "Update Contact Details",
            subtitle: "Keep your registered contact information updated.",
            intro: "Customers can request updates to their registered mobile number and email address through supported bank-authorized channels.",
            features: [
                "Update registered mobile number",
                "Update email address",
                "Manage communication preferences",
                "Receive account alerts",
                "Keep contact information updated"
            ],
            steps: [
                "Open the Profile section.",
                "Select Update Contact Details.",
                "Enter your updated information.",
                "Complete the required verification.",
                "Submit your request."
            ],
            note: "Contact detail changes may require additional verification by the bank."
        },

        "cheque-book-request": {
            title: "Cheque Book Request",
            subtitle: "Request a new cheque book conveniently.",
            intro: "Eligible Nova Bank customers can request a new cheque book through supported banking channels without visiting a branch.",
            features: [
                "Apply for a new cheque book",
                "Select eligible bank account",
                "Submit cheque book request online",
                "View delivery information",
                "Track request status",
                "Check applicable service charges"
            ],
            steps: [
                "Login to Internet Banking.",
                "Open Service Requests.",
                "Select Cheque Book Request.",
                "Choose your eligible bank account.",
                "Select the required cheque book option.",
                "Verify details and submit your request."
            ],
            note: "Cheque book issuance and delivery are subject to account eligibility and bank policies."
        },

        "track-service-request": {
            title: "Track Service Request",
            subtitle: "Stay updated on your banking service requests.",
            intro: "Track Service Request allows customers to check the progress of their submitted banking service requests using the available reference number.",
            features: [
                "View submitted service requests",
                "Check request status",
                "Track cheque book requests",
                "View service updates",
                "Check request history"
            ],
            steps: [
                "Login to Internet Banking.",
                "Open Service Requests.",
                "Select Track Service Request.",
                "Enter your reference number if required.",
                "View the latest request status."
            ],
            note: "Keep your service request reference number safe for future tracking."
        }

    };

    const service = bankingDetails[serviceId];

    if (!service) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <h2 className="text-2xl font-bold text-red-600">
                    Service Not Found
                </h2>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 px-5 py-12">

            <div className="max-w-5xl mx-auto">

                {/* Back Button */}

                <button
                    onClick={() => navigate(-1)}
                    className="mb-6 text-blue-700 font-semibold hover:text-blue-950"
                >
                    ← Back
                </button>

                {/* Main Content */}

                <div className="bg-white rounded-2xl shadow-lg p-6 md:p-10">

                    <div className="border-b border-blue-100 pb-6 mb-8">

                        <p className="text-blue-700 font-semibold mb-3">
                            NOVA BANK | DIGITAL BANKING
                        </p>

                        <h1 className="text-3xl md:text-4xl font-bold text-blue-950 mb-4">
                            {service.title}
                        </h1>

                        <p className="text-lg text-slate-500">
                            {service.subtitle}
                        </p>

                    </div>

                    {/* Introduction */}

                    <section className="mb-8">

                        <h2 className="text-2xl font-bold text-blue-950 mb-4">
                            Overview
                        </h2>

                        <p className="text-slate-600 leading-8">
                            {service.intro}
                        </p>

                    </section>

                    {/* Features */}

                    <section className="bg-blue-50 rounded-xl p-6 mb-8">

                        <h2 className="text-2xl font-bold text-blue-950 mb-5">
                            Features & Benefits
                        </h2>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                            {service.features.map((feature, index) => (

                                <div
                                    key={index}
                                    className="flex items-start gap-3 bg-white rounded-lg p-4 shadow-sm"
                                >
                                    <span className="text-blue-700 font-bold">
                                        ✓
                                    </span>

                                    <span className="text-slate-700">
                                        {feature}
                                    </span>
                                </div>

                            ))}

                        </div>

                    </section>

                    {/* Steps */}

                    <section className="mb-8">

                        <h2 className="text-2xl font-bold text-blue-950 mb-6">
                            How It Works
                        </h2>

                        <div className="space-y-4">

                            {service.steps.map((step, index) => (

                                <div
                                    key={index}
                                    className="flex items-start gap-4 border border-blue-100 rounded-xl p-4"
                                >

                                    <div className="h-9 w-9 shrink-0 flex items-center justify-center rounded-full bg-blue-700 text-white font-bold">
                                        {index + 1}
                                    </div>

                                    <p className="text-slate-700 pt-1">
                                        {step}
                                    </p>

                                </div>

                            ))}

                        </div>

                    </section>

                    {/* Important Information */}

                    <section className="bg-amber-50 border-l-4 border-amber-500 rounded-lg p-6">

                        <h2 className="text-xl font-bold text-amber-900 mb-3">
                            Important Information
                        </h2>

                        <p className="text-slate-700 leading-7">
                            {service.note}
                        </p>

                    </section>

                </div>

            </div>

        </div>
    );
}

export default DigitalBankingDetails;
