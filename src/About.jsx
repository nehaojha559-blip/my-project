
import React from "react";
import { Link } from "react-router-dom";

export default function About() {
  const values = [
    {
      icon: "🛡️",
      title: "Trust & Security",
      description:
        "We prioritize the safety of your information and aim to provide secure banking experiences.",
    },
    {
      icon: "🤝",
      title: "Customer First",
      description:
        "Our customers are at the heart of everything we do. We strive to make banking simple and convenient.",
    },
    {
      icon: "💡",
      title: "Innovation",
      description:
        "We embrace modern technology to make everyday banking easier and more accessible.",
    },
    {
      icon: "🌱",
      title: "Growth",
      description:
        "We help individuals and businesses work toward their financial goals with confidence.",
    },
  ];

  const services = [
    "Savings & Current Accounts",
    "Personal & Business Loans",
    "Debit & Credit Cards",
    "Fixed Deposits",
    "Digital Banking",
    "International Banking",
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-blue-950 via-blue-900 to-indigo-800 px-6 py-20 text-white md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-4 font-semibold uppercase tracking-[0.2em] text-amber-400">
              About Nova Bank
            </p>

            <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              Banking That
              <span className="block text-amber-400">
                Moves You Forward
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-blue-100">
              At Nova Bank, we believe banking should be simple, secure,
              and designed around your goals. We aim to make every
              financial journey more convenient and rewarding.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/services"
                className="rounded-full bg-amber-400 px-7 py-3 font-bold text-blue-950 no-underline transition hover:bg-amber-300"
              >
                Explore Services
              </Link>

              <Link
                to="/contact"
                className="rounded-full border border-white px-7 py-3 font-bold text-white no-underline transition hover:bg-white hover:text-blue-950"
              >
                Contact Us
              </Link>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="flex h-64 w-64 items-center justify-center rounded-full border border-white/20 bg-white/10 shadow-2xl sm:h-80 sm:w-80">
              <div className="flex h-48 w-48 flex-col items-center justify-center rounded-full bg-white text-center shadow-xl sm:h-60 sm:w-60">
                <span className="text-6xl">🏦</span>
                <h2 className="mt-3 text-3xl font-extrabold text-blue-950">
                  Nova Bank
                </h2>
                <p className="mt-2 text-sm font-medium text-slate-500">
                  Your Trust, Our Priority
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section className="px-6 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div className="rounded-3xl bg-blue-100 p-8 sm:p-12">
            <div className="rounded-2xl bg-white p-8 shadow-lg">
              <p className="text-sm font-bold uppercase tracking-widest text-blue-700">
                Welcome to Nova Bank
              </p>

              <h2 className="mt-4 text-3xl font-extrabold text-blue-950">
                Your Financial Journey Matters
              </h2>

              <p className="mt-5 leading-7 text-slate-600">
                From everyday transactions to long-term financial
                planning, our goal is to provide banking solutions
                that fit different needs and stages of life.
              </p>

              <div className="mt-6 h-2 w-24 rounded-full bg-amber-400" />
            </div>
          </div>

          <div>
            <p className="font-bold uppercase tracking-widest text-blue-700">
              Who We Are
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-blue-950 sm:text-4xl">
              Making Banking Simple for Everyone
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Nova Bank is a banking website concept focused on
              accessible, convenient, and customer-friendly financial
              services. We believe that managing money should feel
              clear and straightforward.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Our vision is to combine helpful financial services
              with a modern digital experience, giving customers
              convenient ways to explore accounts, loans, cards,
              and savings options.
            </p>

            <ul className="mt-6 space-y-3">
              {[
                "Convenient digital banking experience",
                "Solutions for personal and business needs",
                "Focus on security and transparency",
                "Customer-focused service approach",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="font-bold text-green-600">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="font-bold uppercase tracking-widest text-blue-700">
              Our Purpose
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-blue-950 sm:text-4xl">
              Mission & Vision
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
              Our focus is to create a convenient banking experience
              built around customer needs and financial confidence.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl bg-blue-950 p-8 text-white shadow-lg transition hover:-translate-y-1">
              <div className="text-4xl">🎯</div>

              <h3 className="mt-5 text-2xl font-bold">Our Mission</h3>

              <p className="mt-4 leading-8 text-blue-100">
                To make banking easier to understand and access by
                presenting convenient financial services, helpful
                digital tools, and a customer-focused experience.
              </p>
            </div>

            <div className="rounded-2xl bg-amber-400 p-8 text-blue-950 shadow-lg transition hover:-translate-y-1">
              <div className="text-4xl">🌟</div>

              <h3 className="mt-5 text-2xl font-bold">Our Vision</h3>

              <p className="mt-4 leading-8">
                To build a modern banking experience where people
                can explore financial opportunities, manage everyday
                needs, and work toward a more confident financial future.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="font-bold uppercase tracking-widest text-blue-700">
              What Guides Us
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-blue-950 sm:text-4xl">
              Our Core Values
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-slate-600">
              The principles behind our approach to a better banking
              experience.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-3xl">
                  {value.icon}
                </div>

                <h3 className="mt-5 text-xl font-bold text-blue-950">
                  {value.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-slate-100 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <p className="font-bold uppercase tracking-widest text-blue-700">
              What We Offer
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-blue-950 sm:text-4xl">
              Banking Solutions for You
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service}
                className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-400 hover:shadow-md"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-800">
                  ✓
                </span>

                <span className="font-semibold text-slate-700">
                  {service}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/services"
              className="inline-block rounded-full bg-blue-950 px-8 py-3 font-bold text-white no-underline transition hover:bg-blue-800"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="bg-gradient-to-r from-blue-950 to-blue-800 px-6 py-16 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Your Future Starts with Smart Choices
          </h2>

          <p className="mt-5 leading-7 text-blue-100">
            Explore the Nova Bank website and discover banking
            solutions designed around your financial goals.
          </p>

          <Link
            to="/contact"
            className="mt-8 inline-block rounded-full bg-amber-400 px-8 py-3 font-bold text-blue-950 no-underline transition hover:bg-amber-300"
          >
            Get in Touch
          </Link>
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
