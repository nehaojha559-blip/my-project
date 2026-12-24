

import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Demo form: shows confirmation, but does not send a message.
    setSubmitted(true);
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-950 via-blue-900 to-indigo-800 px-6 py-20 text-white md:py-24">
        <div className="mx-auto max-w-7xl text-center">
          <p className="font-bold uppercase tracking-[0.25em] text-amber-400">
            We Are Here for You
          </p>

          <h1 className="mt-4 text-4xl font-extrabold sm:text-5xl md:text-6xl">
            Contact Nova Bank
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-blue-100">
            Have a question about banking, accounts, loans, or our
            services? Send us a message using the form below.
          </p>

          <div className="mt-7">
            <Link
              to="/"
              className="text-amber-300 no-underline hover:text-white"
            >
              Home
            </Link>
            <span className="mx-3 text-blue-200">/</span>
            <span>Contact</span>
          </div>
        </div>
      </section>

      {/* Contact Information Cards */}
      <section className="relative z-10 mx-auto -mt-8 max-w-7xl px-6">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl bg-white p-7 text-center shadow-lg transition hover:-translate-y-1">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-3xl">
              📞
            </div>

            <h2 className="mt-5 text-xl font-bold text-blue-950">
              Call Us
            </h2>

            <p className="mt-2 text-slate-600">
              Need assistance? Contact our support team.
            </p>

            <p className="mt-4 font-semibold text-blue-800">
              +234 913 666 6680 , +234 201 280 4000
            </p>
          </div>

          <div className="rounded-2xl bg-white p-7 text-center shadow-lg transition hover:-translate-y-1">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-100 text-3xl">
              ✉️
            </div>

            <h2 className="mt-5 text-xl font-bold text-blue-950">
              Email Us
            </h2>

            <p className="mt-2 text-slate-600">
              Send your questions and feedback to our team.
            </p>

            <p className="mt-4 font-semibold text-blue-800">
              support@novabank.example
            </p>
          </div>

          <div className="rounded-2xl bg-white p-7 text-center shadow-lg transition hover:-translate-y-1">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl">
              🕒
            </div>

            <h2 className="mt-5 text-xl font-bold text-blue-950">
              Support Hours
            </h2>

            <p className="mt-2 text-slate-600">
              Our sample support schedule for this website.
            </p>

            <p className="mt-4 font-semibold text-blue-800">
              Monday – Friday
            </p>
            <p className="text-sm text-slate-500">
              9:00 AM – 5:00 PM
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form and Help Section */}
      <section className="px-6 py-20">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
          {/* Left Content */}
          <div>
            <p className="font-bold uppercase tracking-widest text-blue-700">
              Get in Touch
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-blue-950 sm:text-4xl">
              We Would Love to Hear from You
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Whether you want to know more about our banking services
              or share feedback, use our contact form. Fill in your
              details and write your message clearly.
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5">
                <span className="text-2xl">🔐</span>
                <div>
                  <h3 className="font-bold text-blue-950">
                    Your Privacy Matters
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    For this demo, do not enter passwords, PINs,
                    account numbers, or other sensitive banking details.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5">
                <span className="text-2xl">💬</span>
                <div>
                  <h3 className="font-bold text-blue-950">
                    How Can We Help?
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Ask about accounts, digital banking, cards,
                    deposits, or loans.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl sm:p-9">
            <h2 className="text-2xl font-extrabold text-blue-950">
              Send Us a Message
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Fill out all fields below.
            </p>

            {submitted && (
              <div
                role="status"
                className="mt-5 rounded-lg border border-green-300 bg-green-50 p-4 text-sm text-green-800"
              >
                Demo submission complete! This form does not send your
                message to Nova Bank.
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Full Name
                </label>

                <input
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  autoComplete="name"
                  required
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Email Address
                  </label>

                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder=" support@novabank.example"
                    autoComplete="email"
                    required
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Phone Number
                  </label>

                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    autoComplete="tel"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Subject
                </label>

                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                >
                  <option value="">Select a subject</option>
                  <option value="Accounts">Accounts</option>
                  <option value="Loans">Loans</option>
                  <option value="Cards">Cards</option>
                  <option value="Digital Banking">Digital Banking</option>
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Feedback">Feedback</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Your Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  rows="5"
                  required
                  className="w-full resize-y rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-blue-950 px-6 py-4 font-bold text-white transition hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Submit Message →
              </button>

              <p className="text-center text-xs leading-5 text-slate-500">
                Demo form only. Connect a backend or email service
                before using it to receive real messages.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-white px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <p className="font-bold uppercase tracking-widest text-blue-700">
              FAQs
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-blue-950">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-10 space-y-4">
            {[
              {
                question: "How can I learn about banking services?",
                answer:
                  "Visit the Services page to explore the available service categories in this demo website.",
              },
              {
                question: "Can I apply for a loan through this page?",
                answer:
                  "This contact page is for enquiries only. A separate loan application flow would need to be developed.",
              },
              {
                question: "Does this form send an actual message?",
                answer:
                  "No. This is a frontend demo. A backend or email service must be connected to deliver messages.",
              },
            ].map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-slate-200 bg-slate-50 p-5"
              >
                <summary className="cursor-pointer font-bold text-blue-950">
                  {faq.question}
                </summary>

                <p className="mt-3 leading-7 text-slate-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 px-6 py-6 text-center text-sm text-slate-300">
        <p>
          © {new Date().getFullYear()} Nova Bank. All Rights Reserved.
        </p>
        <p className="mt-2 text-slate-400">
          Your Trust, Our Priority
        </p>
      </footer>
    </div>
  );
}
