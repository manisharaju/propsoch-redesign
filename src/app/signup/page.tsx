"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const router = useRouter();

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();

    localStorage.setItem("username", name);
    localStorage.setItem("email", email);
    localStorage.setItem("password", password);

    sessionStorage.setItem("loggedIn", "true");

    router.push("/");
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSignup}
        className="bg-white p-10 rounded-2xl shadow w-[400px] space-y-4"
      >
        <h1 className="text-3xl font-bold text-center">Sign Up</h1>

        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border p-4 rounded-xl"
          required
        />

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-4 rounded-xl"
          required
        />

        <input
          type="password"
          placeholder="Create Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border p-4 rounded-xl"
          required
        />

        <button className="w-full bg-black text-white py-4 rounded-xl">
          Sign Up
        </button>
      </form>
    </main>
  );
}