"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Home() {
  const [username, setUsername] = useState("");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    const loggedIn = sessionStorage.getItem("loggedIn");
    const savedUser = localStorage.getItem("username");

    if (loggedIn && savedUser) {
      setUsername(savedUser);
    }
  }, []);

  const insights = [
    {
      title: "Floor Plan Analysis",
      content:
        "Understand layout efficiency, usability, and space planning before making critical property decisions.",
    },
    {
      title: "Lighting & Ventilation",
      content:
        "Evaluate comfort, airflow, natural lighting, and long-term living quality.",
    },
    {
      title: "Flood Risk Assessment",
      content:
        "Analyze environmental safety and drainage risks near the selected property.",
    },
    {
      title: "Future Development",
      content:
        "See upcoming infrastructure and area growth that impacts property value.",
    },
    {
      title: "Investment Potential",
      content:
        "Assess appreciation, rental returns, and future value opportunities.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#F8F6F1] text-gray-900">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-6 md:px-12 py-5 border-b sticky top-0 bg-white z-50 shadow-sm">
        <h1 className="text-2xl font-bold text-[#1E3A8A]">Propsoch</h1>

        <div className="hidden md:flex gap-8 text-sm font-medium text-gray-700">
          <a href="#journey" className="hover:text-[#1E3A8A]">
            Journey
          </a>

          <a href="#features" className="hover:text-[#1E3A8A]">
            Features
          </a>

          <a href="#insights" className="hover:text-[#1E3A8A]">
            Insights
          </a>

          <a href="#contact" className="hover:text-[#1E3A8A]">
            Contact
          </a>
        </div>

        {username ? (
          <div className="w-12 h-12 rounded-full bg-[#1E3A8A] text-white flex items-center justify-center text-xl font-bold">
            {username.charAt(0).toUpperCase()}
          </div>
        ) : (
          <Link
            href="/login"
            className="bg-blue-700 text-white px-6 py-3 rounded-xl hover:bg-blue-800 transition"
          >
            Login
          </Link>
        )}
      </nav>

      {/* Hero */}
      <section className="px-6 md:px-12 py-20 bg-gradient-to-r from-[#EEF2FF] to-[#F8F6F1]">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">
          <div>
            <p className="uppercase tracking-wider text-sm text-[#D4AF37] font-semibold">
              Property Management Simplified
            </p>

            <h1 className="mt-5 text-4xl md:text-6xl font-bold leading-tight text-[#111827]">
              Smarter Property Operations for Growing Businesses
            </h1>

            <p className="mt-6 text-lg text-gray-600 leading-relaxed">
              Manage listings, automate workflows, track leads, and improve
              operational efficiency with a premium property management platform.
            </p>

            <div className="mt-8 flex gap-4 flex-wrap">
              <Link
                href="/demo"
                className="bg-[#1E3A8A] text-white px-7 py-3 rounded-xl hover:opacity-90 transition"
              >
                Request Demo
              </Link>

              <a
                href="#features"
                className="border border-[#D4AF37] px-7 py-3 rounded-xl hover:bg-[#FFF7E0] transition"
              >
                Learn More
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-6 text-center">
              <div>
                <h3 className="text-2xl font-bold text-[#1E3A8A]">500+</h3>
                <p className="text-sm text-gray-500">Properties Managed</p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-[#1E3A8A]">98%</h3>
                <p className="text-sm text-gray-500">Client Satisfaction</p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-[#1E3A8A]">24/7</h3>
                <p className="text-sm text-gray-500">Operational Access</p>
              </div>
            </div>
          </div>

          <div className="bg-white shadow-2xl rounded-3xl p-10 border border-[#E5E7EB]">
            <h3 className="text-2xl font-bold text-[#1E3A8A]">
              Operations Dashboard
            </h3>

            <p className="mt-4 text-gray-600">
              Monitor occupancy, leads, maintenance workflows, and analytics
              from one intelligent dashboard.
            </p>

            <div className="mt-8 space-y-4">
              <div className="bg-[#FFF7E0] p-4 rounded-2xl">
                Lead & enquiry management
              </div>

              <div className="bg-[#FFF7E0] p-4 rounded-2xl">
                Automated workflow tracking
              </div>

              <div className="bg-[#FFF7E0] p-4 rounded-2xl">
                Real-time business analytics
              </div>
            </div>
          </div>
        </div>
      </section>
            {/* Features */}
      <section id="features" className="py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-[#1E3A8A]">
            Core Features
          </h2>

          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Built to simplify day-to-day property operations with better
            visibility, automation, and smarter decision-making.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mt-14">
            <div className="bg-white shadow-lg border rounded-3xl p-8 hover:shadow-2xl transition">
              <h3 className="text-xl font-semibold text-[#1E3A8A]">
                Property Listings
              </h3>
              <p className="mt-4 text-gray-600">
                Organize property inventory, update listings, and manage details
                efficiently.
              </p>
            </div>

            <div className="bg-white shadow-lg border rounded-3xl p-8 hover:shadow-2xl transition">
              <h3 className="text-xl font-semibold text-[#1E3A8A]">
                Lead Tracking
              </h3>
              <p className="mt-4 text-gray-600">
                Capture enquiries, track follow-ups, and improve conversions.
              </p>
            </div>

            <div className="bg-white shadow-lg border rounded-3xl p-8 hover:shadow-2xl transition">
              <h3 className="text-xl font-semibold text-[#1E3A8A]">
                Analytics Dashboard
              </h3>
              <p className="mt-4 text-gray-600">
                Access actionable insights and performance metrics instantly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Journey */}
      <section id="journey" className="py-20 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-[#1E3A8A]">
              Your Property Journey
            </h2>

            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              A guided, user-friendly workflow inspired by premium property
              advisory experiences.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-14">
            {[
              "Discovery",
              "Shortlisting",
              "Site Visits",
              "Property Analysis",
              "Negotiation",
              "Closure & Legal",
            ].map((step, index) => (
              <div
                key={index}
                className="bg-[#FFF7E0] rounded-3xl p-8 shadow-md hover:shadow-xl transition"
              >
                <div className="w-12 h-12 rounded-full bg-[#1E3A8A] text-white flex items-center justify-center font-bold">
                  {index + 1}
                </div>

                <h3 className="mt-5 text-xl font-semibold text-[#1E3A8A]">
                  {step}
                </h3>

                <p className="mt-3 text-gray-600">
                  Professional support and smarter workflows through every stage
                  of the property journey.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Insights Accordion */}
      <section id="insights" className="py-20 px-6 md:px-12 bg-[#F3F4F6]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-[#1E3A8A]">
              Research & Insights
            </h2>

            <p className="mt-4 text-gray-600">
              Deep property intelligence for confident decision-making.
            </p>
          </div>

          <div className="mt-12 space-y-4">
            {insights.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow border overflow-hidden"
              >
                <button
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                  className="w-full flex justify-between items-center p-6 text-left"
                >
                  <span className="font-semibold text-lg text-[#1E3A8A]">
                    {item.title}
                  </span>

                  <span className="text-2xl text-[#D4AF37]">
                    {openIndex === index ? "−" : "+"}
                  </span>
                </button>

                {openIndex === index && (
                  <div className="px-6 pb-6 text-gray-600">
                    {item.content}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
            {/* CTA */}
      <section id="contact" className="py-20 px-6 md:px-12">
        <div className="max-w-5xl mx-auto bg-[#1E3A8A] text-white rounded-3xl p-12 text-center shadow-2xl">
          <h2 className="text-4xl font-bold">
            Ready to modernize property operations?
          </h2>

          <p className="mt-5 text-blue-100 text-lg">
            Start building smarter workflows and better property experiences.
          </p>

          <Link
            href="/login"
            className="mt-8 inline-block bg-white text-[#1E3A8A] px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition"
          >
            Get Started
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#111827] text-white py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10">
          <div>
            <h3 className="text-2xl font-bold text-[#D4AF37]">Propsoch</h3>
            <p className="mt-4 text-gray-300 leading-relaxed">
              A smarter, premium property operations experience inspired by
              modern real estate technology.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-[#D4AF37]">Services</h4>
            <ul className="mt-4 space-y-2 text-gray-300">
              <li>Property Listings</li>
              <li>Lead Management</li>
              <li>Analytics</li>
              <li>Automation</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-[#D4AF37]">Resources</h4>
            <ul className="mt-4 space-y-2 text-gray-300">
              <li>Research Reports</li>
              <li>Insights</li>
              <li>Guides</li>
              <li>Support</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-[#D4AF37]">Contact</h4>
            <ul className="mt-4 space-y-2 text-gray-300">
              <li>support@propsoch.com</li>
              <li>+91 98765 43210</li>
              <li>Chennai, India</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-6 text-center text-gray-400 text-sm">
          © 2026 Propsoch. All rights reserved.
        </div>
      </footer>
    </main>
  );
}