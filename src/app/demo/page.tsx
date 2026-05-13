"use client";

import { useState } from "react";

export default function DemoPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100 px-6">
      <div className="bg-white shadow-xl rounded-3xl p-10 w-full max-w-lg">
        {!submitted ? (
          <>
            <h1 className="text-3xl font-bold text-center">
              Request a Demo
            </h1>

            <p className="text-gray-500 text-center mt-3">
              Schedule a quick product walkthrough
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full border p-4 rounded-xl"
                required
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full border p-4 rounded-xl"
                required
              />

              <input
                type="text"
                placeholder="Company Name"
                className="w-full border p-4 rounded-xl"
                required
              />

              <button className="w-full bg-blue-700 text-white py-4 rounded-xl">
                Submit Request
              </button>
            </form>
          </>
        ) : (
          <div className="text-center">
            <h2 className="text-3xl font-bold text-green-600">
              Demo Request Submitted
            </h2>

            <p className="mt-4 text-gray-600">
              Our team will contact you shortly.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}