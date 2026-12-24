
import { Link } from "react-router-dom";

function Services() {

    const Services = [
        {
            id: "saving-account",
            title: "Saving Account",
            desc: "Save money and manage your balance easily."
        },
        {
            id: "fund-transfer",
            title: "Fund Transfer",
            desc: "Transfer money quickly and conveniently."
        },
        {
            id: "debit-cards",
            title: "Debit Cards",
            desc: "Make secure and convenient payments."
        },
        {
            id: "credit-cards",
            title: "Credit Cards",
            desc: "Enjoy rewards and convenient payments."
        },
        {
            id: "loans",
            title: "Loans",
            desc: "Explore personal loan options."
        }
    ];

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-6">

            <h1 className="text-4xl font-bold text-slate-900 text-center mb-3">
                Our Banking Services
            </h1>

            <p className="mb-10 text-slate-500 text-center">
                Smart, secure and simple banking for everyone.
            </p>

            <h5 className="mb-10 text-slate-500 text-center">
                Saving Account, Digital Payments and Online Banking.
            </h5>

            <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

                {Services.map((service, index) => (

                    <div key={index}
                        className="bg-white p-6 rounded-2xl shadow-lg shadow-blue-900/10 border border-blue-100 hover:shadow-blue-900/25 hover:-translate-y-1 transition duration-300">

                        <h2 className="text-xl font-bold text-slate-900 mb-3">
                            {service.title}
                        </h2>

                        <p className="text-slate-600 mb-5">
                            {service.desc}
                        </p>

                        <Link
                        to={`/services/${service.id}`}
                       className="inline-block no-underline bg-blue-900 text-white px-4 py-2 rounded-lg font-semibold hover:bg-amber-500 transition">
                       Learn More →
                        </Link>

                    </div>

                ))}

            </div>
        </div>
    );
}

export default Services;
