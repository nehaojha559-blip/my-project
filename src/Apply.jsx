
import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";

function Apply() {

    const { serviceId } = useParams();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        address: ""
    });

    function handleChange(e) {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    }

    function handleSubmit(e) {
        e.preventDefault();

        const applications = JSON.parse(
            localStorage.getItem("applications") || "[]"
        );

        applications.push({
            ...form,
            service: serviceId,
            applicationDate: new Date().toLocaleDateString()
        });

        localStorage.setItem(
            "applications",
            JSON.stringify(applications)
        );

        alert("Your application has been submitted successfully!");

        navigate("/services");
    }

    return (
        <div className="min-h-screen bg-slate-50 flex justify-center items-center p-6">

            <div className="bg-white w-full max-w-lg p-8 rounded-2xl shadow-lg">

                <h1 className="text-3xl font-bold text-blue-950 text-center mb-2">
                    Apply Now
                </h1>

                <p className="text-center text-gray-500 mb-8">
                    Nova Bank Application Form
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">

                    <div>
                        <label className="block mb-2 font-semibold">
                            Full Name
                        </label>

                        <input
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Enter your full name"
                            required
                            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block mb-2 font-semibold">
                            Email Address
                        </label>

                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                            required
                            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block mb-2 font-semibold">
                            Mobile Number
                        </label>

                        <input
                            type="tel"
                            name="phone"
                            value={form.phone}
                            onChange={handleChange}
                            placeholder="Enter 10 digit mobile number"
                            pattern="[6-9][0-9]{9}"
                            required
                            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block mb-2 font-semibold">
                            Address
                        </label>

                        <textarea
                            name="address"
                            value={form.address}
                            onChange={handleChange}
                            placeholder="Enter your address"
                            required
                            rows="3"
                            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-blue-900 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                    >
                        Submit Application
                    </button>

                </form>

                <button
                    onClick={() => navigate(-1)}
                    className="mt-5 text-blue-700 hover:text-amber-500"
                >
                    ← Go Back
                </button>

            </div>
        </div>
    );
}

export default Apply;
