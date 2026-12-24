
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import nova from "./assets/nova.png";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showRegister, setShowRegister] = useState(false);

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    dob: "",
    gender: "",
    email: "",
    mobile: "",
    occupation: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    accountType: "",
    annualIncome: "",
    pan: "",
    aadhaar: "",
    identityProof: "",
    nomineeName: "",
    nomineeRelation: "",
    nomineeDob: "",
  });

  const inputStyle =
    "w-full rounded-lg border border-gray-300 px-3 py-3 outline-none focus:border-blue-600";

  const labelStyle = "mb-1 block text-sm font-semibold text-gray-700";

  function handleLogin(e) {
    e.preventDefault();

    

  if (email.trim() !== "" && password.trim() !== "") {
    localStorage.setItem("isLoggedIn", "true");

    navigate("/dashboard");
  } else {
    alert("Please enter email and password");
  }
}
  

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleRegister(e) {
    e.preventDefault();

    if (!e.target.checkValidity()) {
      e.target.reportValidity();
      return;
    }

    alert("Nova Bank Registration Submitted Successfully!");

    console.log("Registration Details:", formData);

    setFormData({
      fullName: "",
      dob: "",
      gender: "",
      email: "",
      mobile: "",
      occupation: "",
      address: "",
      city: "",
      state: "",
      pincode: "",
      accountType: "",
      annualIncome: "",
      pan: "",
      aadhaar: "",
      identityProof: "",
      nomineeName: "",
      nomineeRelation: "",
      nomineeDob: "",
    });
  }

  return (
    <div className="min-h-screen bg-gray-500 px-4 py-10">

      <div className="mx-auto flex max-w-7xl flex-col items-start justify-center gap-8 lg:flex-row">

        {/* LOGIN FORM */}

        <form
          onSubmit={handleLogin}
          className="w-full space-y-5 rounded-xl bg-white p-8 shadow-xl shadow-blue-900/30 lg:sticky lg:top-10 lg:w-96"
        >
          <div>
            <img
              src={nova}
              alt="Nova Bank"
              className="h-[70px] w-full object-contain"
            />
          </div>

          <h2 className="text-center text-2xl font-bold text-blue-900">
            Login
          </h2>

          <div>
            <label className={labelStyle}>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className={inputStyle}
            />
          </div>

          <div>
            <label className={labelStyle}>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className={inputStyle}
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-blue-950 py-3 font-semibold text-white hover:bg-gray-600"
          >
            Login
          </button>

          

          <div className="text-center">
            Don't have an account?{" "}
            <button
              type="button"
              onClick={() => setShowRegister(true)}
              className="font-semibold text-blue-600 hover:underline"
            >
              Register
            </button>
          </div>
        </form>

        {/* COMPLEX REGISTRATION FORM */}

        {showRegister && (
          <form
            onSubmit={handleRegister}
            className="w-full space-y-7 rounded-xl bg-white p-6 shadow-xl shadow-blue-900/30 md:p-8 lg:max-w-3xl"
          >
            <div className="text-center">
              <img
                src={nova}
                alt="Nova Bank"
                className="mx-auto h-[70px] w-64 object-contain"
              />

              <h2 className="mt-3 text-2xl font-bold text-blue-900">
                Bank Account Registration
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Complete all required details to apply for an account.
              </p>
            </div>

            {/* PERSONAL DETAILS */}

            <section>
              <h3 className="mb-4 border-b-2 border-blue-950 pb-2 text-lg font-bold text-blue-950">
                1. Personal Information
              </h3>

              <div className="grid gap-4 md:grid-cols-2">

                <div>
                  <label className={labelStyle}>Full Name *</label>
                  <input
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    type="text"
                    placeholder="Enter full name"
                    required
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className={labelStyle}>Date of Birth *</label>
                  <input
                    name="dob"
                    value={formData.dob}
                    onChange={handleChange}
                    type="date"
                    required
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className={labelStyle}>Gender *</label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    required
                    className={inputStyle}
                  >
                    <option value="">Select Gender</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className={labelStyle}>Email Address *</label>
                  <input
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    type="email"
                    placeholder="Enter email"
                    required
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className={labelStyle}>Mobile Number *</label>
                  <input
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    type="tel"
                    pattern="[0-9]{10}"
                    maxLength={10}
                    placeholder="10 digit mobile number"
                    required
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className={labelStyle}>Occupation *</label>
                  <select
                    name="occupation"
                    value={formData.occupation}
                    onChange={handleChange}
                    required
                    className={inputStyle}
                  >
                    <option value="">Select Occupation</option>
                    <option>Student</option>
                    <option>Private Employee</option>
                    <option>Government Employee</option>
                    <option>Business</option>
                    <option>Self Employed</option>
                    <option>Other</option>
                  </select>
                </div>

              </div>
            </section>

            {/* ADDRESS DETAILS */}

            <section>
              <h3 className="mb-4 border-b-2 border-blue-950 pb-2 text-lg font-bold text-blue-950">
                2. Address Details
              </h3>

              <div className="grid gap-4 md:grid-cols-2">

                <div className="md:col-span-2">
                  <label className={labelStyle}>Full Address *</label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="House number, street, area"
                    required
                    rows="3"
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className={labelStyle}>City *</label>
                  <input
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    type="text"
                    required
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className={labelStyle}>State *</label>
                  <input
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    type="text"
                    required
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className={labelStyle}>PIN Code *</label>
                  <input
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleChange}
                    type="text"
                    pattern="[0-9]{6}"
                    maxLength={6}
                    placeholder="6 digit PIN code"
                    required
                    className={inputStyle}
                  />
                </div>

              </div>
            </section>

            {/* ACCOUNT DETAILS */}

            <section>
              <h3 className="mb-4 border-b-2 border-blue-950 pb-2 text-lg font-bold text-blue-950">
                3. Account Details
              </h3>

              <div className="grid gap-4 md:grid-cols-2">

                <div>
                  <label className={labelStyle}>Account Type *</label>
                  <select
                    name="accountType"
                    value={formData.accountType}
                    onChange={handleChange}
                    required
                    className={inputStyle}
                  >
                    <option value="">Select Account Type</option>
                    <option>Savings Account</option>
                    <option>Current Account</option>
                    <option>Salary Account</option>
                    <option>Fixed Deposit</option>
                    <option>Recurring Deposit</option>
                  </select>
                </div>

                <div>
                  <label className={labelStyle}>Annual Income</label>
                  <select
                    name="annualIncome"
                    value={formData.annualIncome}
                    onChange={handleChange}
                    className={inputStyle}
                  >
                    <option value="">Select Annual Income</option>
                    <option>Below ₹1 Lakh</option>
                    <option>₹1 - 5 Lakh</option>
                    <option>₹5 - 10 Lakh</option>
                    <option>Above ₹10 Lakh</option>
                  </select>
                </div>

              </div>
            </section>

            {/* KYC DETAILS */}

            <section>
              <h3 className="mb-4 border-b-2 border-blue-950 pb-2 text-lg font-bold text-blue-950">
                4. KYC & Identity Details
              </h3>

              <div className="grid gap-4 md:grid-cols-2">

                <div>
                  <label className={labelStyle}>PAN Number *</label>
                  <input
                    name="pan"
                    value={formData.pan}
                    onChange={handleChange}
                    type="text"
                    placeholder="ABCDE1234F"
                    pattern="[A-Za-z]{5}[0-9]{4}[A-Za-z]"
                    maxLength={10}
                    required
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className={labelStyle}>Aadhaar Number</label>
                  <input
                    name="aadhaar"
                    value={formData.aadhaar}
                    onChange={handleChange}
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]{12}"
                    maxLength={12}
                    placeholder="12 digit Aadhaar"
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className={labelStyle}>Identity Proof *</label>
                  <select
                    name="identityProof"
                    value={formData.identityProof}
                    onChange={handleChange}
                    required
                    className={inputStyle}
                  >
                    <option value="">Select Identity Proof</option>
                    <option>Aadhaar Card</option>
                    <option>Passport</option>
                    <option>Voter ID</option>
                    <option>Driving Licence</option>
                  </select>
                </div>

                <div>
                  <label className={labelStyle}>Upload Identity Proof *</label>
                  <input
                    type="file"
                    accept=".pdf,image/*"
                    required
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className={labelStyle}>Upload Address Proof *</label>
                  <input
                    type="file"
                    accept=".pdf,image/*"
                    required
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className={labelStyle}>Upload PAN Card *</label>
                  <input
                    type="file"
                    accept=".pdf,image/*"
                    required
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className={labelStyle}>Passport Size Photo *</label>
                  <input
                    type="file"
                    accept="image/*"
                    required
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className={labelStyle}>Upload Signature *</label>
                  <input
                    type="file"
                    accept="image/*"
                    required
                    className={inputStyle}
                  />
                </div>

              </div>
            </section>

            {/* NOMINEE DETAILS */}

            <section>
              <h3 className="mb-4 border-b-2 border-blue-950 pb-2 text-lg font-bold text-blue-950">
                5. Nominee Details
              </h3>

              <div className="grid gap-4 md:grid-cols-2">

                <div>
                  <label className={labelStyle}>Nominee Name *</label>
                  <input
                    name="nomineeName"
                    value={formData.nomineeName}
                    onChange={handleChange}
                    type="text"
                    required
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className={labelStyle}>Relationship *</label>
                  <select
                    name="nomineeRelation"
                    value={formData.nomineeRelation}
                    onChange={handleChange}
                    required
                    className={inputStyle}
                  >
                    <option value="">Select Relationship</option>
                    <option>Father</option>
                    <option>Mother</option>
                    <option>Husband</option>
                    <option>Wife</option>
                    <option>Son</option>
                    <option>Daughter</option>
                    <option>Brother</option>
                    <option>Sister</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className={labelStyle}>Nominee Date of Birth</label>
                  <input
                    name="nomineeDob"
                    value={formData.nomineeDob}
                    onChange={handleChange}
                    type="date"
                    className={inputStyle}
                  />
                </div>

              </div>
            </section>

            {/* DECLARATION */}

            <section>
              <h3 className="mb-4 border-b-2 border-blue-600 pb-2 text-lg font-bold text-blue-900">
                6. Declaration
              </h3>

              <label className="flex items-start gap-3 text-sm text-gray-700">
                <input
                  type="checkbox"
                  required
                  className="mt-1 h-4 w-4"
                />

                <span>
                  I declare that the information provided above is true
                  and correct. I agree to the applicable terms and
                  conditions for this demonstration application.
                </span>
              </label>
            </section>

            {/* BUTTONS */}

            <button
              type="submit"
              className="w-full rounded-lg bg-blue-950 py-3 font-bold text-white hover:bg-gray-600"
            >
              Submit Registration
            </button>

            <p className="text-center text-sm text-gray-600">
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => setShowRegister(false)}
                className="font-bold text-gray-600 hover:underline"
              >
                Back to Login
              </button>
            </p>

            <p className="text-center text-xs text-gray-400">
              © Nova Bank | Account Opening Application
            </p>
          </form>
        )}

      </div>
    </div>
  );
}

export default Login;